import type { Theme } from "@/types/theme";
import { defineStore } from "pinia";
import { ref, watch } from "vue";

const LS_KEY = "vue-todo-theme";

const getInitialTheme = (): Theme => {
  if (localStorage.getItem(LS_KEY)) {
    return localStorage.getItem(LS_KEY) as Theme;
  }
  if (window.matchMedia("(prefers-color-scheme: dark)")) {
    return "dark";
  }

  return "light";
};

const saveToLocalStorage = (theme: Theme) => {
  localStorage.setItem(LS_KEY, theme);
};

export const useThemeStore = defineStore("theme", () => {
  const theme = ref<Theme>(getInitialTheme());

  watch(theme, (newTheme) => saveToLocalStorage(newTheme), { deep: true });

  const toggleTheme = () => {
    theme.value = theme.value === "light" ? "dark" : "light";
  };

  return { theme, toggleTheme };
});
