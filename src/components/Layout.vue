<script setup>
defineProps({
  zones: {
    type: Array,
    default: () => ["left", "center", "right"],
  },
});
</script>

<template>
  <div class="layout">
    <aside v-if="zones.includes('left')" class="zone left">
      <slot name="left">Етапи маршруту</slot>
    </aside>

    <main v-if="zones.includes('center')" class="zone center">
      <slot name="center">Опис локації</slot>
    </main>

    <aside v-if="zones.includes('right')" class="zone right">
      <slot name="right">Що взяти із собою</slot>
    </aside>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  gap: 16px;
  padding: 16px;
  background: #f0f9ff;
  border: 1px solid #bae6fd;
  border-radius: 12px;
}
.zone {
  padding: 16px;
  background: #e0f2fe;
  border-radius: 8px;
}
.left,
.right {
  width: 28%;
}
.center {
  flex: 1;
  background: #ffffff;
  border: 1px solid #bae6fd;
}
</style>
