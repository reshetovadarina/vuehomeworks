<script setup>
const model = defineModel();

defineProps({
  label: String,
  error: String,
});
defineOptions({
  inheritAttrs: false,
});
</script>
<template>
  <div class="field-group">
    <label v-if="label" class="field-label">{{ label }}</label>

    <input
      v-model="model"
      v-bind="$attrs"
      class="field-input"
      :class="{ 'has-error': error }"
    />

    <span v-if="error" class="field-error">{{ error }}</span>
  </div>
</template>

<style scoped>
.field-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 14px;
}
.field-label {
  font-weight: 600;
  font-size: 0.9em;
  margin-bottom: 5px;
  color: #1e293b;
}
.field-input {
  padding: 9px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 0.95em;
  outline: none;
  transition: border-color 0.2s;
}
.field-input:focus {
  border-color: #0284c7;
}
.field-input.has-error {
  border-color: #dc2626;
  background-color: #fef2f2;
}
.field-error {
  color: #dc2626;
  font-size: 0.82em;
  margin-top: 4px;
}
</style>
