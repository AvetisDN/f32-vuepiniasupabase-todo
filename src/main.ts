import { createApp } from "vue";
import { createPinia } from "pinia";
import "./css/main.css";
import PhosphorIcons from "@phosphor-icons/vue";

import App from "./App.vue";
import router from "./router";

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(PhosphorIcons);

app.directive("focus", {
  mounted(el) {
    el.focus();
  },
});

app.mount("#app");
