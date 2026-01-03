// Service Worker 检查脚本
// 在浏览器控制台中运行此脚本，或访问 https://localhost 后在控制台执行

async function checkServiceWorker() {
  console.log('=== Service Worker 检查 ===\n');
  
  // 1. 检查 Service Worker 支持
  if (!('serviceWorker' in navigator)) {
    console.error('❌ 浏览器不支持 Service Worker');
    return;
  }
  console.log('✅ 浏览器支持 Service Worker\n');
  
  // 2. 检查注册状态
  try {
    const registration = await navigator.serviceWorker.getRegistration();
    
    if (registration) {
      console.log('✅ Service Worker 已注册');
      console.log('📍 Scope:', registration.scope);
      console.log('📍 当前 URL:', window.location.href);
      
      // 检查 scope 是否匹配
      const expectedScope = window.location.origin + '/';
      if (registration.scope === expectedScope) {
        console.log('✅ Scope 正确:', expectedScope);
      } else {
        console.warn('⚠️ Scope 不匹配:', registration.scope, '期望:', expectedScope);
      }
      
      // 检查 Service Worker 状态
      if (registration.active) {
        console.log('✅ 状态: activated (active)');
        console.log('📍 Active Worker Script:', registration.active.scriptURL);
      } else if (registration.installing) {
        console.log('⏳ 状态: installing');
      } else if (registration.waiting) {
        console.log('⏸️ 状态: waiting');
      } else {
        console.log('❓ 状态: 未知');
      }
      
      // 检查所有 Service Workers
      const allRegistrations = await navigator.serviceWorker.getRegistrations();
      console.log('\n📊 所有注册的 Service Workers:', allRegistrations.length);
      allRegistrations.forEach((reg, index) => {
        console.log(`  ${index + 1}. Scope: ${reg.scope}`);
        if (reg.active) console.log(`     Active: ${reg.active.scriptURL}`);
        if (reg.waiting) console.log(`     Waiting: ${reg.waiting.scriptURL}`);
        if (reg.installing) console.log(`     Installing: ${reg.installing.scriptURL}`);
      });
      
    } else {
      console.error('❌ Service Worker 未注册');
      console.log('💡 提示: 确保使用生产构建 (npm run build)');
      console.log('💡 提示: 确保通过 HTTPS 访问 (https://localhost)');
      return;
    }
  } catch (error) {
    console.error('❌ 检查 Service Worker 时出错:', error);
    return;
  }
  
  // 3. 检查 Cache Storage
  console.log('\n=== Cache Storage 检查 ===\n');
  
  try {
    const cacheNames = await caches.keys();
    console.log(`📦 找到 ${cacheNames.length} 个缓存:`);
    
    if (cacheNames.length === 0) {
      console.warn('⚠️ 没有找到缓存条目');
      console.log('💡 提示: 可能需要刷新页面或等待 Service Worker 缓存资源');
    } else {
      for (const cacheName of cacheNames) {
        console.log(`\n📦 缓存名称: ${cacheName}`);
        const cache = await caches.open(cacheName);
        const keys = await cache.keys();
        console.log(`   条目数量: ${keys.length}`);
        
        // 显示前 5 个条目
        const previewKeys = keys.slice(0, 5);
        previewKeys.forEach((request, index) => {
          const url = request.url;
          console.log(`   ${index + 1}. ${url}`);
        });
        if (keys.length > 5) {
          console.log(`   ... 还有 ${keys.length - 5} 个条目`);
        }
        
        // 检查是否是 Workbox 缓存
        if (cacheName.includes('workbox') || 
            cacheName.includes('precache') ||
            cacheName === 'images-cache' ||
            cacheName === 'static-resources' ||
            cacheName === 'api-cache' ||
            cacheName === 'tensorflow-cache') {
          console.log(`   ✅ 这是 Workbox 缓存`);
        }
      }
    }
  } catch (error) {
    console.error('❌ 检查 Cache Storage 时出错:', error);
  }
  
  // 4. 检查 Workbox 全局对象
  console.log('\n=== Workbox 检查 ===\n');
  
  if (window.__WB_MANIFEST) {
    console.log('✅ 找到 Workbox Manifest');
    console.log('📦 Manifest 条目数:', window.__WB_MANIFEST.length);
  } else {
    console.log('ℹ️ 未找到 window.__WB_MANIFEST (这是正常的，manifest 在 Service Worker 中)');
  }
  
  console.log('\n=== 检查完成 ===');
  console.log('\n💡 如果 Service Worker 未注册，请检查:');
  console.log('   1. 是否使用生产构建 (npm run build)');
  console.log('   2. 是否通过 HTTPS 访问 (https://localhost)');
  console.log('   3. 浏览器控制台是否有错误信息');
  console.log('   4. Chrome DevTools → Application → Service Workers 中的状态');
}

// 自动运行（如果在浏览器环境中）
if (typeof window !== 'undefined') {
  checkServiceWorker();
}

// 导出函数供手动调用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = checkServiceWorker;
}

