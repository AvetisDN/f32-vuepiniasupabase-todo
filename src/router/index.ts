import { useSessionStorage } from "@/stores/session";
import TodoListPage from "@/views/TodoListPage.vue";
import { storeToRefs } from "pinia";
import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: TodoListPage,
      meta: {
        protected: true,
      },
    },
    {
      path: "/auth",
      name: "auth",
      component: () => import("../views/LoginPage.vue"),
    },
    {
      path: "/todo/:id",
      name: "todo-details",
      component: () => import("../views/TodoPage.vue"),
      meta: {
        protected: true,
      },
    },
    {
      path: "/profile",
      name: "profile",
      component: () => import("../views/ProfilePage.vue"),
      meta: {
        protected: true,
      },
    },
    {
      path: "/:pathMatch(.*)*",
      name: "error-404",
      component: () => import("../views/404.vue"),
    },
  ],
});

router.beforeEach((to, from, next) => {
  const sessionStore = useSessionStorage();
  const { session } = storeToRefs(sessionStore);

  if (to.meta?.protected) {
    if (!session.value) {
      return next("/auth");
    } else {
      return next();
    }
  }

  return next();
});

export default router;
