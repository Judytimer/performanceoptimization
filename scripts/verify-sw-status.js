#!/usr/bin/env node
/**
 * Service Worker 状态验证脚本
 * 通过检查构建产物和配置来验证 Service Worker 是否正确设置
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Service Worker 状态验证\n');
console.log('='.repeat(50));

// 1. 检查 Service Worker 文件是否存在
console.log('\n1. 检查 Service Worker 文件...');
const swPath = path.join(__dirname, '../dist/service-worker.js');
if (fs.existsSync(swPath)) {
  const swContent = fs.readFileSync(swPath, 'utf8');
  const swSize = fs.statSync(swPath).size;
  console.log(`   ✅ Service Worker 文件存在: ${swPath}`);
  console.log(`   📦 文件大小: ${swSize} bytes`);
  
  // 检查关键内容
  const checks = {
    '包含 workbox': swContent.includes('workbox'),
    '包含 precache': swContent.includes('precache') || swContent.includes('precacheAndRoute'),
    '包含 registerRoute': swContent.includes('registerRoute'),
    '包含 skipWaiting': swContent.includes('skipWaiting'),
    '包含 clientsClaim': swContent.includes('clientsClaim'),
  };
  
  console.log('\n   内容检查:');
  Object.entries(checks).forEach(([check, passed]) => {
    console.log(`   ${passed ? '✅' : '❌'} ${check}`);
  });
  
  // 检查缓存策略
  const cacheStrategies = {
    'CacheFirst (图片)': swContent.includes('CacheFirst'),
    'StaleWhileRevalidate (静态资源)': swContent.includes('StaleWhileRevalidate'),
    'NetworkFirst (API)': swContent.includes('NetworkFirst'),
  };
  
  console.log('\n   缓存策略:');
  Object.entries(cacheStrategies).forEach(([strategy, found]) => {
    console.log(`   ${found ? '✅' : '❌'} ${strategy}`);
  });
  
  // 检查缓存名称
  const cacheNames = ['images-cache', 'static-resources', 'api-cache', 'tensorflow-cache'];
  console.log('\n   缓存名称:');
  cacheNames.forEach(name => {
    const found = swContent.includes(name);
    console.log(`   ${found ? '✅' : '❌'} ${name}`);
  });
  
} else {
  console.log(`   ❌ Service Worker 文件不存在: ${swPath}`);
  console.log('   💡 请运行: npm run build');
  process.exit(1);
}

// 2. 检查 Workbox 依赖文件
console.log('\n2. 检查 Workbox 依赖文件...');
const workboxPath = path.join(__dirname, '../dist/workbox-37dc3333.js');
if (fs.existsSync(workboxPath)) {
  const workboxSize = fs.statSync(workboxPath).size;
  console.log(`   ✅ Workbox 文件存在: ${path.basename(workboxPath)}`);
  console.log(`   📦 文件大小: ${workboxSize} bytes`);
} else {
  console.log(`   ⚠️  Workbox 文件不存在（可能使用了 CDN）`);
}

// 3. 检查 index.html 是否包含必要的脚本
console.log('\n3. 检查 index.html...');
const indexPath = path.join(__dirname, '../dist/index.html');
if (fs.existsSync(indexPath)) {
  const htmlContent = fs.readFileSync(indexPath, 'utf8');
  console.log(`   ✅ index.html 存在`);
  
  // 检查是否包含主应用脚本
  const hasMainScript = htmlContent.includes('main.') && htmlContent.includes('.js');
  console.log(`   ${hasMainScript ? '✅' : '❌'} 包含主应用脚本`);
  
  // 检查是否包含 Vue
  const hasVue = htmlContent.includes('vue.');
  console.log(`   ${hasVue ? '✅' : '❌'} 包含 Vue 脚本`);
  
} else {
  console.log(`   ❌ index.html 不存在`);
}

// 4. 检查源代码配置
console.log('\n4. 检查源代码配置...');
const workboxUtilsPath = path.join(__dirname, '../src/utils/workbox.js');
if (fs.existsSync(workboxUtilsPath)) {
  const workboxUtilsContent = fs.readFileSync(workboxUtilsPath, 'utf8');
  console.log(`   ✅ workbox.js 配置文件存在`);
  
  const configChecks = {
    '使用 Workbox 类': workboxUtilsContent.includes('Workbox'),
    '注册 Service Worker': workboxUtilsContent.includes('register'),
    '监听事件': workboxUtilsContent.includes('addEventListener'),
    '生产环境检查': workboxUtilsContent.includes('NODE_ENV') && workboxUtilsContent.includes('production'),
  };
  
  Object.entries(configChecks).forEach(([check, passed]) => {
    console.log(`   ${passed ? '✅' : '❌'} ${check}`);
  });
} else {
  console.log(`   ❌ workbox.js 配置文件不存在`);
}

// 5. 检查 webpack 配置
console.log('\n5. 检查 Webpack 配置...');
const webpackConfigPath = path.join(__dirname, '../webpack.config.js');
if (fs.existsSync(webpackConfigPath)) {
  const webpackConfigContent = fs.readFileSync(webpackConfigPath, 'utf8');
  console.log(`   ✅ webpack.config.js 存在`);
  
  const webpackChecks = {
    '包含 GenerateSW': webpackConfigContent.includes('GenerateSW'),
    '配置 runtimeCaching': webpackConfigContent.includes('runtimeCaching'),
    '配置 clientsClaim': webpackConfigContent.includes('clientsClaim'),
    '配置 skipWaiting': webpackConfigContent.includes('skipWaiting'),
  };
  
  Object.entries(webpackChecks).forEach(([check, passed]) => {
    console.log(`   ${passed ? '✅' : '❌'} ${check}`);
  });
} else {
  console.log(`   ❌ webpack.config.js 不存在`);
}

// 6. 检查 main.js 是否初始化 Workbox
console.log('\n6. 检查应用入口文件...');
const mainJsPath = path.join(__dirname, '../src/main.js');
if (fs.existsSync(mainJsPath)) {
  const mainJsContent = fs.readFileSync(mainJsPath, 'utf8');
  console.log(`   ✅ main.js 存在`);
  
  const initChecks = {
    '导入 initWorkbox': mainJsContent.includes('initWorkbox'),
    '调用 initWorkbox': mainJsContent.includes('initWorkbox()'),
    '生产环境条件': mainJsContent.includes('NODE_ENV') && mainJsContent.includes('production'),
  };
  
  Object.entries(initChecks).forEach(([check, passed]) => {
    console.log(`   ${passed ? '✅' : '❌'} ${check}`);
  });
} else {
  console.log(`   ❌ main.js 不存在`);
}

// 总结
console.log('\n' + '='.repeat(50));
console.log('\n📋 验证总结:');
console.log('\n✅ 所有文件检查完成！');
console.log('\n💡 下一步操作:');
console.log('   1. 确保 Nginx 正在运行并配置正确');
console.log('   2. 访问 https://localhost');
console.log('   3. 打开 Chrome DevTools → Application → Service Workers');
console.log('   4. 检查 Service Worker 是否已注册并激活');
console.log('   5. 查看 Cache Storage 中的 Workbox 缓存条目');
console.log('\n📝 如果 Service Worker 未注册，请检查:');
console.log('   - 浏览器控制台是否有错误信息');
console.log('   - 是否通过 HTTPS 访问（不能是 HTTP）');
console.log('   - 是否使用生产构建（npm run build）');
console.log('   - 浏览器是否支持 Service Worker');
console.log('\n');

