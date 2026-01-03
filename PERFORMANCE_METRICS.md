# 性能指标说明

参考 [web.dev](https://web.dev) 的性能最佳实践。

## Core Web Vitals（核心Web指标）

### 1. LCP (Largest Contentful Paint) - 最大内容绘制

**定义**：页面加载过程中，最大内容元素渲染完成的时间。

**目标**：
- 良好：≤ 2.5秒
- 需要改进：2.5秒 - 4秒
- 差：> 4秒

**优化方法**：
- 优化服务器响应时间（TTFB）
- 使用CDN
- 预加载关键资源
- 优化图片大小和格式
- 减少阻塞渲染的资源

### 2. FID (First Input Delay) - 首次输入延迟

**定义**：用户首次与页面交互（点击、输入等）到浏览器响应该交互的时间。

**目标**：
- 良好：≤ 100毫秒
- 需要改进：100毫秒 - 300毫秒
- 差：> 300毫秒

**优化方法**：
- 减少JavaScript执行时间
- 代码分割和懒加载
- 使用Web Workers处理长任务
- 优化第三方脚本

### 3. CLS (Cumulative Layout Shift) - 累积布局偏移

**定义**：页面加载过程中，所有意外布局偏移的累积分数。

**目标**：
- 良好：≤ 0.1
- 需要改进：0.1 - 0.25
- 差：> 0.25

**优化方法**：
- 为图片和视频设置尺寸属性
- 避免在现有内容上方插入内容
- 使用transform动画代替改变布局的属性
- 预加载字体

## 其他重要指标

### 4. TTFB (Time to First Byte) - 首字节时间

**定义**：从请求发送到收到第一个字节的时间。

**目标**：< 800毫秒

**优化方法**：
- 使用CDN
- 优化服务器性能
- 使用HTTP/2或HTTP/3
- 启用压缩

### 5. FCP (First Contentful Paint) - 首次内容绘制

**定义**：页面首次渲染任何文本、图片或非空白canvas的时间。

**目标**：
- 良好：≤ 1.8秒
- 需要改进：1.8秒 - 3秒
- 差：> 3秒

### 6. TTI (Time to Interactive) - 可交互时间

**定义**：页面完全可交互的时间（所有资源加载完成，主线程空闲）。

**目标**：< 3.8秒

### 7. TBT (Total Blocking Time) - 总阻塞时间

**定义**：主线程被阻塞超过50毫秒的任务的总时间。

**目标**：< 200毫秒

## Navigation Timing API

```javascript
const timing = performance.timing;

// DNS查询时间
const dnsTime = timing.domainLookupEnd - timing.domainLookupStart;

// TCP连接时间
const tcpTime = timing.connectEnd - timing.connectStart;

// 请求时间
const requestTime = timing.responseStart - timing.requestStart;

// 响应时间
const responseTime = timing.responseEnd - timing.responseStart;

// DOM解析时间
const domParseTime = timing.domInteractive - timing.responseEnd;

// 页面完全加载时间
const loadTime = timing.loadEventEnd - timing.navigationStart;
```

## Resource Timing API

```javascript
const resources = performance.getEntriesByType('resource');

resources.forEach(resource => {
  console.log({
    name: resource.name,
    type: resource.initiatorType,
    duration: resource.duration,
    size: resource.transferSize,
  });
});
```

## Paint Timing API

```javascript
const paintEntries = performance.getEntriesByType('paint');

paintEntries.forEach(entry => {
  console.log(`${entry.name}: ${entry.startTime}ms`);
});
```

## 性能监控SDK实现

本项目实现了完整的性能监控SDK，包括：

1. **自动收集指标**
   - Navigation Timing
   - Resource Timing
   - Paint Timing
   - Web Vitals (LCP, FID, CLS)
   - Long Tasks
   - Errors

2. **实时报告**
   - 控制台输出
   - 可配置发送到后端API

3. **使用方式**

```javascript
// 获取所有指标
const metrics = window.__performanceMonitor.getMetrics();

// 获取性能报告
const report = window.__performanceMonitor.getReport();
```

## 性能优化检查清单

### 加载性能
- [ ] 启用HTTP/2或HTTP/3
- [ ] 启用GZIP/Brotli压缩
- [ ] 使用CDN
- [ ] 优化图片（WebP、懒加载）
- [ ] 代码分割和懒加载
- [ ] 预加载关键资源
- [ ] 使用Service Worker缓存

### 渲染性能
- [ ] 减少关键渲染路径
- [ ] 内联关键CSS
- [ ] 延迟非关键CSS
- [ ] 优化字体加载
- [ ] 避免阻塞渲染的JavaScript

### 运行时性能
- [ ] 减少JavaScript执行时间
- [ ] 使用Web Workers处理长任务
- [ ] 优化DOM操作
- [ ] 使用虚拟滚动
- [ ] 防抖和节流

### 缓存策略
- [ ] 静态资源强缓存
- [ ] HTML协商缓存（ETag）
- [ ] Service Worker缓存
- [ ] 本地存储（LocalForage）

## 参考资源

- [Web.dev](https://web.dev) - Web性能最佳实践
- [Web Vitals](https://web.dev/vitals/) - 核心Web指标
- [Chrome User Experience Report](https://developers.google.com/web/tools/chrome-user-experience-report)
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)

