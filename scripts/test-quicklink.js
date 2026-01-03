#!/usr/bin/env node
/**
 * Quicklink 测试辅助脚本
 * 用于验证 Quicklink 配置和生成测试报告
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Quicklink 配置检查\n');
console.log('='.repeat(50));

// 1. 检查 quicklink.js 配置文件
console.log('\n1. 检查 Quicklink 配置文件...');
const quicklinkPath = path.join(__dirname, '../src/utils/quicklink.js');
if (fs.existsSync(quicklinkPath)) {
  const quicklinkContent = fs.readFileSync(quicklinkPath, 'utf8');
  console.log(`   ✅ quicklink.js 存在`);
  
  const checks = {
    '导入 quicklink': quicklinkContent.includes('quicklink'),
    '调用 listen': quicklinkContent.includes('listen('),
    '配置 ignores': quicklinkContent.includes('ignores:'),
    '配置 limit': quicklinkContent.includes('limit:'),
    '配置 threshold': quicklinkContent.includes('threshold:'),
    '配置 origins': quicklinkContent.includes('origins:'),
    '集成 Guess.js': quicklinkContent.includes('guess'),
  };
  
  console.log('\n   配置检查:');
  Object.entries(checks).forEach(([check, passed]) => {
    console.log(`   ${passed ? '✅' : '❌'} ${check}`);
  });
  
  // 提取配置值
  const limitMatch = quicklinkContent.match(/limit:\s*(\d+)/);
  const thresholdMatch = quicklinkContent.match(/threshold:\s*([\d.]+)/);
  const originsMatch = quicklinkContent.match(/origins:\s*(true|false)/);
  
  console.log('\n   配置值:');
  if (limitMatch) {
    console.log(`   📦 limit: ${limitMatch[1]}`);
  }
  if (thresholdMatch) {
    console.log(`   📊 threshold: ${thresholdMatch[1]}`);
  }
  if (originsMatch) {
    console.log(`   🌐 origins: ${originsMatch[1]}`);
  }
  
} else {
  console.log(`   ❌ quicklink.js 不存在`);
}

// 2. 检查 main.js 中的初始化
console.log('\n2. 检查应用入口文件...');
const mainJsPath = path.join(__dirname, '../src/main.js');
if (fs.existsSync(mainJsPath)) {
  const mainJsContent = fs.readFileSync(mainJsPath, 'utf8');
  console.log(`   ✅ main.js 存在`);
  
  const initChecks = {
    '导入 initQuicklink': mainJsContent.includes('initQuicklink'),
    '调用 initQuicklink': mainJsContent.includes('initQuicklink()'),
    '生产环境条件': mainJsContent.includes('NODE_ENV') && mainJsContent.includes('production'),
  };
  
  Object.entries(initChecks).forEach(([check, passed]) => {
    console.log(`   ${passed ? '✅' : '❌'} ${check}`);
  });
} else {
  console.log(`   ❌ main.js 不存在`);
}

// 3. 检查 package.json 中的依赖
console.log('\n3. 检查依赖...');
const packageJsonPath = path.join(__dirname, '../package.json');
if (fs.existsSync(packageJsonPath)) {
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  const hasQuicklink = packageJson.dependencies && packageJson.dependencies.quicklink;
  
  if (hasQuicklink) {
    console.log(`   ✅ quicklink 已安装: ${packageJson.dependencies.quicklink}`);
  } else {
    console.log(`   ❌ quicklink 未安装`);
  }
} else {
  console.log(`   ❌ package.json 不存在`);
}

// 4. 检查路由配置
console.log('\n4. 检查路由配置...');
const routerPath = path.join(__dirname, '../src/router/index.js');
if (fs.existsSync(routerPath)) {
  const routerContent = fs.readFileSync(routerPath, 'utf8');
  console.log(`   ✅ router/index.js 存在`);
  
  // 检查是否有路由定义
  const hasRoutes = routerContent.includes('routes') || routerContent.includes('createRouter');
  console.log(`   ${hasRoutes ? '✅' : '❌'} 路由配置存在`);
  
  // 提取路由路径
  const routeMatches = routerContent.match(/path:\s*['"]([^'"]+)['"]/g);
  if (routeMatches) {
    console.log(`\n   路由路径:`);
    routeMatches.forEach((match, index) => {
      const path = match.match(/['"]([^'"]+)['"]/)[1];
      console.log(`   ${index + 1}. ${path}`);
    });
  }
} else {
  console.log(`   ❌ router/index.js 不存在`);
}

// 5. 检查 Guess.js 集成
console.log('\n5. 检查 Guess.js 集成...');
const guessPath = path.join(__dirname, '../src/utils/guess.js');
if (fs.existsSync(guessPath)) {
  const guessContent = fs.readFileSync(guessPath, 'utf8');
  console.log(`   ✅ guess.js 存在`);
  
  const guessChecks = {
    '初始化函数': guessContent.includes('initGuess'),
    '获取建议函数': guessContent.includes('getPrefetchSuggestions'),
    '预加载函数': guessContent.includes('prefetchRoute'),
  };
  
  Object.entries(guessChecks).forEach(([check, passed]) => {
    console.log(`   ${passed ? '✅' : '❌'} ${check}`);
  });
} else {
  console.log(`   ⚠️  guess.js 不存在（Guess.js 是可选的）`);
}

// 总结
console.log('\n' + '='.repeat(50));
console.log('\n📋 检查总结:');
console.log('\n✅ 配置检查完成！');
console.log('\n💡 测试步骤:');
console.log('   1. 确保使用生产构建: npm run build');
console.log('   2. 启动服务器: npm run serve:http');
console.log('   3. 访问: http://localhost:8080');
console.log('   4. 打开 Chrome DevTools → Network 面板');
console.log('   5. 将鼠标悬停在导航链接上');
console.log('   6. 观察 prefetch 请求');
console.log('\n📝 详细测试指南请查看: QUICKLINK_TEST.md\n');

