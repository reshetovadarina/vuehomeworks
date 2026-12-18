<script setup>
import { useQuery } from "@tanstack/vue-query";
import { fetchJson } from "../utils/fetchJson";

// Для тесту [Завдання 5] зіпсуй цю адресу
const URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=chicken";

// [Vue Query — Завдання 2, 4, 5, 6]:
const { data, isPending, isError, error } = useQuery({
  // [Завдання 6]:
  queryKey: ["meals", "chicken"],
  // [Завдання 2]:
  queryFn: ({ signal }) => fetchJson(URL, signal),
  // [Завдання 4]:
  staleTime: 60 * 1000,
  // [Завдання 5]: Кількість повторних спроб при помилці (за замовчуванням 3, ставимо 1)
  retry: 1,
});
</script>

<template>
  <div class="meals-box">
    <p v-if="isPending">Завантаження страв з курки...</p>

    <p v-else-if="isError" class="error">
      Сталася помилка: {{ error.message }}
    </p>

    <ul v-else-if="data?.meals">
      <li v-for="meal in data.meals" :key="meal.idMeal">
        <strong>{{ meal.strMeal }}</strong> — {{ meal.strArea }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.meals-box {
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 16px;
}
.error {
  color: #dc2626;
  font-weight: bold;
}
</style>
