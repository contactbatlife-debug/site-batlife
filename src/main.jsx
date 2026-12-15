import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

// L'identifiant public Umami est intégré au code ; la variable de build peut le remplacer.
const umamiWebsiteId = (
  import.meta.env.VITE_UMAMI_WEBSITE_ID || "f82d53dc-a56c-4818-ab02-e7ae15f8016b"
).trim();

if (umamiWebsiteId) {
  const script = document.createElement("script");
  script.defer = true;
  script.src = "https://cloud.umami.is/script.js";
  script.dataset.websiteId = umamiWebsiteId;
  document.head.appendChild(script);
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);