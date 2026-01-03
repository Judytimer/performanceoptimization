# 性能优化实践项目

这是一个完整的前端性能优化实践项目，包含了各种性能优化技术的实现。

## 功能特性

### 周六作业

1. **Nginx配置**
   - ✅ HTTP/2支持
   - ✅ HTTP/3支持
   - ✅ ETag协商缓存
   - ✅ Cache-Control强缓存
   - ✅ GZIP和Brotli压缩

2. **Webpack优化**
   - ✅ CSS内联到HTML
   - ✅ 代码分包策略
   - ✅ Brotli图片压缩
   - ✅ GZIP压缩

3. **预加载和预渲染**
   - ✅ Quicklink集成
   - ✅ Guess.js智能预加载
   - ✅ 支持TensorFlow.org等外部链接

4. **本地缓存**
   - ✅ LocalForage实现
   - ✅ Basket.js风格API
   - ✅ Workbox Service Worker

5. **Chrome DevTools MCP**
   - ✅ Sourcemap配置
   - ✅ Vue路由问题调试
   - ✅ 性能问题定位

### 周日作业

1. **性能指标了解**
   - ✅ Web Vitals监控
   - ✅ Navigation Timing
   - ✅ Resource Timing
   - ✅ Paint Timing

2. **性能监控SDK**
   - ✅ 完整的性能监控实现
   - ✅ 错误追踪
   - ✅ 长任务监控

## 安装和运行

### 1. 安装依赖

```bash
npm install
```

### 2. 开发模式

```bash
npm run dev
```

### 3. 生产构建

```bash
npm run build
```

### 4. 配置Nginx

1. 生成SSL证书（用于HTTP/2和HTTP/3）：
```bash
sudo mkdir -p /etc/nginx/ssl
sudo openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout /etc/nginx/ssl/localhost.key \
  -out /etc/nginx/ssl/localhost.crt
```

2. 复制nginx配置文件：
```bash
sudo cp nginx.conf /etc/nginx/sites-available/performance
sudo ln -s /etc/nginx/sites-available/performance /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

3. 注意：HTTP/3需要Nginx 1.25+和QUIC支持

### 5. 测试缓存

- 打开Chrome DevTools
- Network标签查看响应头：
  - `Cache-Control`: 强缓存
  - `ETag`: 协商缓存
- Application标签查看Service Worker和Cache Storage

### 6. Sourcemap调试

1. 构建生产版本：`npm run build`
2. 打开Chrome DevTools
3. 进入Sources标签
4. 找到`webpack://`下的源文件
5. 在`Problematic.vue`中设置断点
6. 访问 `/problematic` 路由进行调试

## 项目结构

```
Performance/
├── public/
│   ├── index.html
│   └── sw.js          # Service Worker
├── src/
│   ├── views/         # 页面组件
│   │   ├── Home.vue
│   │   ├── About.vue
│   │   ├── Products.vue
│   │   └── Problematic.vue  # 有问题的路由（用于调试）
│   ├── utils/
│   │   ├── quicklink.js      # Quicklink配置
│   │   ├── workbox.js        # Workbox配置
│   │   ├── cache-manager.js  # 本地缓存管理
│   │   └── performance-monitor.js  # 性能监控SDK
│   ├── router/
│   │   └── index.js   # Vue Router配置
│   ├── App.vue
│   └── main.js
├── nginx.conf         # Nginx配置
├── webpack.config.js  # Webpack配置
└── package.json
```

## 性能监控SDK使用

性能监控SDK会自动初始化，可以通过以下方式使用：

```javascript
// 获取所有指标
const metrics = window.__performanceMonitor.getMetrics();

// 获取性能报告
const report = window.__performanceMonitor.getReport();
```

## 注意事项

1. HTTP/3需要Nginx 1.25+版本和QUIC支持
2. Service Worker只在生产环境启用
3. Sourcemap在生产构建中已启用，便于调试
4. 性能监控数据默认输出到控制台，可配置发送到后端API

## 参考资源

- [web.dev](https://web.dev) - Web性能最佳实践
- [Web Vitals](https://web.dev/vitals/) - 核心Web指标
- [Workbox](https://developers.google.com/web/tools/workbox) - Service Worker工具库
- [Quicklink](https://github.com/GoogleChromeLabs/quicklink) - 智能预加载

