<script setup>
defineProps(["item"]);
</script>

<template>
  <div class="tile-item">
    <div class="icon">🧭</div>
    <strong>{{ item.title }}</strong>
    <small>{{ item.duration }}</small>
    <span class="price">{{ item.price }} €</span>
  </div>
</template>

<style scoped>
.tile-item {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 165px;
  height: 165px;
  background: #fff;
  border: 2px solid #0284c7;
  border-radius: 14px;
  text-align: center;
  padding: 12px;
  gap: 4px;
}
.icon {
  font-size: 26px;
  margin-bottom: 4px;
}
small {
  color: #64748b;
}
.price {
  margin-top: 4px;
  font-weight: 700;
  color: #0284c7;
}
</style>
