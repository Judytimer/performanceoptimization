// 本地缓存管理 - 使用localForage和basket.js
import localforage from 'localforage';

// 配置localForage
localforage.config({
  name: 'PerformanceApp',
  storeName: 'keyvaluepairs',
  description: '性能优化应用缓存',
});

// 缓存管理器
class CacheManager {
  constructor() {
    this.cachePrefix = 'perf_cache_';
  }

  // 设置缓存
  async set(key, value, ttl = 3600000) {
    try {
      const item = {
        value,
        timestamp: Date.now(),
        ttl,
      };
      await localforage.setItem(`${this.cachePrefix}${key}`, item);
      return true;
    } catch (error) {
      console.error('Cache set error:', error);
      return false;
    }
  }

  // 获取缓存
  async get(key) {
    try {
      const item = await localforage.getItem(`${this.cachePrefix}${key}`);
      if (!item) return null;

      // 检查是否过期
      if (Date.now() - item.timestamp > item.ttl) {
        await this.remove(key);
        return null;
      }

      return item.value;
    } catch (error) {
      console.error('Cache get error:', error);
      return null;
    }
  }

  // 删除缓存
  async remove(key) {
    try {
      await localforage.removeItem(`${this.cachePrefix}${key}`);
      return true;
    } catch (error) {
      console.error('Cache remove error:', error);
      return false;
    }
  }

  // 清空所有缓存
  async clear() {
    try {
      await localforage.clear();
      return true;
    } catch (error) {
      console.error('Cache clear error:', error);
      return false;
    }
  }

  // 获取所有缓存键
  async keys() {
    try {
      const allKeys = await localforage.keys();
      return allKeys.filter(key => key.startsWith(this.cachePrefix));
    } catch (error) {
      console.error('Cache keys error:', error);
      return [];
    }
  }
}

// 使用basket.js风格的API包装
class BasketCache {
  constructor() {
    this.cacheManager = new CacheManager();
  }

  // 存储资源
  async store(key, value, options = {}) {
    const ttl = options.ttl || 3600000; // 默认1小时
    return await this.cacheManager.set(key, value, ttl);
  }

  // 获取资源
  async retrieve(key) {
    return await this.cacheManager.get(key);
  }

  // 删除资源
  async remove(key) {
    return await this.cacheManager.remove(key);
  }

  // 清空所有
  async clear() {
    return await this.cacheManager.clear();
  }
}

// 导出单例
export const cacheManager = new CacheManager();
export const basket = new BasketCache();

// 使用示例
export async function cacheExample() {
  // 缓存API数据
  const apiData = { users: [{ id: 1, name: 'John' }] };
  await cacheManager.set('api_users', apiData, 600000); // 10分钟

  // 获取缓存
  const cachedData = await cacheManager.get('api_users');
  console.log('Cached data:', cachedData);

  // 使用basket风格
  await basket.store('products', [{ id: 1, name: 'Product 1' }], { ttl: 1800000 });
  const products = await basket.retrieve('products');
  console.log('Products:', products);
}

