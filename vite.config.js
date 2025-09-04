import { defineConfig } from "vite";
import laravel from "laravel-vite-plugin";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [
        laravel({
            // The input should be an array of all the main entry points for your application.
            input: ["resources/js/app.jsx", "resources/js/Pages/TipLine.jsx"],
            refresh: true,
        }),
        react(),
    ],
});
