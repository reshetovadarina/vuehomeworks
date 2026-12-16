<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

function login() {
  localStorage.setItem("isLogged", "true");
  router.push("/profile");
}
</script>

<template>
  <h1>КПП: Перевірка доступу</h1>
  <p>
    Вхід у закриту зону доступний лише для своїх. Натисніть кнопку нижче, щоб
    отримати тимчасову перепустку в localStorage.
  </p>
  <button @click="login">Отримати доступ</button>
</template>
