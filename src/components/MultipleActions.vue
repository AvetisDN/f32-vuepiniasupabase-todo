<template>
  <div class="flex justify-between py-5 gap-2 flex-col sm:flex-row">
    <button
      class="py-3 px-3 rounded-xl cursor-pointer flex items-center gap-1 justify-center bg-green-700 text-green-50 leading-none"
      @click="markAllAsCompleted"
    >
      <PhListChecks weight="bold" size="20" />
      <span class="-translate-y-px font-medium">Complete All</span>
    </button>
    <button
      class="py-3 px-3 rounded-xl cursor-pointer flex items-center gap-1 justify-center bg-amber-600 text-amber-50 leading-none"
      @click="markAllAsIncompleted"
    >
      <PhBackspace weight="bold" size="20" />
      <span class="-translate-y-px font-medium">Uncomplete All</span>
    </button>
    <button
      class="py-3 px-3 rounded-xl cursor-pointer flex items-center gap-1 justify-center bg-red-500 text-red-50 leading-none"
      @click="removeCompleted"
    >
      <PhBackspace weight="bold" size="20" />
      <span class="-translate-y-px font-medium">Erace Completed</span>
    </button>
  </div>
</template>

<script lang="ts" setup>
import { useTodosStorage } from "@/stores/todos";
const { markAllAsCompleted, markAllAsIncompleted, removeCompleted } = useTodosStorage();
</script>

<style></style>
