<script setup>
import { ref } from "vue";
import ComposablesDemo from "./components/ComposablesDemo.vue";
import BaseCard from "./components/BaseCard.vue";
import Layout from "./components/Layout.vue";
import ListItem from "./components/ListItem.vue";
import CardItem from "./components/CardItem.vue";
import TileItem from "./components/TileItem.vue";
import RegistrationForm from "./components/RegistrationForm.vue";

const viewComponents = {
  ListItem,
  CardItem,
  TileItem,
};

const currentView = ref("CardItem");

const tourData = {
  title: "Стежками Доломітових Альп",
  country: "Італія",
  duration: "7 днів",
  description:
    "Трекінг гірськими перевалами, ночівля у затишних альпійських притулках та світанки біля озера Браєс.",
  price: 890,
};
</script>

<template>
  <div class="container">
    <!-- ЗАВДАННЯ 1 і 2 -->
    <h2>1–2. Спеціальні пропозиції мандрівникам</h2>
    <div class="cards-grid">
      <BaseCard>
        <template #header>Вихідні у Карпатах: сходження на Піп Іван</template>
        <p>
          Дводенний маршрут із ночівлею на полонині, гарячим бограчем біля
          вогнища та підйомом до високогірної обсерваторії «Білий Слон».
        </p>
        <template #footer
          >Виїзд щоп’ятниці з Івано-Франківська • Група до 12 осіб</template
        >
      </BaseCard>

      <BaseCard>
        <template #header>Осінній вікенд у Старому Львові</template>
        <p>
          Авторська прогулянка таємними двориками, дегустація місцевої випічки
          та вечірній підйом на оглядовий майданчик Ратуші.
        </p>
      </BaseCard>
    </div>

    <hr />

    <!-- ЗАВДАННЯ 3 -->
    <h2>3. Путівник маршруту (Layout із вибраними зонами)</h2>
    <Layout :zones="['left', 'center']">
      <template #left>
        <strong>День за днем</strong>
        <ul class="menu-list">
          <li>День 1: Прибуття в Рейк’явік</li>
          <li>День 2: Золоте кільце та гейзери</li>
          <li>День 3: Чорний пляж Вік</li>
          <li>День 4: Льодовикова лагуна</li>
        </ul>
      </template>

      <template #center>
        <strong>Особливості маршруту Ісландією</strong>
        <p>
          Подорож кільцевою дорогою №1 дозволяє побачити за один тиждень потужні
          водоспади, вулканічні плато та термальні джерела просто неба.
          Пересуваємося комфортним повнопривідним мікроавтобусом із зупинками
          біля кожної оглядової точки.
        </p>
      </template>

      <template #right>
        Ця зона не відобразиться, бо її немає у масиві :zones
      </template>
    </Layout>

    <hr />

    <!-- ЗАВДАННЯ 4 -->
    <h2>4. Каталог напрямків (перемикач вигляду)</h2>
    <label class="switcher-label">
      Оберіть вигляд картки туру:
      <select v-model="currentView">
        <option value="ListItem">Рядок списку (ListItem)</option>
        <option value="CardItem">Детальна картка (CardItem)</option>
        <option value="TileItem">Компактна плитка (TileItem)</option>
      </select>
    </label>

    <div class="view-box">
      <component :is="viewComponents[currentView]" :item="tourData" />
    </div>
    <hr />
    <!--ФОРМА РЕЄСТРАЦІЇ, ВАЛІДАЦІЯ, defineModel ТА МОДИФІКАТОРИ -->
    <h2>5. Форма реєстрації та робота з v-model</h2>
    <RegistrationForm />
    <hr />

    <!--COMPOSABLES -->
    <h2>
      6. Власні Composables (useCounter, useLocalStorage, useToggle,
      useWindowSize)
    </h2>
    <ComposablesDemo />
  </div>
</template>

<style scoped>
.container {
  max-width: 820px;
  margin: 0 auto;
  font-family:
    system-ui,
    -apple-system,
    sans-serif;
  padding: 24px;
  color: #0f172a;
}
.cards-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
.menu-list {
  padding-left: 18px;
  line-height: 1.8;
  color: #334155;
}
hr {
  margin: 36px 0;
  border: none;
  border-top: 1px solid #cbd5e1;
}
.switcher-label {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 500;
}
select {
  padding: 6px 10px;
  border-radius: 6px;
  border: 1px solid #94a3b8;
}
.view-box {
  margin-top: 16px;
  padding: 20px;
  background: #f8fafc;
  border-radius: 12px;
  border: 1px dashed #94a3b8;
}
</style>
