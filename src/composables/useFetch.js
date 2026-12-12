import { ref } from "vue";

// [Задача 3]: Composable useFetch(url)
export function useFetch(initialUrl) {
  const data = ref(null);
  const isLoading = ref(false);
  const error = ref(null);

  let currentUrl = initialUrl;

  // [Задача 3]: Функція refetch для запуску та повторного запиту
  async function refetch(newUrl) {
    if (newUrl) {
      currentUrl = newUrl;
    }

    isLoading.value = true;
    error.value = null;

    // [Задача 5]: Обгортка запиту у try / catch / finally
    try {
      const response = await fetch(currentUrl);

      if (!response.ok) {
        throw new Error("Помилка " + response.status);
      }

      data.value = await response.json();
    } catch (e) {
      error.value = e.message;
    } finally {
      isLoading.value = false;
    }
  }

  return { data, isLoading, error, refetch };
}
