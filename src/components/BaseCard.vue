<template>
  <div class="card">
    <header class="card-header">
      <slot name="header"></slot>
    </header>

    <div class="card-body">
      <slot></slot>
    </div>

    <footer class="card-footer">
      <slot name="footer"
        >Супровід гіда та страхування включені у вартість маршруту</slot
      >
    </footer>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  padding: 20px;
  background: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}
.card-header {
  font-weight: 700;
  font-size: 1.15em;
  color: #0f172a;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 10px;
}
.card-body {
  padding: 14px 0;
  color: #334155;
  line-height: 1.5;
}
.card-footer {
  font-size: 0.85em;
  color: #64748b;
  border-top: 1px solid #e2e8f0;
  padding-top: 10px;
}
</style>
