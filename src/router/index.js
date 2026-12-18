import { createRouter, createWebHistory } from "vue-router";

import HomeView from "../views/HomeView.vue";
import AboutView from "../views/AboutView.vue";
import ArticleView from "../views/ArticleView.vue";
import ProfileView from "../views/ProfileView.vue";
import LoginView from "../views/LoginView.vue";
import NotFoundView from "../views/NotFoundView.vue";
import MealsView from "../views/MealsView.vue";

const routes = [
  // [Vue Router — Завдання 1]: Головна та «Про нас»
  { path: "/", name: "home", component: HomeView },
  { path: "/about", name: "about", component: AboutView },

  // [Vue Router — Завдання 2]: Динамічний маршрут статті (:articleId)
  { path: "/article/:articleId", name: "article", component: ArticleView },

  // [Vue Query — Завдання 2-6]: Сторінка зі списком страв для тестування запитів
  { path: "/meals", name: "meals", component: MealsView },

  // [Vue Router — Завдання 4]: Закрита сторінка профілю
  {
    path: "/profile",
    name: "profile",
    component: ProfileView,
    meta: { requiresAuth: true },
  },
  { path: "/login", name: "login", component: LoginView },

  // [Vue Router — Завдання 3]: Сторінка 404 для всіх невідомих URL
  { path: "/:pathMatch(.*)*", name: "not-found", component: NotFoundView },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// [Vue Router — Завдання 4]: Умовний захист маршруту через localStorage
router.beforeEach((to) => {
  const isLogged = Boolean(localStorage.getItem("isLogged"));

  if (to.meta.requiresAuth && !isLogged) {
    return { name: "login" };
  }
});

export default router;
