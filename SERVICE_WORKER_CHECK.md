# Service Worker 检查指南

## 快速检查方法

### 方法 1: 使用检查工具页面

1. 将 `check-sw.html` 复制到 `dist` 目录：
   ```bash
   cp check-sw.html dist/
   ```

2. 访问 `https://localhost/check-sw.html`

3. 点击"检查全部"按钮查看结果

### 方法 2: 在浏览器控制台运行

访问 `https://localhost` 后，在 Chrome DevTools 控制台中粘贴并运行以下代码：

```javascript
(async function checkServiceWorker() {
  console.log('=== Service Worker 检查 ===\n');
  
  // 1. 检查支持
  if (!('serviceWorker' in navigator)) {
    console.error('❌ 浏览器不支持 Service Worker');
    return;
  }
  console.log('✅ 浏览器支持 Service Worker\n');
  
  // 2. 检查注册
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
  
  // 3. 检查 Cache Storage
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

### 方法 3: 使用 Chrome DevTools

1. 打开 Chrome DevTools (F12)
2. 转到 **Application** 标签
3. 在左侧菜单中找到 **Service Workers**
4. 检查：
   - ✅ Service Worker 是否显示为已注册
   - ✅ Scope 是否为 `https://localhost/`
   - ✅ 状态是否为 `activated`
5. 在左侧菜单中找到 **Cache Storage**
6. 展开查看缓存条目，应该看到：
   - `workbox-precache-v2-...` (预缓存)
   - `images-cache` (图片缓存)
   - `static-resources` (静态资源缓存)
   - `api-cache` (API 缓存)
   - `tensorflow-cache` (TensorFlow 缓存)

## 预期结果

### Service Worker 面板应该显示：
- ✅ **已注册**: Service Worker 已注册
- ✅ **Scope**: `https://localhost/`
- ✅ **状态**: `activated` (绿色，active)

### Cache Storage 应该包含：
- ✅ `workbox-precache-v2-...` - Workbox 预缓存
- `images-cache` - 图片缓存
- `static-resources` - JS/CSS 缓存
- `api-cache` - API 缓存（如果有 API 请求）
- `tensorflow-cache` - TensorFlow 缓存（如果有相关请求）

## 故障排除

### Service Worker 未注册

1. **检查构建**: 确保运行了 `npm run build`
2. **检查 HTTPS**: Service Worker 只能在 HTTPS 或 localhost 上工作
3. **检查控制台**: 查看是否有错误信息
4. **检查文件**: 确认 `dist/service-worker.js` 存在
5. **清除缓存**: 在 Application → Clear storage 中清除所有数据后重试

### Cache Storage 为空

1. **等待缓存**: Service Worker 需要时间缓存资源，刷新页面几次
2. **检查网络**: 在 Network 面板查看资源是否正常加载
3. **检查 Service Worker**: 确保 Service Worker 已激活

### Scope 不匹配

- Scope 应该是 `https://localhost/`（注意末尾的斜杠）
- 如果不同，检查 `src/utils/workbox.js` 中的配置

## 验证清单

- [ ] Service Worker 已注册
- [ ] Scope 为 `https://localhost/`
- [ ] 状态为 `activated`
- [ ] Cache Storage 中有 Workbox 缓存条目
- [ ] 至少有一个 `workbox-precache-v2-...` 缓存
- [ ] 控制台没有错误信息

