<script setup>
defineProps(["item"]);
</script>

<template>
  <div class="list-item">
    <div>
      <strong>{{ item.title }}</strong>
      <span class="meta"> — {{ item.duration }} • {{ item.country }}</span>
    </div>
    <span class="price">{{ item.price }} €</span>
  </div>
</template>

<style scoped>
.list-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #fff;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
}
.meta {
  color: #64748b;
  font-size: 0.9em;
}
.price {
  font-weight: 700;
  color: #0284c7;
}
</style>
