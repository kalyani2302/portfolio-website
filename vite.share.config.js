// Builds a single self-contained HTML file for sharing (npm run build:share).
// Everything — scripts, styles and fonts — is packed into share/Karwaan-preview.html,
// which opens by double-click with no server. Futura is left out (not licensed to
// pass on), so headings fall back to Jost.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

const dropFutura = {
  name: "drop-futura",
  enforce: "pre",
  transform(code, id) {
    if (!id.endsWith("tokens.css")) return null;
    return code.replace(/^@font-face \{ font-family: "Futura";.*$/gm, "");
  },
};

export default defineConfig({
  mode: "share",
  plugins: [dropFutura, react(), viteSingleFile()],
  build: {
    outDir: "share",
    emptyOutDir: true,
  },
});
