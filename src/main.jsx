import "./design-system/react-global.js"; // must run before the bundle
import "./design-system/bundle.js";
import "./design-system/tokens.css";
import "./design-system/bundle.css";
import "./site.css";

import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";
import App from "./App.jsx";

// The single-file share copy is opened straight from disk, so it routes with #/paths.
const Router = import.meta.env.MODE === "share" ? HashRouter : BrowserRouter;

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Router>
      <App />
    </Router>
  </React.StrictMode>
);
