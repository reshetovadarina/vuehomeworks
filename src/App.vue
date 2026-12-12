<script setup>
import { ref, computed, watch, onMounted } from "vue";
import { useFetch } from "./composables/useFetch";

// Повна адреса API
const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=chicken";

// [Задача 1]: Початковий пошук chicken
const search = ref("chicken");
let timeoutId = null;

// [Задача 3]: Передаємо повну адресу
const { data, isLoading, error, refetch } = useFetch(API_URL);

const recipes = computed(() => data.value?.meals || []);

// [Задача 1]: Завантажуємо список страв при відкритті сторінки
onMounted(() => {
  refetch();
});

// [Задача 4]: Пошук за API із затримкою debounce (500 мс)
watch(search, (newQuery) => {
  clearTimeout(timeoutId);
  timeoutId = setTimeout(() => {
    const newUrl = `https://themealdb.com{newQuery.trim()}`;
    refetch(newUrl);
  }, 500);
});
</script>

<template>
  <div class="app">
    <!-- [Задача 4]: Поле пошуку -->
    <input
      v-model="search"
      type="text"
      placeholder="Пошук страви (напр. chicken)..."
      class="search-input"
    />

    <!-- [Задача 2 - Стан 1]: Спінер під час завантаження -->
    <div v-if="isLoading" class="loading">
      <span class="spinner"></span>
      <span>Завантажуємо рецепти…</span>
    </div>

    <!-- [Задача 2 - Стан 2]: Помилка + кнопка повтору -->
    <div v-else-if="error" class="error">
      <p>{{ error }}</p>
      <button @click="refetch()">Спробувати ще раз</button>
    </div>

    <!-- [Задача 2 - Стан 3]: Порожній результат -->
    <p v-else-if="!recipes.length">Нічого не знайдено</p>

    <!-- [Задача 1]: Виводимо назви страв на сторінку -->
    <ul v-else>
      <li v-for="meal in recipes" :key="meal.idMeal">
        {{ meal.strMeal }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.app {
  max-width: 500px;
  margin: 40px auto;
  font-family: sans-serif;
}

.search-input {
  width: 100%;
  padding: 8px 12px;
  margin-bottom: 16px;
  font-size: 16px;
  box-sizing: border-box;
}

.loading {
  display: flex;
  align-items: center;
  gap: 8px;
}

.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid #ccc;
  border-top-color: #333;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.error {
  color: #c62828;
}
</style>
