<template>
  <div class="problematic">
    <h1>问题路由页面</h1>
    <p>这个页面故意包含一些性能问题，用于sourcemap调试</p>
    
    <button @click="handleClick" class="problem-button">点击我（有性能问题）</button>
    
    <div v-if="showList" class="heavy-list">
      <div v-for="item in heavyData" :key="item.id" class="list-item">
        {{ item.content }}
      </div>
    </div>
    
    <!-- 故意创建内存泄漏 -->
    <div v-if="leakData.length > 0">
      <p>内存泄漏测试数据: {{ leakData.length }} 条</p>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue';

export default {
  name: 'Problematic',
  setup() {
    const showList = ref(false);
    const heavyData = ref([]);
    const leakData = ref([]);
    let intervalId = null;

    // 故意创建性能问题：大量DOM操作
    const handleClick = () => {
      showList.value = true;
      // 创建大量数据，导致渲染性能问题
      heavyData.value = Array.from({ length: 10000 }, (_, i) => ({
        id: i,
        content: `列表项 ${i} - 这是一个很长的内容用来测试性能问题 ${'x'.repeat(50)}`,
      }));
      
      // 强制同步渲染，阻塞主线程
      const start = Date.now();
      while (Date.now() - start < 100) {
        // 故意阻塞
      }
    };

    // 故意创建内存泄漏
    onMounted(() => {
      intervalId = setInterval(() => {
        // 不断添加数据但不清理
        leakData.value.push({
          id: Date.now(),
          data: new Array(1000).fill('leak'),
        });
      }, 1000);
    });

    // 故意不清理定时器（内存泄漏）
    // onUnmounted(() => {
    //   if (intervalId) {
    //     clearInterval(intervalId);
    //   }
    // });

    return {
      showList,
      heavyData,
      leakData,
      handleClick,
    };
  },
};
</script>

<style scoped>
.problematic {
  padding: 2rem;
}

.problem-button {
  padding: 1rem 2rem;
  font-size: 1.2rem;
  background: #ff6b6b;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  margin: 2rem 0;
  transition: background 0.3s;
}

.problem-button:hover {
  background: #ff5252;
}

.heavy-list {
  max-height: 400px;
  overflow-y: auto;
  margin-top: 2rem;
  border: 1px solid #ddd;
  border-radius: 5px;
  padding: 1rem;
}

.list-item {
  padding: 0.5rem;
  border-bottom: 1px solid #eee;
}

.list-item:last-child {
  border-bottom: none;
}
</style>

