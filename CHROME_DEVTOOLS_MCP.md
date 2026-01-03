# Chrome DevTools MCP 配置指南

## 什么是MCP？

MCP (Model Context Protocol) 是Chrome DevTools的一个功能，允许AI助手更好地理解和使用浏览器开发工具。

## 配置步骤

### 1. 启用Source Maps

项目已配置source maps：
- 开发环境：`eval-source-map`（快速构建）
- 生产环境：`source-map`（完整映射）

### 2. 在Chrome DevTools中调试

1. **打开Chrome DevTools**
   - 按 `F12` 或 `Ctrl+Shift+I` (Windows/Linux)
   - 或 `Cmd+Option+I` (Mac)

2. **配置Source Maps**
   - 进入 Settings (⚙️) → Sources
   - 确保以下选项已启用：
     - ✅ Enable JavaScript source maps
     - ✅ Enable CSS source maps

3. **调试问题路由**
   - 访问 `/problematic` 路由
   - 打开 Sources 标签
   - 找到 `webpack://` → `src` → `views` → `Problematic.vue`
   - 设置断点进行调试

### 3. 性能分析

1. **Performance标签**
   - 录制页面加载
   - 查看长任务（Long Tasks）
   - 分析主线程阻塞

2. **Memory标签**
   - 检查内存泄漏
   - 对比快照
   - 查看内存增长

3. **Network标签**
   - 查看资源加载
   - 检查缓存命中
   - 分析请求时间

### 4. 使用MCP功能

如果安装了Cursor浏览器扩展，MCP会自动启用：

1. **自动问题定位**
   - MCP可以自动识别性能问题
   - 定位到具体的组件和代码行

2. **智能建议**
   - 基于性能数据提供优化建议
   - 自动生成修复代码

### 5. 调试示例：Problematic路由

`Problematic.vue` 故意包含以下问题：

1. **性能问题**
   - 大量DOM操作（10000个列表项）
   - 同步阻塞主线程

2. **内存泄漏**
   - 定时器未清理
   - 数据不断累积

**调试步骤：**

```javascript
// 1. 在Problematic.vue中设置断点
// 2. 点击"点击我"按钮
// 3. 观察Performance面板中的长任务
// 4. 检查Memory面板的内存增长
// 5. 使用Source Maps定位到具体代码
```

### 6. 修复建议

通过sourcemap找到问题后，可以：

1. **优化渲染**
   - 使用虚拟滚动
   - 分批渲染
   - 使用`requestAnimationFrame`

2. **修复内存泄漏**
   - 清理定时器
   - 移除事件监听器
   - 清理引用

## 验证Source Maps

1. 构建生产版本：`npm run build`
2. 打开 `dist/index.html`
3. 打开DevTools → Sources
4. 应该能看到 `webpack://` 下的源文件
5. 可以设置断点和调试

## 注意事项

- Source maps会增加构建时间
- 生产环境建议上传source maps到错误监控服务
- 不要在生产环境暴露source maps给最终用户（安全考虑）

