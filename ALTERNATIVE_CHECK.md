# Service Worker 检查 - 替代方案

## 问题：HTTPS 隐私设置错误

如果浏览器因为隐私设置或证书问题无法打开 `https://localhost`，可以使用以下替代方案：

## 方案 1: 使用 HTTP 服务器（推荐）

Service Worker 在 `localhost` 的 HTTP 上也可以工作！

### 启动 HTTP 服务器

```bash
npm run serve:http
```

或者：

```bash
node scripts/start-http-server.js
```

然后访问：
- 主应用: `http://localhost:8080`
- 检查工具: `http://localhost:8080/check-sw.html`

### 检查步骤

1. 访问 `http://localhost:8080/check-sw.html`
2. 点击"检查全部"按钮
3. 查看结果

或者：

1. 访问 `http://localhost:8080`
2. 打开 Chrome DevTools (F12)
3. 转到 **Application** 标签
4. 检查 **Service Workers** 和 **Cache Storage**

## 方案 2: 修复浏览器证书问题

### Chrome/Edge

1. 访问 `https://localhost`
2. 看到证书错误页面时，点击"高级"
3. 点击"继续前往 localhost（不安全）"

### Firefox

1. 访问 `https://localhost`
2. 点击"高级"
3. 点击"接受风险并继续"

### 永久信任证书

```bash
# 查看证书位置
ls -l /etc/nginx/ssl/localhost.crt

# 在 Chrome 中：
# 1. 访问 chrome://settings/certificates
# 2. 点击"授权机构"标签
# 3. 点击"导入"
# 4. 选择 /etc/nginx/ssl/localhost.crt
# 5. 勾选"信任此证书以标识网站"
```

## 方案 3: 使用 Python 简单服务器

```bash
cd dist
python3 -m http.server 8080
```

然后访问 `http://localhost:8080`

## 方案 4: 使用 Node.js serve 包

```bash
npx serve dist -p 8080
```

然后访问 `http://localhost:8080`

## 方案 5: 在控制台直接检查

如果页面能加载但 DevTools 打不开，可以在页面中直接运行：

1. 访问应用页面（HTTP 或 HTTPS）
2. 按 `F12` 打开控制台
3. 运行以下代码：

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

## 推荐方案

**最简单的方法**：使用 HTTP 服务器

```bash
npm run serve:http
```

然后访问 `http://localhost:8080/check-sw.html`

Service Worker 在 `localhost` 的 HTTP 上完全正常工作，不需要 HTTPS！

