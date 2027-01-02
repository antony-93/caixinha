import { fileURLToPath } from "node:url"
import babel from "@rolldown/plugin-babel"
import react, { reactCompilerPreset } from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { VitePWA, type VitePWAOptions } from "vite-plugin-pwa"

const PWA_CONFIG: Partial<VitePWAOptions> = {
    registerType: "autoUpdate",
    workbox: {
        globPatterns: ["**/*.{js,css,html,woff2}"]
    },
    devOptions: {
        enabled: true
    },
    manifest: {
        name: "Caixinha",
        short_name: "Caixinha",
        lang: "pt-BR",
        display: "standalone",
        theme_color: "#FAFAFA",
        background_color: "#FAFAFA",
        icons: [
            {
                src: "icons/icon-192.png",
                sizes: "192x192",
                type: "image/png"
            },
            {
                src: "icons/icon-512.png",
                sizes: "512x512",
                type: "image/png"
            },
            {
                src: "icons/icon-512.png",
                sizes: "512x512",
                type: "image/png",
                purpose: "maskable"
            }
        ]
    }
}

export default defineConfig({
    plugins: [
        react(),
        babel({ presets: [reactCompilerPreset()] }),
        VitePWA(PWA_CONFIG)
    ],
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url))
        }
    }
})