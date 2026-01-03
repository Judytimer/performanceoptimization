#!/usr/bin/env node
/**
 * 简单的 HTTP 服务器用于测试 Service Worker
 * Service Worker 在 localhost 的 HTTP 上也可以工作
 */

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const distPath = path.join(__dirname, '../dist');
const port = 8080;

// 检查 dist 目录是否存在
if (!fs.existsSync(distPath)) {
  console.error('❌ dist 目录不存在，请先运行: npm run build');
  process.exit(1);
}

// 简单的 HTTP 服务器
const server = http.createServer((req, res) => {
  let filePath = path.join(distPath, req.url === '/' ? 'index.html' : req.url);
  
  // 处理目录请求
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }
  
  // 检查文件是否存在
  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Not Found');
    return;
  }
  
  // 设置 MIME 类型
  const ext = path.extname(filePath);
  const mimeTypes = {
    '.html': 'text/html',
    '.js': 'application/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
  };
  
  const contentType = mimeTypes[ext] || 'application/octet-stream';
  
  // 读取并返回文件
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500);
      res.end(`Server Error: ${err.code}`);
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(port, () => {
  console.log('✅ HTTP 服务器已启动');
  console.log(`📱 访问: http://localhost:${port}`);
  console.log(`📱 检查工具: http://localhost:${port}/check-sw.html`);
  console.log('\n💡 Service Worker 在 localhost 的 HTTP 上也可以工作');
  console.log('💡 按 Ctrl+C 停止服务器\n');
  
  // 尝试自动打开浏览器（可选）
  const platform = process.platform;
  const url = `http://localhost:${port}`;
  
  let command;
  if (platform === 'darwin') {
    command = `open ${url}`;
  } else if (platform === 'win32') {
    command = `start ${url}`;
  } else {
    command = `xdg-open ${url}`;
  }
  
  // 不自动打开，让用户手动打开
  // exec(command, (error) => {
  //   if (error) {
  //     console.log('请手动在浏览器中打开上述 URL');
  //   }
  // });
});

