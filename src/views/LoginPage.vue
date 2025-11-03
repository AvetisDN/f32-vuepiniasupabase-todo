<template>
  <div
    class="bg-stone-200 dark:bg-stone-950 p-6 sm:rounded-xl shadow-xl w-full min-h-screen sm:min-h-auto max-w-sm flex flex-col gap-4"
  >
    <div class="flex justify-center">
      <div
        class="text-lg p-2 px-3 rounded-xl cursor-pointer select-none"
        :class="{ 'bg-stone-50 dark:bg-stone-700': isLogin }"
        @click="isLogin = true"
      >
        Login
      </div>
      <div
        class="text-lg p-2 px-3 rounded-xl cursor-pointer select-none"
        :class="{ 'bg-stone-50 dark:bg-stone-700': !isLogin }"
        @click="isLogin = false"
      >
        Register
      </div>
    </div>
    <SignIn v-if="isLogin" />
    <SignUp v-else />
  </div>
</template>

<script lang="ts" setup>
import SignIn from "@/components/Auth/SignIn.vue";
import SignUp from "@/components/Auth/SignUp.vue";
import { ref } from "vue";

const isLogin = ref(true);
</script>

<style></style>
