<template>
  <div>
    <div class="p-4 text-center font-black opacity-20 text-2xl" v-if="todos.length === 0">
      Nothing to do yet...
    </div>
    <div v-else class="flex flex-col gap-2">
      <TodoItem v-for="item in todos" :key="item.id" :item="item" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useTodosStorage } from "@/stores/todos";
import { storeToRefs } from "pinia";
import TodoItem from "./TodoItem.vue";

const todoStore = useTodosStorage();

const { todos } = storeToRefs(todoStore);
</script>

<style></style>
