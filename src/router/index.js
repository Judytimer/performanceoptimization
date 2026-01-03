import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import About from '../views/About.vue';
import Products from '../views/Products.vue';
import Problematic from '../views/Problematic.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/about',
    name: 'About',
    component: About,
  },
  {
    path: '/products',
    name: 'Products',
    component: Products,
  },
  {
    path: '/problematic',
    name: 'Problematic',
    component: Problematic,
    // 故意创建一个有问题的路由，用于sourcemap调试
  },
  {
    path: '/cache-demo',
    name: 'CacheDemo',
    component: () => import('../components/CacheDemo.vue'),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

