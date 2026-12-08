<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getProducts, type Product } from '../api/products'
import { user } from '../stores/auth'
import BuyButton from '../components/BuyButton.vue'

const products = ref<Product[]>([])
const loading = ref(false)
const error = ref('')
async function loadProducts() {
  loading.value = true
  error.value = ''
  try { products.value = await getProducts() }
  catch { error.value = 'Не удалось загрузить каталог' }
  finally { loading.value = false }
}
function rub(value: string) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB' }).format(Number(value))
}
onMounted(loadProducts)
</script>
<template>
  <section class="card catalog">
    <div class="catalog-header">
      <h2>Каталог спортивных товаров</h2>
      <button class="refresh" type="button" @click="loadProducts" :disabled="loading">Обновить</button>
    </div>
    <p v-if="loading">Загружаем товары...</p>
    <p v-else-if="error" class="error">{{ error }}</p>
    <p v-else-if="products.length === 0">Пока нет товаров.</p>
    <div v-else class="product-grid">
      <article v-for="product in products" :key="product.id" class="product-item">
        <h3>{{ product.name }}</h3>
        <p class="price">{{ rub(product.price) }}</p>
        <p class="stock">В наличии: {{ product.stock }} шт.</p>
        <BuyButton v-if="user" :product-id="product.id" :stock="product.stock" @bought="loadProducts" />
        <RouterLink v-else to="/login">Войти, чтобы купить</RouterLink>
      </article>
    </div>
  </section>
</template>
