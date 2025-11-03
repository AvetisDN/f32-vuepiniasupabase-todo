<template>
  <div class="flex flex-col gap-5 py-1">
    <div class="flex gap-4 items-center">
      <input
        v-model="editableTitle"
        placeholder="Edit todo..."
        class="text-lg focus:outline outline outline-stone-400 focus:outline-stone-600 dark:outline-stone-800 dark:focus:outline-stone-600 font-medium p-4 rounded-xl leading-none w-full placeholder:opacity-50"
      />
    </div>
    <div>
      <textarea
        class="text-lg focus:outline outline outline-stone-400 focus:outline-stone-600 dark:outline-stone-800 dark:focus:outline-stone-600 font-medium p-4 rounded-xl leading-none w-full placeholder:opacity-50 min-h-32 resize-none"
        placeholder="Todo description..."
        v-model="editableDescription"
        >{{ todo?.description }}</textarea
      >
    </div>
    <div class="flex gap-3 items-center">
      <button
        class="py-3 px-3 rounded-xl cursor-pointer flex items-center gap-1 justify-center leading-none"
        :class="{
          'bg-green-600 text-green-50': isCompleted,
          'bg-amber-600': !isCompleted,
        }"
        @click="toggleTodo(todo as Todo)"
      >
        <PhCheck weight="bold" size="20" :class="{ 'opacity-30': !isCompleted }" />
        <span class="-translate-y-px font-medium">
          {{ isCompleted ? "Uncomplete" : "Complete" }}
        </span>
      </button>
      <button
        class="py-3 px-3 rounded-xl cursor-pointer flex items-center gap-1 justify-center bg-green-700 text-green-50 leading-none ms-auto"
        @click="handleEdit"
      >
        <PhFloppyDiskBack weight="bold" size="20" />
        <span class="-translate-y-px font-medium">Save</span>
      </button>

      <button
        class="py-3 px-3 rounded-xl cursor-pointer flex items-center gap-1 justify-center bg-red-500 text-red-50"
        @click="router.back"
      >
        <PhX weight="bold" size="20" />
        Close
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import router from "@/router";
import { useTodosStorage } from "@/stores/todos";
import type { Todo } from "@/types/todo";
import { computed, ref } from "vue";

const editableTitle = ref("");
const editableDescription = ref("");

const id = router.currentRoute.value.params.id as string;

const { getTodoById, editTodo, toggleTodo } = useTodosStorage();
const todo = getTodoById(id);

if (!todo) {
  router.push("/404");
}

const isCompleted = computed(() => !!todo?.completedAt);

editableTitle.value = todo?.title || "";
editableDescription.value = todo?.description || "";

const handleEdit = () => {
  editTodo(todo?.id || "", editableTitle.value, editableDescription.value);
};
</script>

<style></style>
