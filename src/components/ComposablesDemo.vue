<script setup>
import TourCounterBox from "./TourCounterBox.vue";
import { useLocalStorage } from "../composables/useLocalStorage";
import { useToggle } from "../composables/useToggle";
import { useWindowSize } from "../composables/useWindowSize";

const favoriteDestination = useLocalStorage(
  "travel_favorite_route",
  "Карпати: Мармароський хребет",
);
const [isModalOpen, toggleModal] = useToggle(false);
const { width, height } = useWindowSize();
</script>

<template>
  <div class="composables-section">
    <!-- ЗАВДАННЯ 1: Два різні екземпляри компонента з useCounter -->
    <div class="block">
      <h3>1. Незалежні лічильники (<code>useCounter</code>)</h3>
      <p class="hint">
        Змініть значення в одному блоці — інший залишиться незмінним:
      </p>
      <div class="two-cols">
        <TourCounterBox title="Дорослі учасники групи" :initial="2" />
        <TourCounterBox title="Кількість наметів у прокат" :initial="1" />
      </div>
    </div>

    <!-- ЗАВДАННЯ 2: Автозбереження в localStorage -->
    <div class="block">
      <h3>2. Нотатка мандрівника (<code>useLocalStorage</code>)</h3>
      <p class="hint">
        Введіть бажаний маршрут і оновіть сторінку (F5) — текст не зникне:
      </p>
      <input
        v-model="favoriteDestination"
        class="storage-input"
        placeholder="Куди плануєте поїхати?"
      />
      <small>Збережено під ключем <code>travel_favorite_route</code></small>
    </div>

    <!-- ЗАВДАННЯ 3: Модальне вікно через useToggle -->
    <div class="block">
      <h3>3. Деталі страхування (<code>useToggle</code>)</h3>
      <button @click="toggleModal()" class="primary-btn">
        Відкрити памʼятку туриста
      </button>

      <div
        v-if="isModalOpen"
        class="modal-backdrop"
        @click.self="toggleModal(false)"
      >
        <div class="modal-window">
          <h4>Памʼятка перед виходом у гори</h4>
          <p>
            Обовʼязково перевірте прогноз погоди, візьміть трекінгове взуття,
            дощовик, аптечку та заряджений павербанк. Реєстрація групи у
            рятувальників проводиться автоматично перед стартом маршруту.
          </p>
          <button @click="toggleModal(false)" class="close-btn">
            Зрозуміло, закрити
          </button>
        </div>
      </div>
    </div>

    <!-- ЗАВДАННЯ 4: Розміри вікна -->
    <div class="block">
      <h3>4. Розмір екрана (<code>useWindowSize</code>)</h3>
      <div class="size-badge">
        Поточне вікно: <strong>{{ width }} px</strong> ×
        <strong>{{ height }} px</strong>
        <span class="device-tag">
          ({{ width < 768 ? "Мобільний вигляд" : "Десктопний вигляд" }})
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.composables-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.block {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  padding: 18px 20px;
}
.block h3 {
  margin: 0 0 6px;
}
.hint {
  margin: 0 0 12px;
  font-size: 0.88em;
  color: #64748b;
}
.two-cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
.storage-input {
  width: 100%;
  box-sizing: border-box;
  padding: 9px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  margin-bottom: 6px;
}
.primary-btn {
  padding: 9px 16px;
  background: #0284c7;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}
.primary-btn:hover {
  background: #0369a1;
}
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
}
.modal-window {
  background: #fff;
  max-width: 420px;
  padding: 24px;
  border-radius: 14px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}
.modal-window h4 {
  margin-top: 0;
}
.close-btn {
  margin-top: 12px;
  padding: 8px 14px;
  background: #e2e8f0;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
}
.size-badge {
  display: inline-block;
  padding: 10px 14px;
  background: #f0f9ff;
  border: 1px solid #bae6fd;
  border-radius: 8px;
  color: #0369a1;
}
.device-tag {
  margin-left: 8px;
  color: #475569;
  font-size: 0.9em;
}
</style>
