import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";

import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
	base: process.env.VITE_BASE_PATH || "/",
	plugins: [
		vue(), 
		//vueDevTools(),
		tailwindcss()
	],
	resolve: {
		alias: {
			"@": fileURLToPath(new URL("./src", import.meta.url)),
		},
	},
	server: {
		port: 80,
		host: "0.0.0.0",
	},
	preview: {
		port: 45,
		host: "0.0.0.0",
	},

	build: {
		ssr: false,
		cssMinify: true,
	},
}));
