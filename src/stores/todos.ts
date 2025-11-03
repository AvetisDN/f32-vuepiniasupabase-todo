import type { Todo } from "@/types/todo";
import { defineStore, storeToRefs } from "pinia";
import { ref, watch } from "vue";
import { v4 as uuidv4 } from "uuid";
import { useSessionStorage } from "./session";
import { supabase } from "@/supabase";

const LS_KEY = "vue-todo-items";

const loadFromLocalStorage = (): Todo[] => {
  if (localStorage.getItem(LS_KEY)) {
    return JSON.parse(localStorage.getItem(LS_KEY) || "[]") as Todo[];
  }

  return [];
};

const saveToLocalStorage = (todos: Todo[]): void => {
  localStorage.setItem(LS_KEY, JSON.stringify(todos));
};

export const useTodosStorage = defineStore("todos", () => {
  const todos = ref<Todo[]>([]);
  const todoTitle = ref("");
  const editableTodoId = ref("");

  const sessionStore = useSessionStorage();

  const { session } = storeToRefs(sessionStore);

  watch(todos, (newTodos) => {}, { deep: true });

  const fetchTodos = async () => {
    const { data, error } = await supabase
      .from("todos")
      .select("title, id, description, completedAt")
      .eq("user_id", session.value?.user.id);

    todos.value = data as Todo[];

    if (error) {
      console.error(error);
    }
  };

  fetchTodos();

  const addTodo = async (title: string) => {
    const newTodo: Todo = {
      id: uuidv4(),
      title,
      description: "",
      user_id: session.value?.user.id || "",
    };

    todos.value.push(newTodo);
    todoTitle.value = "";

    const { error } = await supabase.from("todos").insert(newTodo);

    if (error) {
      console.error(error);
    }
  };

  const removeTodo = async (todo: Todo) => {
    todos.value = todos.value.filter((item) => item.id !== todo.id);
    await supabase.from("todos").delete().eq("id", todo.id);
  };

  const toggleTodo = async (todo: Todo) => {
    const foundIndex = todos.value.findIndex((item) => item.id === todo.id);

    if (todos.value[foundIndex] !== undefined) {
      todos.value[foundIndex].completedAt = todos.value[foundIndex]?.completedAt
        ? undefined
        : new Date().toISOString();

      await supabase
        .from("todos")
        .update(todos.value[foundIndex])
        .eq("id", todos.value[foundIndex].id);
    }
  };

  const editTodo = async (
    todoId: string,
    newTitle: string | undefined,
    newDescription: string | undefined
  ) => {
    const editableTodo = todos.value.find((item) => item.id === todoId);

    if (!editableTodo) return;

    editableTodo.title = newTitle ? newTitle : editableTodo.title;
    editableTodo.description = newDescription ? newDescription : editableTodo.description;

    await supabase.from("todos").update(editableTodo).eq("id", editableTodo.id);
  };

  const getTodoById = (todoId: string): Todo | undefined =>
    todos.value.find((item) => item.id === todoId);

  const markAllAsCompleted = async () => {
    for (const item of todos.value) {
      if (!item.completedAt) {
        item.completedAt = new Date().toISOString();
        await supabase.from("todos").update(item).eq("id", item.id);
      }
    }
  };

  const markAllAsIncompleted = async () => {
    for (const item of todos.value) {
      if (item.completedAt) {
        item.completedAt = undefined;
        await supabase.from("todos").update(item).eq("id", item.id);
      }
    }
  };

  const removeCompleted = async () => {
    todos.value = todos.value.filter((item) => !item.completedAt);
    await supabase.from("todos").delete().not("completedAt", "is", null);
  };

  return {
    todos,
    todoTitle,
    editableTodoId,
    addTodo,
    removeTodo,
    toggleTodo,
    editTodo,
    getTodoById,
    markAllAsCompleted,
    markAllAsIncompleted,
    removeCompleted,
  };
});
