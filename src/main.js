import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { initQuicklink } from './utils/quicklink';
import { initWorkbox } from './utils/workbox';
import { initPerformanceMonitor } from './utils/performance-monitor';

const app = createApp(App);
app.use(router);

// 初始化性能优化工具
if (process.env.NODE_ENV === 'production') {
  initQuicklink();
  initWorkbox();
}

// 初始化性能监控
initPerformanceMonitor();

app.mount('#app');

