<template>
  <form class="flex flex-col gap-4" @submit.prevent="signUp">
    <input
      type="email"
      required
      placeholder="Email"
      class="text-lg focus:outline outline outline-stone-400 focus:outline-stone-600 dark:outline-stone-800 dark:focus:outline-stone-600 font-medium p-4 rounded-xl leading-none w-full placeholder:opacity-50"
      autoComplete="new-password"
      v-model="email"
    />
    <input
      type="text"
      required
      minlength="3"
      placeholder="Username"
      class="text-lg focus:outline outline outline-stone-400 focus:outline-stone-600 dark:outline-stone-800 dark:focus:outline-stone-600 font-medium p-4 rounded-xl leading-none w-full placeholder:opacity-50"
      autoComplete="new-password"
      v-model="username"
    />
    <input
      type="password"
      placeholder="Password"
      class="text-lg focus:outline outline outline-stone-400 focus:outline-stone-600 dark:outline-stone-800 dark:focus:outline-stone-600 font-medium p-4 rounded-xl leading-none w-full placeholder:opacity-50"
      autoComplete="new-password"
      minlength="6"
      required
      v-model="password"
    />
    <button
      class="py-3 px-3 rounded-xl cursor-pointer flex items-center gap-1 justify-center bg-cyan-700 text-cyan-50 leading-none ms-auto w-full"
    >
      <PhUserPlus weight="bold" size="24" />
      <span class="-translate-y-px font-medium text-lg">Sign Up</span>
    </button>
  </form>
</template>

<script lang="ts" setup>
import { supabase } from "@/supabase";
import { ref } from "vue";

const username = ref("");
const email = ref("");
const password = ref("");

const signUp = async () => {
  try {
    const { error } = await supabase.auth.signUp({
      email: email.value,
      password: password.value,
      options: {
        data: {
          username: username.value,
        },
      },
    });

    if (error) throw error;
  } catch (error) {
    console.error(error);
  }
};
</script>

<style></style>
