<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

function logout() {
  localStorage.removeItem("isLogged");
  router.push("/login");
}
</script>

<template>
  <h1>Секретний штаб розробника</h1>
  <p>
    Вітаємо! Ви успішно пройшли перевірку навігаційного хука. Ваша перепустка
    активна.
  </p>
  <button @click="logout">Здати перепустку та вийти</button>
</template>
