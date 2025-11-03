<template>
  <div class="fixed top-5 left-5 flex items-center gap-6">
    <RouterLink to="/profile" class="flex items-center gap-2">
      <div
        :class="`bg-${name}-${shade} text-${name}-${contrast}`"
        class="w-12 h-12 rounded-full flex items-center justify-center text-3xl font-extrabold uppercase leading-none"
      >
        <span class="-translate-y-0.5">
          {{ username[0] }}
        </span>
      </div>
      <span class="text-xl font-semibold">{{ username }}</span>
    </RouterLink>
    <button
      class="py-2 px-3 rounded-xl cursor-pointer flex items-center gap-1 justify-center bg-red-400 text-red-50 leading-none ms-auto w-full"
      @click="signOut"
    >
      <PhSignOut weight="bold" size="24" />
      <span class="-translate-y-px font-medium text-lg">Logut</span>
    </button>
  </div>
</template>

<script lang="ts" setup>
import { getRandomTailwindColor } from "@/lib/functions";
import { useSessionStorage } from "@/stores/session";
import { supabase } from "@/supabase";
import { storeToRefs } from "pinia";

const sessionStore = useSessionStorage();
const { username } = storeToRefs(sessionStore);

const { name, shade, contrast } = getRandomTailwindColor();

const signOut = async () => {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  } catch (error) {
    console.error(error);
  }
};
</script>

<style></style>
