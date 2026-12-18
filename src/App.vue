<script setup>
import { VueQueryDevtools } from "@tanstack/vue-query-devtools";
</script>

<template>
  <nav class="nav">
    <RouterLink to="/">Головна</RouterLink>
    <RouterLink to="/about">Про нас</RouterLink>
    <RouterLink to="/article/1">Стаття 1</RouterLink>
    <RouterLink to="/article/2">Стаття 2</RouterLink>
    <RouterLink to="/article/3">Стаття 3</RouterLink>
    <RouterLink to="/profile">Профіль</RouterLink>
    <RouterLink to="/login">Вхід</RouterLink>
  </nav>

  <main class="container">
    <RouterView />
  </main>
  <VueQueryDevtools />
</template>

<style scoped>
.nav {
  display: flex;
  gap: 16px;
  padding: 16px;
  border-bottom: 1px solid #ccc;
}

.nav a {
  text-decoration: none;
  color: #333;
  padding-bottom: 4px;
}

.nav a.router-link-exact-active {
  color: #42b883;
  font-weight: bold;
  border-bottom: 2px solid #42b883;
}

.container {
  padding: 20px 16px;
}
</style>
