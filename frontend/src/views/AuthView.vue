<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import axios from 'axios'
import { registerUser } from '../api/auth'
import { signIn } from '../stores/auth'

const router = useRouter()
const route = useRoute()
const isRegister = computed(() => route.path === '/register')
const username = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
async function submit() {
  loading.value = true
  error.value = ''
  try {
    if (isRegister.value) {
      await registerUser(username.value, password.value)
      password.value = ''
      await router.push({ path: '/login', query: { registered: '1' } })
    } else {
      await signIn(username.value, password.value)
      await router.push('/products')
    }
  } catch (e) {
    const status = axios.isAxiosError(e) ? e.response?.status : null
    error.value = status === 409 ? 'Логин уже занят'
      : status === 401 ? 'Неверный логин или пароль'
      : 'Не удалось выполнить запрос. Проверьте данные.'
  } finally { loading.value = false }
}
</script>
<template>
  <section class="card">
    <h2>{{ isRegister ? 'Регистрация' : 'Вход' }}</h2>
    <p v-if="route.query.registered" class="success">Аккаунт создан. Теперь войдите.</p>
    <form @submit.prevent="submit">
      <label for="username">Логин</label>
      <input id="username" v-model="username" autocomplete="username" minlength="3" maxlength="50" required />
      <label for="password">Пароль</label>
      <input id="password" v-model="password" type="password"
        :autocomplete="isRegister ? 'new-password' : 'current-password'"
        :minlength="isRegister ? 8 : 1" required />
      <p v-if="error" class="error">{{ error }}</p>
      <button type="submit" :disabled="loading">{{ loading ? 'Загрузка...' : isRegister ? 'Зарегистрироваться' : 'Войти' }}</button>
    </form>
    <RouterLink class="auth-link" :to="isRegister ? '/login' : '/register'">
      {{ isRegister ? 'Уже есть аккаунт? Войти' : 'Нет аккаунта? Зарегистрироваться' }}
    </RouterLink>
  </section>
</template>
