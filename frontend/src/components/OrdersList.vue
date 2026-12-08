<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getOrders, type Order } from '../api/orders'
const orders = ref<Order[]>([])
const loading = ref(false)
const error = ref('')
function rub(value: string) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB' }).format(Number(value))
}
async function loadOrders() {
  loading.value = true
  error.value = ''
  try { orders.value = await getOrders() }
  catch { error.value = 'Не удалось получить заказы' }
  finally { loading.value = false }
}
onMounted(loadOrders)
</script>
<template>
  <section class="card orders">
    <div class="head">
      <h2>Мои заказы</h2>
      <button type="button" @click="loadOrders" :disabled="loading">Обновить</button>
    </div>
    <p v-if="loading">Загружаем заказы...</p>
    <p v-else-if="error" class="error">{{ error }}</p>
    <p v-else-if="orders.length === 0">У вас пока нет заказов.</p>
    <template v-else>
    <article v-for="order in orders" :key="order.id" class="order">
      <h3>Заказ №{{ order.id }}</h3>
      <p>Статус: {{ order.status }} · {{ new Date(order.created_at).toLocaleString('ru-RU') }}</p>
      <ul>
        <li v-for="item in order.items" :key="item.id">
          {{ item.product_name }} × {{ item.quantity }} — {{ rub(item.unit_price) }} / шт.
        </li>
      </ul>
      <strong>Итого: {{ rub(order.total_amount) }}</strong>
    </article>
    </template>
  </section>
</template>
<style scoped>
.orders { width: min(100%, 760px); }
.head { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.head h2 { margin: 0; }
.head button { width: auto; margin: 0; }
.order { border-top: 1px solid #dce3ea; padding-top: 14px; margin-top: 14px; }
</style>
