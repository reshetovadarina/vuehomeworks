import { ref } from "vue";

export function useCounter(initial = 0) {
  const count = ref(initial);

  function increment() {
    count.value++;
  }

  function decrement() {
    if (count.value > 0) count.value--;
  }

  function reset() {
    count.value = initial;
  }

  return {
    count,
    increment,
    decrement,
    reset,
  };
}
