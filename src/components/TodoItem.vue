<template>
  <div
    class="flex items-center gap-3 p-2 rounded-2xl"
    :class="{ 'bg-stone-100 dark:bg-stone-900': isCompleted }"
  >
    <button
      class="w-8 h-8 rounded-xl cursor-pointer flex items-center justify-center"
      :class="{
        'bg-green-600 text-green-50': isCompleted,
        'bg-amber-600': !isCompleted,
      }"
      @click="toggleTodo(item)"
    >
      <PhCheck weight="bold" :class="{ 'opacity-30': !isCompleted }" />
    </button>
    <div>
      <div v-if="isEditMode && editableTodoId === item.id">
        <input
          v-model="editableTitle"
          placeholder="Edit todo..."
          class="text-lg focus:outline outline outline-stone-400 focus:outline-stone-600 dark:outline-stone-800 dark:focus:outline-stone-600 font-medium px-2 py-1.5 rounded-xl leading-none"
          @keyup.enter="handleEdit"
          @keyup.esc="toggleEdit"
          v-focus
        />
      </div>
      <div v-else>
        <router-link
          :to="`/todo/${item.id}`"
          class="text-xl font-medium text-cyan-600 dark:text-cyan-400 hover:underline p-1 px-2 flex"
        >
          {{ item.title }}
        </router-link>
      </div>
    </div>
    <div class="ms-auto flex items-center gap-3">
      <button
        v-if="isEditMode && editableTodoId === item.id"
        class="w-8 h-8 rounded-xl cursor-pointer flex items-center justify-center bg-green-600 text-cyan-50"
        @click="handleEdit"
      >
        <PhFloppyDiskBack weight="bold" />
      </button>
      <button
        v-else
        class="w-8 h-8 rounded-xl cursor-pointer flex items-center justify-center bg-cyan-600 text-cyan-50"
        @click="toggleEdit"
      >
        <PhPencilSimple weight="bold" />
      </button>
      <button
        class="w-8 h-8 rounded-xl cursor-pointer flex items-center justify-center bg-red-500 text-red-50"
        @click="removeTodo(item)"
      >
        <PhTrashSimple weight="bold" />
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { Todo } from "@/types/todo";
import { computed, ref } from "vue";

import { useTodosStorage } from "@/stores/todos";
import { storeToRefs } from "pinia";

const todoStore = useTodosStorage();
const { editTodo, removeTodo, toggleTodo } = todoStore;
const { editableTodoId } = storeToRefs(todoStore);

const { item } = defineProps<{
  item: Todo;
}>();

const isCompleted = computed(() => !!item.completedAt);

const isEditMode = ref(false);
const editableTitle = ref("");

const toggleEdit = () => {
  isEditMode.value = !isEditMode.value;
  if (isEditMode.value) {
    editableTodoId.value = item.id;
    editableTitle.value = item.title;
  }
};

const handleEdit = () => {
  editTodo(item.id, editableTitle.value, undefined);
  isEditMode.value = false;
  editableTitle.value = "";
};
</script>

<style></style>
