<template>
  <div class="products">
    <h1>产品列表</h1>
    <div class="product-grid">
      <div v-for="product in products" :key="product.id" class="product-card">
        <img :src="product.image" :alt="product.name" loading="lazy" />
        <h3>{{ product.name }}</h3>
        <p>{{ product.description }}</p>
        <span class="price">¥{{ product.price }}</span>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue';

export default {
  name: 'Products',
  setup() {
    const products = ref([
      {
        id: 1,
        name: '产品A',
        description: '这是一个很棒的产品',
        price: 99.99,
        image: 'https://via.placeholder.com/300x200?text=Product+A',
      },
      {
        id: 2,
        name: '产品B',
        description: '另一个优秀的产品',
        price: 149.99,
        image: 'https://via.placeholder.com/300x200?text=Product+B',
      },
      {
        id: 3,
        name: '产品C',
        description: '第三个产品',
        price: 199.99,
        image: 'https://via.placeholder.com/300x200?text=Product+C',
      },
    ]);

    return {
      products,
    };
  },
};
</script>

<style scoped>
.products {
  animation: fadeIn 0.5s;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.product-card {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  transition: transform 0.3s;
}

.product-card:hover {
  transform: scale(1.05);
}

.product-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.product-card h3 {
  padding: 1rem;
  color: #333;
}

.product-card p {
  padding: 0 1rem;
  color: #666;
}

.price {
  display: block;
  padding: 1rem;
  font-size: 1.5rem;
  font-weight: bold;
  color: #667eea;
}
</style>

