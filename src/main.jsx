import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { LanguageProvider } from "./i18n/LanguageProvider.jsx";
import { installAnchorScroll, scrollToInitialHash } from "./lib/anchorScroll.js";
import { consoleEgg } from "./lib/consoleEgg.js";
import { trackCompany } from "./lib/trackCompany.js";
import { trackVisit } from "./lib/trackVisit.js";
import { loadVercelAnalytics } from "./lib/vercelAnalytics.js";
import "./index.css";

// Same order as the old main.js. Outside React so StrictMode can't run them twice.
trackCompany();
loadVercelAnalytics();
consoleEgg();
trackVisit();
installAnchorScroll();

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <LanguageProvider>
            <App />
        </LanguageProvider>
    </StrictMode>
);
scrollToInitialHash();
