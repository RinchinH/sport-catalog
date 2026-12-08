<script setup lang="ts">
import { useRouter } from 'vue-router'
import { user, signOut } from './stores/auth'
const router = useRouter()
function logout() { signOut(); void router.push('/login') }
</script>
<template>
  <header class="topbar">
    <div class="brand">СпортКаталог</div>
    <nav>
      <RouterLink to="/products">Каталог</RouterLink>
      <RouterLink v-if="user" to="/orders">Мои заказы</RouterLink>
      <RouterLink v-if="user?.role === 'admin'" to="/admin">Админпанель</RouterLink>
      <RouterLink v-if="!user" to="/login">Войти</RouterLink>
      <button v-else type="button" @click="logout">Выйти ({{ user.username }})</button>
    </nav>
  </header>
  <main><RouterView /></main>
</template>
<style>

* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f2f5f8;
  color: #172331;
}

main {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;
  padding: 24px;
}

.card {
  background: white;
  padding: 36px;
  width: min(100%, 430px);
  border-radius: 16px;
  box-shadow: 0 8px 28px #00000012;
}

h1 { margin-bottom: 4px; }
h2 { margin-top: 28px; }
.subtitle { color: #697685; font-size: 14px; }

label {
  display: block;
  margin-top: 18px;
  margin-bottom: 7px;
}

input {
  display: block;
  width: 100%;
  padding: 12px;
  border: 1px solid #b8c4d0;
  border-radius: 8px;
  font-size: 16px;
}

button {
  width: 100%;
  padding: 12px;
  margin-top: 20px;
  color: white;
  background: #205ec7;
  border: 0;
  border-radius: 8px;
  font-size: 15px;
  cursor: pointer;
}

button:disabled {
  opacity: .6;
  cursor: wait;
}

button.link {
  background: transparent;
  color: #205ec7;
  margin-top: 8px;
}

.error { color: #c62828; }
.success { color: #16813a; }

/* Оформление каталога */

.catalog {
  width: min(100%, 760px);
}

.catalog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.catalog-header h2 {
  margin: 0;
}

button.refresh {
  width: auto;
  margin: 0;
  flex-shrink: 0;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 16px;
  margin-top: 24px;
}

.product-item {
  border: 1px solid #dce3ea;
  border-radius: 12px;
  padding: 20px;
}

.product-item h3 {
  margin-top: 0;
}

.price {
  font-size: 22px;
  font-weight: bold;
  color: #205ec7;
}

.stock {
  color: #697685;
  font-size: 14px;
}

.topbar {
  background: #fff; padding: 14px 24px; display: flex; align-items: center;
  justify-content: space-between; gap: 16px; flex-wrap: wrap;
  border-bottom: 1px solid #dce3ea;
}
.brand { font-size: 21px; font-weight: bold; }
.topbar nav { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
.topbar a { color: #205ec7; text-decoration: none; }
.topbar a.router-link-active { text-decoration: underline; }
.topbar button { width: auto; margin: 0; padding: 9px 14px; }
.auth-link { display: block; margin-top: 14px; }
</style>
