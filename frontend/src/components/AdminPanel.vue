<script setup lang="ts">
import { ref } from 'vue'
import axios from 'axios'

const props = defineProps<{ token: string }>()
const emit = defineEmits(['created'])
const name = ref('')
const price = ref('')
const stock = ref(0)
const busy = ref(false)
const error = ref('')
const message = ref('')

async function addProduct() {
  busy.value = true
  error.value = ''
  message.value = ''
  try {
    await axios.post('/api/products', {
      name: name.value.trim(), price: price.value, stock: Number(stock.value)
    }, {
      headers: { Authorization: `Bearer ${props.token}` }
    })
    message.value = 'Товар добавлен'
    name.value = ''
    price.value = ''
    stock.value = 0
    emit('created')
  } catch (e) {
    error.value = axios.isAxiosError(e) && e.response?.status === 403
      ? 'Нет прав администратора'
      : 'Не удалось добавить товар. Проверьте поля.'
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <section class="card admin">
    <h2>Панель администратора</h2>
    <p>Добавление спортивного товара</p>
    <form @submit.prevent="addProduct">
      <label>Название <input v-model="name" required maxlength="150" /></label>
      <label>Цена (₽) <input v-model="price" type="number" min="0.01" step="0.01" required /></label>
      <label>Остаток (шт.) <input v-model.number="stock" type="number" min="0" step="1" required /></label>
      <p v-if="error" class="error">{{ error }}</p>
      <p v-if="message" class="success">{{ message }}</p>
      <button type="submit" :disabled="busy">{{ busy ? 'Сохраняем...' : 'Добавить товар' }}</button>
    </form>
  </section>
</template>

<style scoped>
.admin { width: min(100%, 760px); }
.error { color: #c62828; }
.success { color: #16813a; }
</style>
