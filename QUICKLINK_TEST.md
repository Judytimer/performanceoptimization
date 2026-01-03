# Quicklink 预加载测试指南

## ✅ Service Worker 检查已完成

根据您的检查结果：
- ✅ Service Worker 已注册
- ✅ Scope: `http://localhost:8080/`
- ✅ 状态: `activated`
- ✅ Cache Storage 中有 Workbox 缓存（6 个条目）

现在进行 **Quicklink 预加载测试**。

## 🔍 Quicklink 测试步骤

### 方法 1: 使用 Chrome DevTools Network 面板（推荐）

1. **访问应用**: `http://localhost:8080`

2. **打开 Chrome DevTools**:
   - 按 `F12` 或右键 → 检查

3. **转到 Network 面板**:
   - 点击 **Network** 标签
   - 确保勾选了 **Preserve log**（保留日志）

4. **观察预加载行为**:
   - 将鼠标悬停在导航链接上（如 `/about`, `/products` 等）
   - 应该能看到 `prefetch` 请求出现在 Network 面板中
   - 请求类型应该是 `prefetch` 或 `other`
   - 状态码应该是 `200` 或 `(from disk cache)`

5. **检查预加载的链接**:
   - 查看 Network 面板中的请求
   - 应该能看到以下类型的请求：
     - `prefetch` - Quicklink 预加载的链接
     - 请求的 URL 应该是应用内的路由（如 `/about`, `/products`）

### 方法 2: 在控制台检查 Quicklink 状态

访问 `http://localhost:8080` 后，在控制台运行：

```javascript
// 检查 Quicklink 是否已初始化
console.log('Quicklink 状态检查');

// 检查是否有 prefetch 链接
const prefetchLinks = document.querySelectorAll('link[rel="prefetch"]');
console.log(`找到 ${prefetchLinks.length} 个 prefetch 链接:`);
prefetchLinks.forEach((link, index) => {
  console.log(`${index + 1}. ${link.href}`);
});

// 检查 Network 面板中的 prefetch 请求
// 注意：这需要在 Network 面板中手动查看
```

### 方法 3: 测试预加载功能

1. **清除缓存**:
   - Chrome DevTools → Application → Clear storage
   - 点击 "Clear site data"

2. **打开 Network 面板**:
   - 确保勾选 "Preserve log"

3. **访问首页**: `http://localhost:8080`

4. **将鼠标悬停在链接上**:
   - 悬停在导航链接上（如 "关于"、"产品" 等）
   - 观察 Network 面板，应该能看到 prefetch 请求

5. **点击链接**:
   - 点击链接后，页面应该立即加载（因为已预加载）
   - 在 Network 面板中，该请求可能显示为 `(from disk cache)` 或 `(from prefetch cache)`

### 方法 4: 检查 Guess.js 智能预加载

Quicklink 集成了 Guess.js，会根据访问模式智能预加载。

1. **访问不同路由多次**:
   - 访问 `/` → `/about` → `/products` → `/`
   - 重复几次

2. **查看控制台**:
   - 应该能看到 `Guess.js suggestions` 日志
   - 显示建议预加载的路由

3. **观察预加载行为**:
   - 频繁访问的路由会被优先预加载

## 📋 预期结果

### Network 面板应该显示：

1. **Prefetch 请求**:
   - 类型: `prefetch` 或 `other`
   - 方法: `GET`
   - 状态: `200` 或 `(from disk cache)`
   - URL: 应用内的路由（如 `/about`, `/products`）

2. **预加载时机**:
   - 当鼠标悬停在链接上时
   - 或在页面空闲时自动预加载

3. **控制台日志**:
   - `Quicklink initialized for prefetching`
   - `Guess.js suggestions: [...]`

### 验证清单

- [ ] Network 面板中能看到 `prefetch` 请求
- [ ] 悬停链接时触发预加载
- [ ] 控制台显示 Quicklink 初始化日志
- [ ] 控制台显示 Guess.js 建议
- [ ] 点击链接后页面快速加载（已预加载）

## 🔧 配置说明

Quicklink 的配置在 `src/utils/quicklink.js` 中：

```javascript
listen({
  ignores: [
    /\/api\//,              // 忽略 API 请求
    uri => uri.includes('.pdf'),
    uri => uri.includes('mailto:'),
    uri => uri.includes('tel:'),
    uri => uri.includes('javascript:'),
  ],
  limit: 2,                 // 最多预加载 2 个链接
  threshold: 0.5,           // 阈值 0.5
  origins: true,            // 支持外部链接
});
```

## 🐛 故障排除

### 如果看不到 prefetch 请求：

1. **检查是否在生产模式**:
   - Quicklink 只在生产环境启用
   - 确保使用 `npm run build` 构建
   - 确保使用生产服务器（不是 `npm run dev`）

2. **检查 Network 面板设置**:
   - 确保勾选了 "Preserve log"
   - 确保过滤器没有隐藏 prefetch 请求
   - 尝试清除过滤器，显示所有请求

3. **检查控制台**:
   - 查看是否有错误信息
   - 查看是否有 `Quicklink initialized` 日志

4. **检查链接**:
   - 确保链接是 `<a>` 标签
   - 确保链接是应用内的路由（不是外部链接，除非配置了 `origins: true`）

5. **等待空闲时间**:
   - Quicklink 在浏览器空闲时预加载
   - 可能需要等待几秒钟

### 如果预加载不工作：

1. **检查浏览器支持**:
   - Quicklink 需要现代浏览器
   - 检查是否支持 `prefetch`

2. **检查网络条件**:
   - Quicklink 在慢速网络（2G）或 Save-Data 模式下不会预加载
   - 检查 `navigator.connection`

3. **检查控制台错误**:
   - 查看是否有 JavaScript 错误

## 📝 下一步

完成 Quicklink 测试后，可以继续测试其他功能：
- Guess.js 智能预加载
- 性能监控 SDK
- Source Map 调试

---

**提示**: 如果使用 HTTP 服务器（`npm run serve:http`），确保访问的是 `http://localhost:8080`，而不是开发服务器。

