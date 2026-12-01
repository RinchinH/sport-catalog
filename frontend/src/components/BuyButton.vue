<script setup lang="ts">
import { ref } from 'vue'
import axios from 'axios'

const props = defineProps<{
  productId: number
  stock: number
  token: string
}>()
const emit = defineEmits<{ (e: 'bought'): void }>()
const quantity = ref(1)
const busy = ref(false)
const message = ref('')
const error = ref('')

async function buy() {
  error.value = ''
  message.value = ''
  if (!props.token) {
    error.value = 'Сначала войдите в аккаунт'
    return
  }
  const count = Number(quantity.value)
  if (!Number.isInteger(count) || count < 1 || count > props.stock) {
    error.value = 'Введите доступное количество товара'
    return
  }
  busy.value = true
  try {
    await axios.post('/api/orders', {
      product_id: props.productId,
      quantity: count
    }, {
      headers: { Authorization: `Bearer ${props.token}` }
    })
    message.value = 'Заказ оформлен!'
    quantity.value = 1
    emit('bought')
  } catch (e) {
    const status = axios.isAxiosError(e) ? e.response?.status : null
    error.value = status === 409
      ? 'Товара больше нет в нужном количестве. Обновите каталог.'
      : status === 401
        ? 'Сессия истекла. Войдите заново.'
        : 'Не удалось оформить заказ.'
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="purchase">
    <form v-if="stock > 0" @submit.prevent="buy">
      <label>
        Количество
        <input v-model.number="quantity" type="number" min="1" :max="stock" step="1" required />
      </label>
      <button type="submit" :disabled="busy">
        {{ busy ? 'Оформляем...' : 'Купить' }}
      </button>
    </form>
    <p v-else class="muted">Нет в наличии</p>
    <p v-if="message" class="success">{{ message }}</p>
    <p v-if="error" class="error">{{ error }}</p>
  </div>
</template>

<style scoped>
.purchase { margin-top: 12px; }
.purchase label { margin-top: 8px; }
.purchase input { max-width: 120px; }
.purchase button { margin-top: 10px; }
.success { color: #16813a; }
.error { color: #c62828; }
.muted { color: #697685; }
</style>
