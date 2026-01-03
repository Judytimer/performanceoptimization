# 快速检查指南 - 使用 HTTP（无需证书）

## 🚀 已启动 HTTP 服务器

HTTP 服务器已在后台运行！

## 📱 访问地址

### 方法 1: 使用检查工具页面（最简单）

访问: **http://localhost:8080/check-sw.html**

然后点击"检查全部"按钮即可查看结果。

### 方法 2: 使用 Chrome DevTools

1. 访问: **http://localhost:8080**
2. 打开 Chrome DevTools (F12)
3. 转到 **Application** 标签
4. 检查 **Service Workers**:
   - 确认已注册
   - Scope: `http://localhost:8080/`
   - 状态: `activated`
5. 检查 **Cache Storage**:
   - 查看是否有 Workbox 缓存条目

### 方法 3: 在控制台运行

访问 **http://localhost:8080** 后，在控制台运行：

```javascript
(async function checkServiceWorker() {
  console.log('=== Service Worker 检查 ===\n');
  
  if (!('serviceWorker' in navigator)) {
    console.error('❌ 浏览器不支持 Service Worker');
    return;
  }
  console.log('✅ 浏览器支持 Service Worker\n');
  
  try {
    const registration = await navigator.serviceWorker.getRegistration();
    
    if (registration) {
      console.log('✅ Service Worker 已注册');
      console.log('📍 Scope:', registration.scope);
      console.log('📍 当前 URL:', window.location.href);
      
      const expectedScope = window.location.origin + '/';
      if (registration.scope === expectedScope) {
        console.log('✅ Scope 正确:', expectedScope);
      } else {
        console.warn('⚠️ Scope 不匹配:', registration.scope, '期望:', expectedScope);
      }
      
      if (registration.active) {
        console.log('✅ 状态: activated (active)');
        console.log('📍 Active Worker Script:', registration.active.scriptURL);
      } else if (registration.installing) {
        console.log('⏳ 状态: installing');
      } else if (registration.waiting) {
        console.log('⏸️ 状态: waiting');
      }
      
    } else {
      console.error('❌ Service Worker 未注册');
      return;
    }
  } catch (error) {
    console.error('❌ 检查出错:', error);
    return;
  }
  
  console.log('\n=== Cache Storage 检查 ===\n');
  
  try {
    const cacheNames = await caches.keys();
    console.log(`📦 找到 ${cacheNames.length} 个缓存:`);
    
    for (const cacheName of cacheNames) {
      console.log(`\n📦 缓存名称: ${cacheName}`);
      const cache = await caches.open(cacheName);
      const keys = await cache.keys();
      console.log(`   条目数量: ${keys.length}`);
      
      if (cacheName.includes('workbox') || 
          cacheName.includes('precache') ||
          ['images-cache', 'static-resources', 'api-cache', 'tensorflow-cache'].includes(cacheName)) {
        console.log(`   ✅ 这是 Workbox 缓存`);
      }
    }
  } catch (error) {
    console.error('❌ 检查 Cache Storage 出错:', error);
  }
  
  console.log('\n=== 检查完成 ===');
})();
```

## ✅ 预期结果

- Service Worker 已注册
- Scope: `http://localhost:8080/`
- 状态: `activated`
- Cache Storage 中有 Workbox 缓存条目

## 💡 重要提示

**Service Worker 在 `localhost` 的 HTTP 上完全正常工作！**

不需要 HTTPS，不需要处理证书问题。直接访问 HTTP 地址即可。

## 🛑 停止服务器

如果需要停止服务器，在终端按 `Ctrl+C`。

或者重新启动：

```bash
npm run serve:http
```

