<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();

const articles = {
  1: {
    title: "Чому односторінкові додатки (SPA) змінили веб?",
    text: "Раніше кожен клік по посиланню змушував браузер завантажувати нову HTML-сторінку з нуля. З появою Vue Router ми оновлюємо лише потрібний шматок екрана. Це економить трафік і дарує відчуття роботи зі звичайною мобільною програмою.",
  },
  2: {
    title: "Магія динамічних маршрутів",
    text: "Уявіть інтернет-магазин на 10 000 товарів. Створювати 10 000 окремих файлів — божевілля. Завдяки параметру :articleId один компонент стає універсальним шаблоном, який сам підтягує потрібні дані залежно від цифр в адресному рядку.",
  },
  3: {
    title: "Навігаційні хуки: непомітна охорона сайту",
    text: "Хук beforeEach працює як фейсконтроль на вході в закритий клуб. Перш ніж показати користувачу секретну сторінку профілю, роутер перевіряє його перепустку в localStorage. Немає перепустки — ласкаво просимо на сторінку входу.",
  },
};

const currentArticle = computed(() => {
  return articles[route.params.articleId] || null;
});
</script>

<template>
  <div v-if="currentArticle">
    <h1>{{ currentArticle.title }}</h1>
    <p>{{ currentArticle.text }}</p>
    <small>ID статті з URL: {{ route.params.articleId }}</small>
  </div>
  <div v-else>
    <h1>Статтю з ID "{{ route.params.articleId }}" не знайдено</h1>
  </div>
</template>
