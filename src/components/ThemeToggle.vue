<template>
  <div class="fixed top-5 right-5">
    <button
      class="cursor-pointer w-12 h-7 bg-lime-600 dark:bg-lime-400 p-1 rounded-full transition-all"
      @click="toggleTheme"
    >
      <div
        class="w-5 h-5 rounded-full bg-lime-100 transition-all dark:bg-lime-950 dark:translate-x-5"
      ></div>
    </button>
  </div>
</template>

<script lang="ts" setup>
import { useThemeStore } from "@/stores/theme";

const { toggleTheme } = useThemeStore();
</script>

<style></style>
