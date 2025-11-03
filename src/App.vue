<script setup lang="ts">
import { storeToRefs } from "pinia";
import ThemeToggle from "./components/ThemeToggle.vue";
import { useThemeStore } from "./stores/theme";
import { useSessionStorage } from "./stores/session";
import { supabase } from "./supabase";
import SignOut from "./components/Auth/SignOut.vue";
import router from "./router";

const themeStore = useThemeStore();
const { theme } = storeToRefs(themeStore);

const sessionStore = useSessionStorage();
const { session } = storeToRefs(sessionStore);

supabase.auth.onAuthStateChange((event, userSession) => {
  if (!userSession && router.currentRoute.value.meta.protected) {
    router.push("/auth");
  } else if (userSession && !router.currentRoute.value.meta.protected) {
    router.push("/");
  }

  session.value = userSession;
});
</script>

<template>
  <div :class="theme">
    <div
      class="w-full min-h-screen bg-stone-300 text-stone-700 dark:bg-stone-900 dark:text-stone-300 transition"
    >
      <SignOut v-if="session" />
      <ThemeToggle />
      <div class="flex w-full min-h-screen items-center justify-center">
        <RouterView />
      </div>
    </div>
    <div>
      <div class="bg-zinc-300 text-zinc-950"></div>
      <div class="bg-zinc-400"></div>
      <div class="bg-zinc-600 text-zinc-50"></div>
      <div class="bg-zinc-700"></div>
      <div class="bg-red-300 text-red-950"></div>
      <div class="bg-red-400"></div>
      <div class="bg-red-600 text-red-50"></div>
      <div class="bg-red-700"></div>
      <div class="bg-green-300 text-green-950"></div>
      <div class="bg-green-400"></div>
      <div class="bg-green-600 text-green-50"></div>
      <div class="bg-green-700"></div>
      <div class="bg-blue-300 text-blue-950"></div>
      <div class="bg-blue-400"></div>
      <div class="bg-blue-600 text-blue-50"></div>
      <div class="bg-blue-700"></div>
      <div class="bg-purple-300 text-purple-950"></div>
      <div class="bg-purple-400"></div>
      <div class="bg-purple-600 text-purple-50"></div>
      <div class="bg-purple-700"></div>
    </div>
  </div>
</template>

<style scoped></style>
