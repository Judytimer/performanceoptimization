// 性能监控SDK
class PerformanceMonitor {
  constructor() {
    this.metrics = {
      navigation: {},
      resource: [],
      paint: {},
      longTask: [],
      errors: [],
    };
    this.init();
  }

  init() {
    if (typeof window === 'undefined') return;

    // 监听页面加载性能
    this.observeNavigationTiming();
    
    // 监听资源加载性能
    this.observeResourceTiming();
    
    // 监听绘制性能
    this.observePaintTiming();
    
    // 监听长任务
    this.observeLongTasks();
    
    // 监听错误
    this.observeErrors();
    
    // 监听Web Vitals
    this.observeWebVitals();
  }

  // 导航性能指标
  observeNavigationTiming() {
    if (!window.performance || !window.performance.timing) return;

    window.addEventListener('load', () => {
      const timing = window.performance.timing;
      const navigation = window.performance.getEntriesByType('navigation')[0];

      this.metrics.navigation = {
        // DNS查询时间
        dns: timing.domainLookupEnd - timing.domainLookupStart,
        // TCP连接时间
        tcp: timing.connectEnd - timing.connectStart,
        // 请求时间
        request: timing.responseStart - timing.requestStart,
        // 响应时间
        response: timing.responseEnd - timing.responseStart,
        // DOM解析时间
        domParse: timing.domInteractive - timing.responseEnd,
        // DOMContentLoaded时间
        domContentLoaded: timing.domContentLoadedEventEnd - timing.navigationStart,
        // 页面完全加载时间
        loadComplete: timing.loadEventEnd - timing.navigationStart,
        // 首字节时间 (TTFB)
        ttfb: navigation ? navigation.responseStart - navigation.requestStart : 0,
      };

      this.report('navigation', this.metrics.navigation);
    });
  }

  // 资源加载性能
  observeResourceTiming() {
    if (!window.performance || !window.performance.getEntriesByType) return;

    window.addEventListener('load', () => {
      const resources = window.performance.getEntriesByType('resource');
      
      this.metrics.resource = resources.map(resource => ({
        name: resource.name,
        type: resource.initiatorType,
        duration: resource.duration,
        size: resource.transferSize || 0,
        startTime: resource.startTime,
      }));

      // 找出加载最慢的资源
      const slowResources = this.metrics.resource
        .filter(r => r.duration > 1000)
        .sort((a, b) => b.duration - a.duration)
        .slice(0, 5);

      if (slowResources.length > 0) {
        this.report('slow-resources', slowResources);
      }
    });
  }

  // 绘制性能指标
  observePaintTiming() {
    if (!window.performance || !window.performance.getEntriesByType) return;

    window.addEventListener('load', () => {
      const paintEntries = window.performance.getEntriesByType('paint');
      
      paintEntries.forEach(entry => {
        this.metrics.paint[entry.name] = entry.startTime;
      });

      // 报告关键指标
      if (this.metrics.paint['first-paint']) {
        this.report('paint', {
          firstPaint: this.metrics.paint['first-paint'],
          firstContentfulPaint: this.metrics.paint['first-contentful-paint'] || 0,
        });
      }
    });
  }

  // 监听长任务（主线程阻塞）
  observeLongTasks() {
    if ('PerformanceObserver' in window) {
      try {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach(entry => {
            if (entry.duration > 50) {
              this.metrics.longTask.push({
                duration: entry.duration,
                startTime: entry.startTime,
                name: entry.name,
              });
              
              this.report('long-task', {
                duration: entry.duration,
                startTime: entry.startTime,
              });
            }
          });
        });

        observer.observe({ entryTypes: ['longtask', 'measure'] });
      } catch (e) {
        console.warn('Long task observation not supported:', e);
      }
    }
  }

  // 监听错误
  observeErrors() {
    window.addEventListener('error', (event) => {
      const errorInfo = {
        message: event.message,
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno,
        stack: event.error ? event.error.stack : '',
        timestamp: Date.now(),
      };

      this.metrics.errors.push(errorInfo);
      this.report('error', errorInfo);
    });

    window.addEventListener('unhandledrejection', (event) => {
      const errorInfo = {
        message: event.reason?.message || 'Unhandled Promise Rejection',
        stack: event.reason?.stack || '',
        timestamp: Date.now(),
      };

      this.metrics.errors.push(errorInfo);
      this.report('error', errorInfo);
    });
  }

  // Web Vitals指标
  observeWebVitals() {
    // LCP (Largest Contentful Paint)
    if ('PerformanceObserver' in window) {
      try {
        const lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          
          this.report('lcp', {
            value: lastEntry.renderTime || lastEntry.loadTime,
            element: lastEntry.element?.tagName,
          });
        });

        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
      } catch (e) {
        console.warn('LCP observation not supported:', e);
      }

      // FID (First Input Delay)
      try {
        const fidObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach(entry => {
            this.report('fid', {
              value: entry.processingStart - entry.startTime,
            });
          });
        });

        fidObserver.observe({ entryTypes: ['first-input'] });
      } catch (e) {
        console.warn('FID observation not supported:', e);
      }

      // CLS (Cumulative Layout Shift)
      try {
        let clsValue = 0;
        const clsObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach(entry => {
            if (!entry.hadRecentInput) {
              clsValue += entry.value;
            }
          });
          
          this.report('cls', { value: clsValue });
        });

        clsObserver.observe({ entryTypes: ['layout-shift'] });
      } catch (e) {
        console.warn('CLS observation not supported:', e);
      }
    }
  }

  // 报告性能数据
  report(type, data) {
    // 这里可以发送到后端API
    console.log(`[Performance Monitor] ${type}:`, data);
    
    // 示例：发送到分析服务
    // fetch('/api/performance', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ type, data, timestamp: Date.now() }),
    // });
  }

  // 获取所有指标
  getMetrics() {
    return this.metrics;
  }

  // 获取性能报告
  getReport() {
    return {
      navigation: this.metrics.navigation,
      paint: this.metrics.paint,
      longTasks: this.metrics.longTask.length,
      errors: this.metrics.errors.length,
      timestamp: Date.now(),
    };
  }
}

// 导出单例
let performanceMonitorInstance = null;

export function initPerformanceMonitor() {
  if (typeof window !== 'undefined' && !performanceMonitorInstance) {
    performanceMonitorInstance = new PerformanceMonitor();
    
    // 将实例挂载到window，方便调试
    window.__performanceMonitor = performanceMonitorInstance;
  }
  return performanceMonitorInstance;
}

export default PerformanceMonitor;

