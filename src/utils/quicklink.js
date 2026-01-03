// Quicklink预加载配置
import { listen } from 'quicklink';
import { initGuess, getPrefetchSuggestions, prefetchRoute } from './guess';

export function initQuicklink() {
  if (typeof window !== 'undefined') {
    // 初始化Guess.js
    initGuess();
    
    // 配置Quicklink
    listen({
      // 预加载所有链接
      ignores: [
        /\/api\//,
        uri => uri.includes('.pdf'),
        uri => uri.includes('mailto:'),
        uri => uri.includes('tel:'),
        uri => uri.includes('javascript:'),
      ],
      // 使用Guess.js进行智能预加载
      limit: 2,
      threshold: 0.5,
      // 支持外部链接（如TensorFlow.org）
      origins: true,
    });
    
    // 基于Guess.js的建议进行预加载
    const currentPath = window.location.pathname;
    const suggestions = getPrefetchSuggestions(currentPath);
    suggestions.slice(0, 2).forEach(suggestion => {
      prefetchRoute(suggestion.path);
    });
    
    console.log('Quicklink initialized for prefetching');
    console.log('Guess.js suggestions:', suggestions);
  }
}
