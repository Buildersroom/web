import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles/global.css";
import App from "./App";

const root = document.getElementById("root")!;
const app = (
    <StrictMode>
        <App />
    </StrictMode>
);
// Request forms can depend on query parameters that aren't present at build time.
if (root.dataset.page === (location.pathname.replace(/\/$/, "") || "/") && !location.search) {
    hydrateRoot(root, app);
} else {
    createRoot(root).render(app);
}
