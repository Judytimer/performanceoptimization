// Workbox Service Worker配置
import { Workbox } from 'workbox-window';

let wb;

export function initWorkbox() {
  if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
    // Service Worker文件路径（由Workbox生成）
    const swPath = '/service-worker.js';
    wb = new Workbox(swPath);

    wb.addEventListener('installed', (event) => {
      if (event.isUpdate) {
        console.log('Service Worker updated');
        // 可选：提示用户刷新页面
        if (confirm('新版本可用，是否刷新页面？')) {
          window.location.reload();
        }
      } else {
        console.log('Service Worker installed');
      }
    });

    wb.addEventListener('activated', (event) => {
      if (!event.isUpdate) {
        console.log('Service Worker activated');
      }
    });

    wb.addEventListener('controlling', () => {
      console.log('Service Worker is now controlling the page');
      window.location.reload();
    });

    wb.addEventListener('waiting', () => {
      console.log('Service Worker waiting');
    });

    // 注册Service Worker
    wb.register().then((registration) => {
      console.log('Service Worker registered:', registration);
    }).catch((error) => {
      console.error('Service Worker registration failed:', error);
    });
  } else {
    console.log('Service Worker not supported or not in production mode');
  }
}
