import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { consoleEgg } from "./lib/consoleEgg.js";
import { trackCompany } from "./lib/trackCompany.js";
import { trackVisit } from "./lib/trackVisit.js";
import { loadVercelAnalytics } from "./lib/vercelAnalytics.js";
import "./styles.css";

// Same order as the old main.js. Outside React so StrictMode can't run them twice.
trackCompany();
loadVercelAnalytics();
consoleEgg();
trackVisit();

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
    </StrictMode>
);
