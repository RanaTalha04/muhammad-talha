import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { SITE_URL } from "./src/data/url";

/** Replaces %SITE_URL% in index.html with the one site origin from src/data/url.ts. */
const siteUrl = () => ({
  name: "site-url",
  transformIndexHtml: (html: string) => html.replaceAll("%SITE_URL%", SITE_URL),
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), siteUrl(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
