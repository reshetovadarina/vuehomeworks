<script setup>
import { ref, reactive, computed } from "vue";
import BaseInput from "./BaseInput.vue";

const form = reactive({
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  city: "",
  agree: false,
});

const touched = reactive({
  name: false,
  email: false,
  password: false,
  confirmPassword: false,
});

const successMessage = ref("");

// Обчислювані помилки для кожного поля (Завдання 2)
const errors = computed(() => {
  const errs = {};

  if (form.name.trim().length < 3) {
    errs.name = "Імʼя має містити щонайменше 3 символи";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(form.email.trim())) {
    errs.email = "Введіть коректну адресу електронної пошти";
  }

  if (form.password.length < 6) {
    errs.password = "Пароль повинен містити мінімум 6 символів";
  }

  if (form.confirmPassword !== form.password || !form.confirmPassword) {
    errs.confirmPassword = "Паролі не збігаються";
  }

  return errs;
});

// Загальна валідність форми для блокування кнопки (Завдання 3)
const isFormValid = computed(() => {
  return (
    Object.keys(errors.value).length === 0 &&
    form.city !== "" &&
    form.agree === true
  );
});

function handleSubmit() {
  if (!isFormValid.value) return;

  successMessage.value = `Реєстрація успішна, ${form.name.trim()}!`;

  form.name = "";
  form.email = "";
  form.password = "";
  form.confirmPassword = "";
  form.city = "";
  form.agree = false;

  Object.keys(touched).forEach((key) => {
    touched[key] = false;
  });
}

// Поля для демонстрації модифікаторів (Завдання 5)
const promoCode = ref("");
const travelersCount = ref(1);
</script>

<template>
  <div class="reg-wrapper">
    <form @submit.prevent="handleSubmit" class="reg-form" novalidate>
      <h3>Реєстрація в клубі мандрівників</h3>

      <BaseInput
        v-model.trim="form.name"
        label="Ваше імʼя"
        placeholder="Наприклад: Дарина"
        :error="touched.name ? errors.name : ''"
        @blur="touched.name = true"
      />

      <BaseInput
        v-model.trim="form.email"
        type="email"
        label="Електронна пошта"
        placeholder="traveler@example.com"
        :error="touched.email ? errors.email : ''"
        @blur="touched.email = true"
      />

      <BaseInput
        v-model="form.password"
        type="password"
        label="Пароль"
        placeholder="Мінімум 6 символів"
        :error="touched.password ? errors.password : ''"
        @blur="touched.password = true"
      />

      <BaseInput
        v-model="form.confirmPassword"
        type="password"
        label="Підтвердження пароля"
        placeholder="Повторіть пароль"
        :error="touched.confirmPassword ? errors.confirmPassword : ''"
        @blur="touched.confirmPassword = true"
      />

      <div class="field-group">
        <label class="field-label">Зручне місто виїзду</label>
        <select v-model="form.city" class="field-select">
          <option value="" disabled>Оберіть місто зі списку...</option>
          <option value="kyiv">Київ</option>
          <option value="lviv">Львів</option>
          <option value="khmelnytskyi">Хмельницький</option>
          <option value="odesa">Одеса</option>
        </select>
      </div>

      <label class="checkbox-label">
        <input type="checkbox" v-model="form.agree" />
        <span>Погоджуюся з правилами участі в походах та обробкою даних</span>
      </label>

      <button type="submit" :disabled="!isFormValid" class="submit-btn">
        Зареєструватися
      </button>

      <div v-if="successMessage" class="success-banner">
        {{ successMessage }}
      </div>
    </form>

    <!-- ЗАВДАННЯ 5: Демонстрація модифікаторів .trim та .number -->
    <div class="modifiers-box">
      <h4>
        5. Перевірка модифікаторів <code>.trim</code> та <code>.number</code>
      </h4>

      <div class="mod-row">
        <label>
          Промокод (<code>v-model.trim</code>):
          <input
            v-model.trim="promoCode"
            placeholder="   CARPATHIANS2026   "
            class="mini-input"
          />
        </label>
        <p class="mod-result">
          Значення у змінній: <strong>"{{ promoCode }}"</strong> (довжина:
          {{ promoCode.length }})
        </p>
      </div>

      <div class="mod-row">
        <label>
          Кількість місць у групі (<code>v-model.number</code>):
          <input
            v-model.number="travelersCount"
            type="text"
            class="mini-input"
          />
        </label>
        <p class="mod-result">
          Значення: <strong>{{ travelersCount }}</strong> • Тип даних:
          <code>{{ typeof travelersCount }}</code>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.reg-wrapper {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 24px;
  align-items: start;
}
.reg-form {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  padding: 20px;
}
.reg-form h3 {
  margin-top: 0;
  margin-bottom: 16px;
}
.field-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 14px;
}
.field-label {
  font-weight: 600;
  font-size: 0.9em;
  margin-bottom: 5px;
}
.field-select {
  padding: 9px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 0.95em;
  background: #fff;
}
.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.88em;
  color: #334155;
  margin: 14px 0 18px;
  cursor: pointer;
}
.submit-btn {
  width: 100%;
  padding: 11px;
  background: #0284c7;
  color: #fff;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
}
.submit-btn:hover:not(:disabled) {
  background: #0369a1;
}
.submit-btn:disabled {
  background: #94a3b8;
  cursor: not-allowed;
  opacity: 0.7;
}
.success-banner {
  margin-top: 14px;
  padding: 10px 14px;
  background: #dcfce7;
  color: #166534;
  border: 1px solid #86efac;
  border-radius: 8px;
  font-weight: 600;
  text-align: center;
}
.modifiers-box {
  background: #f8fafc;
  border: 1px dashed #94a3b8;
  border-radius: 12px;
  padding: 18px;
}
.modifiers-box h4 {
  margin-top: 0;
}
.mod-row {
  margin-bottom: 16px;
}
.mini-input {
  display: block;
  width: 100%;
  box-sizing: border-box;
  margin-top: 6px;
  padding: 8px 10px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
}
.mod-result {
  font-size: 0.85em;
  color: #475569;
  margin: 6px 0 0;
}
</style>
