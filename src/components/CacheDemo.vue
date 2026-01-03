<template>
  <div class="cache-demo">
    <h2>缓存管理演示</h2>
    
    <div class="cache-controls">
      <button @click="setCache" class="btn">设置缓存</button>
      <button @click="getCache" class="btn">获取缓存</button>
      <button @click="clearCache" class="btn">清空缓存</button>
      <button @click="listCache" class="btn">列出所有缓存</button>
    </div>
    
    <div v-if="cacheResult" class="cache-result">
      <h3>缓存结果：</h3>
      <pre>{{ JSON.stringify(cacheResult, null, 2) }}</pre>
    </div>
    
    <div class="cache-info">
      <h3>缓存信息：</h3>
      <p>LocalForage: {{ localforageStatus }}</p>
      <p>Service Worker: {{ swStatus }}</p>
      <p>缓存键数量: {{ cacheKeys.length }}</p>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { cacheManager, basket } from '../utils/cache-manager';

export default {
  name: 'CacheDemo',
  setup() {
    const cacheResult = ref(null);
    const localforageStatus = ref('检查中...');
    const swStatus = ref('检查中...');
    const cacheKeys = ref([]);

    const setCache = async () => {
      const testData = {
        timestamp: Date.now(),
        data: '这是测试缓存数据',
        items: Array.from({ length: 100 }, (_, i) => ({
          id: i,
          name: `项目 ${i}`,
        })),
      };
      
      await cacheManager.set('test_data', testData, 3600000);
      await basket.store('basket_test', { message: 'Basket.js风格缓存' }, { ttl: 1800000 });
      
      cacheResult.value = { action: '设置缓存', success: true, data: testData };
    };

    const getCache = async () => {
      const data = await cacheManager.get('test_data');
      const basketData = await basket.retrieve('basket_test');
      
      cacheResult.value = {
        action: '获取缓存',
        cacheManager: data,
        basket: basketData,
      };
    };

    const clearCache = async () => {
      await cacheManager.clear();
      cacheResult.value = { action: '清空缓存', success: true };
      await listCache();
    };

    const listCache = async () => {
      const keys = await cacheManager.keys();
      cacheKeys.value = keys;
      cacheResult.value = { action: '列出缓存', keys };
    };

    onMounted(async () => {
      // 检查LocalForage
      try {
        await cacheManager.set('test', 'test');
        await cacheManager.remove('test');
        localforageStatus.value = '可用';
      } catch (e) {
        localforageStatus.value = '不可用: ' + e.message;
      }

      // 检查Service Worker
      if ('serviceWorker' in navigator) {
        const registration = await navigator.serviceWorker.getRegistration();
        swStatus.value = registration ? '已注册' : '未注册';
      } else {
        swStatus.value = '不支持';
      }

      await listCache();
    });

    return {
      cacheResult,
      localforageStatus,
      swStatus,
      cacheKeys,
      setCache,
      getCache,
      clearCache,
      listCache,
    };
  },
};
</script>

<style scoped>
.cache-demo {
  padding: 2rem;
  max-width: 800px;
}

.cache-controls {
  display: flex;
  gap: 1rem;
  margin: 2rem 0;
  flex-wrap: wrap;
}

.btn {
  padding: 0.75rem 1.5rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  transition: background 0.3s;
}

.btn:hover {
  background: #5568d3;
}

.cache-result {
  background: #f5f5f5;
  padding: 1rem;
  border-radius: 5px;
  margin: 1rem 0;
  overflow-x: auto;
}

.cache-result pre {
  margin: 0;
  font-size: 0.9rem;
}

.cache-info {
  margin-top: 2rem;
  padding: 1rem;
  background: #e8f4f8;
  border-radius: 5px;
}

.cache-info p {
  margin: 0.5rem 0;
}
</style>

