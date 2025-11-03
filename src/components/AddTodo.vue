<template>
  <div>
    <form class="flex gap-4" @submit.prevent="addTodo(todoTitle)">
      <input
        type="text"
        placeholder="New todo title..."
        class="bg-stone-100 dark:bg-stone-900 p-4 rounded-xl leading-none grow border-2 border-stone-100 dark:border-stone-900 focus:border-lime-600 transition-colors outline-none placeholder:opacity-30"
        v-model="todoTitle"
      />
      <button
        class="flex gap-1 items-center bg-lime-700 dark:bg-lime-400 text-lime-50 dark:text-lime-950 rounded-xl px-3 cursor-pointer disabled:opacity-30 disabled:pointer-events-none transition"
        :disabled="!todoTitle"
      >
        <PhRowsPlusBottom class="text-3xl" weight="bold" />
      </button>
    </form>
  </div>
</template>

<script lang="ts" setup>
import { useTodosStorage } from "@/stores/todos";
import { storeToRefs } from "pinia";

const todoStore = useTodosStorage();
const { addTodo } = todoStore;
const { todoTitle } = storeToRefs(todoStore);
</script>

<style></style>
