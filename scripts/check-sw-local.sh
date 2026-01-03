#!/bin/bash
# 本地 Service Worker 检查脚本
# 使用 HTTP 服务器（localhost 的 HTTP 也支持 Service Worker）

echo "🔍 Service Worker 本地检查工具"
echo "================================"
echo ""

# 检查 dist 目录
if [ ! -d "dist" ]; then
    echo "❌ dist 目录不存在，请先运行: npm run build"
    exit 1
fi

# 检查是否已安装 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js 未安装"
    exit 1
fi

echo "✅ 准备就绪"
echo ""
echo "启动 HTTP 服务器..."
echo ""

# 启动服务器
node scripts/start-http-server.js

