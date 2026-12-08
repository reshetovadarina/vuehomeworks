import { ref } from "vue";

export function useToggle(initial = false) {
  const state = ref(Boolean(initial));

  function toggle(value) {
    state.value = typeof value === "boolean" ? value : !state.value;
  }

  return [state, toggle];
}
