import { resolve } from "node:path";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "./",
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        orders: resolve(__dirname, "orders.html"),
        catalog: resolve(__dirname, "catalog.html"),
        uiKit: resolve(__dirname, "ui-kit.html"),
      },
    },
  },
});
