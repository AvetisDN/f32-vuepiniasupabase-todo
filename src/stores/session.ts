import type { Session } from "@supabase/supabase-js";
import { defineStore } from "pinia";
import { ref, watch } from "vue";

export const useSessionStorage = defineStore("session", () => {
  const session = ref<Session | null>(null);
  const username = ref("");

  watch(session, () => {
    if (session) {
      username.value = session.value?.user.user_metadata.username;
    } else {
      username.value = "";
    }
  });

  return {
    session,
    username,
  };
});
