<script setup>
import { ref, toRefs, watchEffect } from "vue";
import { supabase } from "@/supabase";
import { getRandomTailwindColor } from "@/lib/functions";

const prop = defineProps(["path", "username", "uid"]);
const { path, username, uid } = toRefs(prop);

const emit = defineEmits(["upload", "update:path"]);
const uploading = ref(false);
const src = ref("");
const files = ref();

const downloadImage = async () => {
  try {
    const { data, error } = await supabase.storage.from("avatars").download(path.value);

    if (error) throw error;
    src.value = URL.createObjectURL(data);
  } catch (error) {
    console.error("Error downloading image: ", error.message);
  }
};

const uploadAvatar = async (evt) => {
  files.value = evt.target.files;
  try {
    uploading.value = true;
    if (!files.value || files.value.length === 0) {
      throw new Error("You must select an image to upload.");
    }

    const file = files.value[0];
    const fileExt = file.name.split(".").pop();
    const filePath = `${uid.value}.${fileExt}`;

    const { error: uploadError } = await supabase.storage.from("avatars").update(filePath, file, {
      upsert: true,
    });

    if (uploadError) throw uploadError;
    emit("update:path", filePath);
    emit("upload");
  } catch (error) {
    console.error(error.message);
  } finally {
    uploading.value = false;
  }
};

watchEffect(() => {
  if (path.value) downloadImage();
});

const { name, shade, contrast } = getRandomTailwindColor();
</script>

<template>
  <div class="flex flex-col items-center gap-4 mb-6">
    <img
      v-if="src"
      :src="src"
      alt="Avatar"
      class="w-28 h-28 rounded-full border-2 border-stone-500 object-cover"
    />
    <div
      v-else
      :class="`bg-${name}-${shade} text-${name}-${contrast}`"
      class="w-28 h-28 rounded-full flex items-center justify-center text-3xl font-extrabold uppercase leading-none"
    >
      <span class="-translate-y-0.5">
        {{ username[0] }}
      </span>
    </div>

    <div>
      <label
        class="py-4 px-8 rounded-xl cursor-pointer flex items-center gap-1 justify-center bg-amber-600 text-amber-50 leading-none"
        for="single"
      >
        {{ uploading ? "Uploading ..." : "Upload" }}
      </label>
      <input
        style="visibility: hidden; position: absolute"
        type="file"
        id="single"
        accept="image/*"
        @change="uploadAvatar"
        :disabled="uploading"
      />
    </div>
  </div>
</template>
