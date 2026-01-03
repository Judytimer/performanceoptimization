#!/bin/bash
# 生成SSL证书脚本

SSL_DIR="/etc/nginx/ssl"
DOMAIN="localhost"

echo "正在生成SSL证书..."

# 创建目录
sudo mkdir -p $SSL_DIR

# 生成私钥
sudo openssl genrsa -out $SSL_DIR/$DOMAIN.key 2048

# 生成证书签名请求
sudo openssl req -new -key $SSL_DIR/$DOMAIN.key -out $SSL_DIR/$DOMAIN.csr \
  -subj "/C=CN/ST=State/L=City/O=Organization/CN=$DOMAIN"

# 生成自签名证书
sudo openssl x509 -req -days 365 -in $SSL_DIR/$DOMAIN.csr \
  -signkey $SSL_DIR/$DOMAIN.key -out $SSL_DIR/$DOMAIN.crt

# 设置权限
sudo chmod 600 $SSL_DIR/$DOMAIN.key
sudo chmod 644 $SSL_DIR/$DOMAIN.crt

echo "SSL证书生成完成！"
echo "证书位置: $SSL_DIR/$DOMAIN.crt"
echo "私钥位置: $SSL_DIR/$DOMAIN.key"

