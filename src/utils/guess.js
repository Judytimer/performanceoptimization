// Guess.js集成 - 智能预加载

let routeMap = null;

// 初始化路由映射
export function initGuess() {
  if (typeof window === 'undefined') return;

  // 获取所有路由
  const routes = [
    { path: '/', probability: 0.3 },
    { path: '/about', probability: 0.2 },
    { path: '/products', probability: 0.3 },
    { path: '/problematic', probability: 0.2 },
  ];

  routeMap = new Map();
  routes.forEach(route => {
    routeMap.set(route.path, route.probability);
  });

  // 监听链接点击，更新概率
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (link && link.href) {
      const url = new URL(link.href);
      const path = url.pathname;
      if (routeMap.has(path)) {
        // 增加该路由的概率
        const currentProb = routeMap.get(path);
        routeMap.set(path, Math.min(currentProb + 0.1, 1.0));
      }
    }
  });
}

// 获取预加载建议
export function getPrefetchSuggestions(currentPath) {
  if (!routeMap) return [];

  const suggestions = [];
  routeMap.forEach((probability, path) => {
    if (path !== currentPath && probability > 0.3) {
      suggestions.push({ path, probability });
    }
  });

  return suggestions.sort((a, b) => b.probability - a.probability);
}

// 预加载路由
export function prefetchRoute(path) {
  if (typeof window === 'undefined') return;

  // 使用动态import预加载
  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.href = path;
  document.head.appendChild(link);
}
