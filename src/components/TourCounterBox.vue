<script setup>
import { useCounter } from "../composables/useCounter";

const props = defineProps({
  title: String,
  initial: {
    type: Number,
    default: 1,
  },
});

const { count, increment, decrement, reset } = useCounter(props.initial);
</script>

<template>
  <div class="counter-card">
    <h4>{{ title }}</h4>
    <div class="controls">
      <button @click="decrement">−</button>
      <span class="value">{{ count }}</span>
      <button @click="increment">+</button>
      <button @click="reset" class="reset-btn">Скинути ({{ initial }})</button>
    </div>
  </div>
</template>

<style scoped>
.counter-card {
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  padding: 14px 16px;
  background: #fff;
}
.counter-card h4 {
  margin: 0 0 10px;
  font-size: 0.95em;
}
.controls {
  display: flex;
  align-items: center;
  gap: 8px;
}
button {
  padding: 5px 11px;
  border: 1px solid #94a3b8;
  border-radius: 6px;
  background: #f8fafc;
  cursor: pointer;
  font-weight: 600;
}
button:hover {
  background: #e2e8f0;
}
.value {
  min-width: 28px;
  text-align: center;
  font-weight: 700;
  font-size: 1.1em;
  color: #0284c7;
}
.reset-btn {
  margin-left: auto;
  font-size: 0.82em;
  font-weight: 500;
}
</style>
