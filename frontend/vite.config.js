import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// ES module ortaminda proje kokunu bulmak icin dosya yolu olusturur.
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));

// React, Tailwind ve shadcn/ui icin gerekli Vite eklenti ve import ayarlarini tanimlar.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(currentDirectory, "./src")
    }
  }
});
