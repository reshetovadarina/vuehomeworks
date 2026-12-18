<script setup>
import ChickenMealsList from "../components/ChickenMealsList.vue";
</script>

<template>
  <h1>Страви з курки (Vue Query)</h1>
  <p>
    Перейдіть на «Головну» і поверніться назад протягом 60 секунд, щоб
    перевірити кеш у DevTools та вкладці Network.
  </p>

  <div class="grid">
    <section>
      <h2>Компонент №1</h2>
      <ChickenMealsList />
    </section>

    <section>
      <h2>Компонент №2 (дублікат queryKey)</h2>
      <ChickenMealsList />
    </section>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
</style>
