<template>
  <div class="about">
    <h1>关于项目</h1>
    <p>这个项目展示了各种前端性能优化技术</p>
    
    <section class="section">
      <h2>技术栈</h2>
      <ul>
        <li>Vue 3</li>
        <li>Vue Router</li>
        <li>Webpack 5</li>
        <li>Nginx</li>
        <li>Workbox (Service Worker)</li>
        <li>Quicklink (预加载)</li>
        <li>LocalForage (本地存储)</li>
      </ul>
    </section>
  </div>
</template>

<script>
export default {
  name: 'About',
};
</script>

<style scoped>
.about {
  max-width: 800px;
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.section {
  margin-top: 2rem;
  padding: 1.5rem;
  background: #f5f5f5;
  border-radius: 8px;
}

.section h2 {
  margin-bottom: 1rem;
  color: #667eea;
}

.section ul {
  list-style-position: inside;
  line-height: 2;
}
</style>

