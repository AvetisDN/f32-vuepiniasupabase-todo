<template>
  <div
    class="bg-stone-200 dark:bg-stone-950 p-6 sm:rounded-lg shadow-xl w-full min-h-screen sm:min-h-auto max-w-xl flex flex-col gap-4"
  >
    <h1
      class="text-lime-600 dark:text-lime-400 text-center text-3xl font-bold uppercase tracking-wider"
    >
      Vue Todo
    </h1>
    <div class="w-full h-0.5 bg-stone-300 dark:bg-stone-800 rounded-2xl"></div>
    <AddTodo />
    <TodoList />
    <div class="w-full h-0.5 bg-stone-300 dark:bg-stone-800 rounded-2xl"></div>
    <MultipleActions />
  </div>
</template>

<script lang="ts" setup>
import AddTodo from "@/components/AddTodo.vue";
import MultipleActions from "@/components/MultipleActions.vue";
import TodoList from "@/components/TodoList.vue";
</script>

<style></style>
