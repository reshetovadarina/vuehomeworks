import { ref, watch } from "vue";

export function useLocalStorage(key, defaultValue) {
  const saved = localStorage.getItem(key);
  const data = ref(saved !== null ? JSON.parse(saved) : defaultValue);

  watch(
    data,
    (newVal) => {
      if (newVal === null || newVal === undefined) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, JSON.stringify(newVal));
      }
    },
    { deep: true },
  );

  return data;
}
