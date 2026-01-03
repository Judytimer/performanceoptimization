#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
NGINX_AVAILABLE="/etc/nginx/sites-available"
NGINX_ENABLED="/etc/nginx/sites-enabled"
CONF_NAME="performance"

echo "Setting up Nginx config for ${PROJECT_ROOT}"

if ! command -v nginx >/dev/null 2>&1; then
  echo "Nginx not found. Install it first (Ubuntu):"
  echo "  sudo apt update && sudo apt install -y nginx"
  exit 1
fi

sudo mkdir -p "${NGINX_AVAILABLE}" "${NGINX_ENABLED}"

sudo cp "${PROJECT_ROOT}/nginx.conf" "${NGINX_AVAILABLE}/${CONF_NAME}"

if [ -L "${NGINX_ENABLED}/${CONF_NAME}" ] || [ -e "${NGINX_ENABLED}/${CONF_NAME}" ]; then
  sudo rm -f "${NGINX_ENABLED}/${CONF_NAME}"
fi

sudo ln -s "${NGINX_AVAILABLE}/${CONF_NAME}" "${NGINX_ENABLED}/${CONF_NAME}"

echo "Testing Nginx config..."
sudo nginx -t

echo "Reloading Nginx..."
if command -v systemctl >/dev/null 2>&1 && [ -d /run/systemd/system ]; then
  sudo systemctl reload nginx
else
  sudo nginx -s reload
fi

echo "Done. Visit https://localhost"
