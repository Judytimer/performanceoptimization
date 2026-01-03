# 测试指南

## 一、Nginx配置测试

### 1. 生成SSL证书

```bash
cd /home/judytimer/Performance
bash scripts/generate-ssl.sh
```

或者手动生成：

```bash
sudo mkdir -p /etc/nginx/ssl
sudo openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout /etc/nginx/ssl/localhost.key \
  -out /etc/nginx/ssl/localhost.crt \
  -subj "/C=CN/ST=State/L=City/O=Organization/CN=localhost"
```

### 2. 配置Nginx

```bash
# 复制配置文件
sudo cp nginx.conf /etc/nginx/sites-available/performance

# 创建符号链接
sudo ln -s /etc/nginx/sites-available/performance /etc/nginx/sites-enabled/

# 测试配置
sudo nginx -t

# 重新加载Nginx
sudo systemctl reload nginx
```

### 3. 测试HTTP/2和缓存

1. **测试HTTP/2**
   ```bash
   curl -I --http2 https://localhost
   ```
   应该看到 `HTTP/2 200`

2. **测试强缓存**
   - 打开Chrome DevTools → Network
   - 访问 `https://localhost`
   - 查看静态资源（.js, .css, .png等）的响应头
   - 应该看到 `Cache-Control: public, immutable`
   - 应该看到 `Expires` 头

3. **测试ETag协商缓存**
   - 查看HTML文件的响应头
   - 应该看到 `ETag` 头
   - 刷新页面，应该看到 `304 Not Modified`

4. **测试GZIP/Brotli**
   - 在Network面板查看响应头
   - 应该看到 `Content-Encoding: gzip` 或 `br`

## 二、Webpack构建测试

### 1. 开发模式

```bash
npm install
npm run dev
```

访问 `http://localhost:8080`

### 2. 生产构建

```bash
npm run build
```

检查 `dist` 目录：

- ✅ CSS应该被内联到 `index.html` 中
- ✅ JS文件应该被分包（vue.js, vendor.js, common.js等）
- ✅ 应该有 `.gz` 和 `.br` 压缩文件
- ✅ 应该有 `source-map` 文件

### 3. 验证CSS内联

```bash
cat dist/index.html | grep -A 10 "<style>"
```

应该看到内联的CSS代码。

### 4. 验证代码分包

```bash
ls -lh dist/js/
```

应该看到多个JS文件：
- `runtime.js`
- `vue.js` (Vue核心库)
- `vendor.js` (其他第三方库)
- `main.js` (主应用代码)
- `common.js` (公共代码)

## 三、Quicklink和Guess.js测试

### 1. 测试预加载

1. 打开Chrome DevTools → Network
2. 访问首页
3. 将鼠标悬停在导航链接上
4. 应该看到预加载请求（`prefetch`）

### 2. 测试Guess.js

1. 访问不同路由多次
2. 打开控制台
3. 应该看到 `Guess.js suggestions` 日志
4. 频繁访问的路由概率会增加

### 3. 测试外部链接（TensorFlow.org）

1. 在页面中添加链接到 `https://www.tensorflow.org`
2. Quicklink会自动预加载该链接

## 四、本地缓存测试

### 1. LocalForage测试

1. 访问 `/cache-demo` 路由
2. 点击"设置缓存"
3. 点击"获取缓存"
4. 应该能看到缓存的数据

### 2. Basket.js风格API测试

在控制台执行：

```javascript
import { basket } from './utils/cache-manager';
await basket.store('test', { data: 'test' });
const result = await basket.retrieve('test');
console.log(result);
```

### 3. Workbox Service Worker测试

1. 构建生产版本：`npm run build`
2. 使用Nginx或静态服务器提供 `dist` 目录
3. 打开Chrome DevTools → Application → Service Workers
4. 应该看到Service Worker已注册
5. 查看 Cache Storage，应该看到缓存的资源

### 4. 离线测试

1. 在Application → Service Workers中，勾选"Offline"
2. 刷新页面
3. 页面应该仍然可以访问（从缓存加载）

## 五、Source Map调试测试

### 1. 构建生产版本

```bash
npm run build
```

### 2. 启动静态服务器

```bash
# 使用Python
cd dist
python3 -m http.server 8080

# 或使用Node.js
npx serve dist
```

### 3. 调试Problematic路由

1. 打开 `http://localhost:8080/problematic`
2. 打开Chrome DevTools → Sources
3. 找到 `webpack://` → `src` → `views` → `Problematic.vue`
4. 在第45行（`handleClick`函数）设置断点
5. 点击"点击我"按钮
6. 应该能停在断点处，看到原始源代码

### 4. 性能问题定位

1. 打开Performance面板
2. 点击录制
3. 点击"点击我"按钮
4. 停止录制
5. 应该能看到长任务（Long Task）
6. 点击长任务，应该能看到对应的源代码位置

### 5. 内存泄漏检测

1. 打开Memory面板
2. 访问 `/problematic` 路由
3. 点击"点击我"按钮
4. 等待几秒
5. 拍摄堆快照
6. 应该能看到内存不断增长（内存泄漏）

## 六、性能监控SDK测试

### 1. 查看性能指标

在控制台执行：

```javascript
// 获取所有指标
const metrics = window.__performanceMonitor.getMetrics();
console.log(metrics);

// 获取性能报告
const report = window.__performanceMonitor.getReport();
console.log(report);
```

### 2. 测试Web Vitals

1. 访问页面
2. 在控制台查看日志
3. 应该看到：
   - LCP (Largest Contentful Paint)
   - FID (First Input Delay)
   - CLS (Cumulative Layout Shift)

### 3. 测试错误监控

在控制台执行：

```javascript
// 触发一个错误
throw new Error('测试错误');

// 应该能在控制台看到错误被捕获和报告
```

### 4. 测试长任务监控

1. 访问 `/problematic` 路由
2. 点击"点击我"按钮
3. 在控制台应该能看到长任务报告

## 七、综合测试清单

- [ ] Nginx HTTP/2工作正常
- [ ] Nginx HTTP/3配置（需要支持QUIC的Nginx版本）
- [ ] 强缓存生效（静态资源）
- [ ] ETag协商缓存生效（HTML）
- [ ] GZIP压缩生效
- [ ] Brotli压缩生效
- [ ] CSS内联到HTML
- [ ] 代码分包正确
- [ ] Source Maps可用
- [ ] Quicklink预加载工作
- [ ] Guess.js智能预加载工作
- [ ] LocalForage缓存工作
- [ ] Service Worker注册成功
- [ ] 离线访问工作
- [ ] 性能监控SDK收集数据
- [ ] Web Vitals指标正常
- [ ] 错误监控工作
- [ ] 长任务检测工作

## 八、性能基准测试

使用Lighthouse进行性能测试：

```bash
# 安装Lighthouse CLI
npm install -g lighthouse

# 运行测试
lighthouse https://localhost --view
```

目标分数：
- Performance: > 90
- Accessibility: > 90
- Best Practices: > 90
- SEO: > 90

