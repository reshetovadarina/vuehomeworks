<script setup>
defineProps(["item"]);
</script>

<template>
  <div class="card-item">
    <span class="badge">{{ item.country }} • {{ item.duration }}</span>
    <h4>{{ item.title }}</h4>
    <p>{{ item.description }}</p>
    <div class="price">
      Вартість подорожі: <strong>{{ item.price }} €</strong>
    </div>
  </div>
</template>

<style scoped>
.card-item {
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  padding: 18px;
  max-width: 310px;
  background: #fff;
}
.badge {
  font-size: 0.75em;
  font-weight: 600;
  color: #0369a1;
  background: #e0f2fe;
  padding: 4px 8px;
  border-radius: 6px;
}
h4 {
  margin: 10px 0 6px;
}
p {
  color: #475569;
  font-size: 0.92em;
  line-height: 1.45;
}
</style>
