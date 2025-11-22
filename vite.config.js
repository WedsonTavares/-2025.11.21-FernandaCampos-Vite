import { defineConfig } from "vite";
import includeHTML from "vite-plugin-include-html";

export default defineConfig({
  plugins: [
    includeHTML({
      root: "./src"
    })
  ],
});
