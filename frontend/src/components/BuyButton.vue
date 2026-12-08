<script setup lang="ts">
import { ref } from 'vue'
import axios from 'axios'
import { createOrder } from '../api/orders'
const props = defineProps<{ productId: number; stock: number }>()
const emit = defineEmits<{ (e: 'bought'): void }>()
const quantity = ref(1)
const busy = ref(false)
const message = ref('')
const error = ref('')
async function buy() {
  error.value = ''
  message.value = ''
  const count = Number(quantity.value)
  if (!Number.isInteger(count) || count < 1 || count > props.stock) {
    error.value = 'Введите доступное количество товара'
    return
  }
  busy.value = true
  try {
    await createOrder(props.productId, count)
    message.value = 'Заказ оформлен! Откройте «Мои заказы».'
    quantity.value = 1
    emit('bought')
  } catch (e) {
    const status = axios.isAxiosError(e) ? e.response?.status : null
    error.value = status === 409 ? 'Недостаточно товара на складе. Обновите каталог.'
      : status === 401 ? 'Сессия истекла. Войдите заново.'
      : 'Не удалось оформить заказ.'
  } finally { busy.value = false }
}
</script>
<template>
  <div class="purchase">
    <form v-if="stock > 0" @submit.prevent="buy">
      <label>Количество
        <input v-model.number="quantity" type="number" min="1" :max="stock" step="1" required />
      </label>
      <button type="submit" :disabled="busy">{{ busy ? 'Оформляем...' : 'Купить' }}</button>
    </form>
    <p v-else>Нет в наличии</p>
    <p v-if="message" class="success">{{ message }}</p>
    <p v-if="error" class="error">{{ error }}</p>
  </div>
</template>
<style scoped>
.purchase { margin-top: 12px; }
.purchase input { max-width: 120px; }
.purchase button { margin-top: 10px; }
</style>
