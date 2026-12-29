import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "@fontsource-variable/inter"
import "@/presentation/styles/global.css"
import { App } from "@/presentation/App"

const root = document.getElementById("root")

if (!root) throw new Error("Elemento #root não encontrado")

createRoot(root).render(
    <StrictMode>
        <App />
    </StrictMode>
)
