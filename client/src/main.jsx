import React from "react";
import { hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css"; // Tailwind CSS

hydrateRoot(document.getElementById("root"),
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
