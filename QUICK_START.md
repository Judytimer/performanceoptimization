# 快速开始指南

## 安装和运行

### 1. 安装依赖

```bash
npm install
```

### 2. 开发模式

```bash
npm run dev
```

访问 `http://localhost:8080`

### 3. 生产构建

```bash
npm run build
```

构建产物在 `dist` 目录。

## Nginx配置（可选）

如果需要测试HTTP/2和缓存策略（HTTP/3需要Nginx 1.25+和QUIC模块）：

### 1. 安装Nginx（如未安装）

```bash
sudo apt update && sudo apt install -y nginx
```

### 2. 生成SSL证书

```bash
bash scripts/generate-ssl.sh
```

### 3. 配置Nginx

```bash
sudo mkdir -p /etc/nginx/sites-available /etc/nginx/sites-enabled
sudo cp nginx.conf /etc/nginx/sites-available/performance
sudo ln -s /etc/nginx/sites-available/performance /etc/nginx/sites-enabled/performance
sudo nginx -t
sudo nginx -s reload
```

也可以使用脚本：

```bash
bash scripts/setup-nginx.sh
```

### 4. 访问

访问 `https://localhost`

## 功能演示

### 1. 基础路由
- `/` - 首页
- `/about` - 关于页面
- `/products` - 产品列表
- `/problematic` - 问题路由（用于sourcemap调试）
- `/cache-demo` - 缓存管理演示

### 2. 性能优化功能

#### CSS内联
- 生产构建后，CSS会自动内联到HTML中
- 检查 `dist/index.html` 查看 `<style>` 标签

#### 代码分包
- Vue核心库单独打包
- 第三方库单独打包
- 公共代码单独打包
- 查看 `dist/js/` 目录

#### 压缩
- GZIP压缩：`.gz` 文件
- Brotli压缩：`.br` 文件

#### 预加载
- Quicklink自动预加载链接
- Guess.js智能预加载
- 查看Network面板的prefetch请求

#### 缓存
- LocalForage本地存储
- Service Worker缓存（生产环境）
- 访问 `/cache-demo` 测试

#### 性能监控
- 打开控制台查看性能指标
- 使用 `window.__performanceMonitor.getMetrics()` 获取数据

### 3. Source Map调试

1. 构建生产版本：`npm run build`
2. 启动静态服务器：`cd dist && python3 -m http.server 8080`
3. 打开Chrome DevTools → Sources
4. 找到 `webpack://` 下的源文件
5. 访问 `/problematic` 路由进行调试

## 测试清单

参考 `TESTING_GUIDE.md` 进行完整测试。

## 性能指标

参考 `PERFORMANCE_METRICS.md` 了解性能指标。

## 常见问题

### Service Worker未注册

- 确保使用生产构建
- 确保通过HTTP/HTTPS访问（不能是file://）
- 检查浏览器控制台错误

### Source Map不可用

- 确保使用生产构建（`npm run build`）
- 检查 `webpack.config.js` 中的 `devtool` 配置
- 确保Chrome DevTools中启用了source maps

### CSS未内联

- 确保使用生产构建
- 检查 `dist/index.html` 文件
- 查看构建日志

### Nginx HTTP/3不工作

- HTTP/3需要Nginx 1.25+版本
- 需要编译时启用QUIC支持
- 可以暂时只使用HTTP/2

### Nginx Brotli不工作

- 需要单独编译或安装Brotli模块
- 默认Nginx不支持brotli指令

## 下一步

1. 阅读 `README.md` 了解项目结构
2. 阅读 `TESTING_GUIDE.md` 进行测试
3. 阅读 `PERFORMANCE_METRICS.md` 了解性能指标
4. 阅读 `CHROME_DEVTOOLS_MCP.md` 了解调试方法
