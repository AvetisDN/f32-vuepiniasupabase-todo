<template>
  <form class="flex flex-col gap-4" @submit.prevent="signIn">
    <input
      type="text"
      placeholder="Email"
      class="text-lg focus:outline outline outline-stone-400 focus:outline-stone-600 dark:outline-stone-800 dark:focus:outline-stone-600 font-medium p-4 rounded-xl leading-none w-full placeholder:opacity-50"
      v-model="email"
    />
    <input
      type="password"
      placeholder="Password"
      class="text-lg focus:outline outline outline-stone-400 focus:outline-stone-600 dark:outline-stone-800 dark:focus:outline-stone-600 font-medium p-4 rounded-xl leading-none w-full placeholder:opacity-50"
      v-model="password"
    />
    <button
      class="py-3 px-3 rounded-xl cursor-pointer flex items-center gap-1 justify-center bg-green-700 text-green-50 leading-none ms-auto w-full"
    >
      <PhSignIn weight="bold" size="24" />
      <span class="-translate-y-px font-medium text-lg">Sign In</span>
    </button>
  </form>
</template>

<script lang="ts" setup>
import { supabase } from "@/supabase";
import { ref } from "vue";

const email = ref("");
const password = ref("");

const signIn = async () => {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.value,
      password: password.value,
    });
    if (error) throw error;
  } catch (error) {
    console.error(error);
  }
};
</script>

<style></style>
