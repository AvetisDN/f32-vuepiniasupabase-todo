<script setup>
import { useSessionStorage } from "@/stores/session";
import { supabase } from "@/supabase";
import { storeToRefs } from "pinia";
import { onMounted, ref } from "vue";
import Avatar from "./Avatar.vue";

const sessionStore = useSessionStorage();
const { session } = storeToRefs(sessionStore);

const loading = ref(true);
const username = ref("");
const avatar_url = ref("");

onMounted(() => {
  getProfile();
});

async function getProfile() {
  try {
    loading.value = true;
    const { user } = session.value;

    const { data, error, status } = await supabase
      .from("profiles")
      .select(`username, avatar_url`)
      .eq("id", user.id)
      .single();

    if (error && status !== 406) throw error;

    if (data) {
      username.value = data.username;
      avatar_url.value = data.avatar_url;
    }
  } catch (error) {
    console.error(error.message);
  } finally {
    loading.value = false;
  }
}

async function updateProfile() {
  try {
    loading.value = true;
    const { user } = session.value;

    const updates = {
      id: user.id,
      username: username.value,
      avatar_url: avatar_url.value,
      updated_at: new Date(),
    };

    const { error } = await supabase.from("profiles").upsert(updates);

    if (error) throw error;
  } catch (error) {
    console.error(error.message);
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <form class="flex flex-col gap-4" @submit.prevent="updateProfile">
    <Avatar
      v-model:path="avatar_url"
      @upload="updateProfile"
      :username="session.user.user_metadata.username"
      :uid="session.user.id"
    />

    <div class="flex gap-2 items-center">
      <label for="email" class="w-28">Email</label>
      <input
        id="email"
        type="text"
        :value="session.user.email"
        class="text-lg focus:outline outline outline-stone-400 focus:outline-stone-600 dark:outline-stone-800 dark:focus:outline-stone-600 font-medium p-4 rounded-xl leading-none w-full placeholder:opacity-50 disabled:opacity-50"
        disabled
      />
    </div>
    <div class="flex gap-2 items-center">
      <label class="w-28" for="username">Username</label>
      <input
        id="username"
        class="text-lg focus:outline outline outline-stone-400 focus:outline-stone-600 dark:outline-stone-800 dark:focus:outline-stone-600 font-medium p-4 rounded-xl leading-none w-full placeholder:opacity-50"
        type="text"
        v-model="username"
      />
    </div>

    <div>
      <button
        type="submit"
        class="py-4 px-3 rounded-xl cursor-pointer flex items-center gap-1 justify-center bg-green-700 text-green-50 leading-none disabled:opacity-30 disabled:pointer-events-none transition w-full"
        :disabled="loading"
      >
        {{ loading ? "Loading ..." : "Update" }}
      </button>
    </div>
  </form>
</template>
