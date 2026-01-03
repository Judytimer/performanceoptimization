<template>
  <div class="home">
    <h1>欢迎来到性能优化实践项目</h1>
    <p>这是一个用于学习和实践前端性能优化的项目</p>
    
    <div class="features">
      <div class="feature-card">
        <h3>HTTP/2 & HTTP/3</h3>
        <p>已配置Nginx支持HTTP/2和HTTP/3协议</p>
      </div>
      <div class="feature-card">
        <h3>缓存策略</h3>
        <p>实现了强缓存和协商缓存（ETag）</p>
      </div>
      <div class="feature-card">
        <h3>代码分包</h3>
        <p>使用Webpack进行代码分割和懒加载</p>
      </div>
      <div class="feature-card">
        <h3>资源压缩</h3>
        <p>支持GZIP和Brotli压缩</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home',
};
</script>

<style scoped>
.home {
  animation: fadeIn 0.5s;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
}

.feature-card {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 12px rgba(0,0,0,0.15);
}

.feature-card h3 {
  color: #667eea;
  margin-bottom: 1rem;
}
</style>

