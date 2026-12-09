import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  // On a hosting build (Netlify or Vercel) the site is useless without the API address,
  // so fail the build with a clear message instead of shipping a site that calls localhost.
  const hosted = process.env.NETLIFY || process.env.VERCEL;
  if (mode === "production" && hosted && !env.VITE_API_URL) {
    throw new Error("VITE_API_URL is not set. Add it in your hosting provider's environment variables (your API address, e.g. https://style-yourself-api.onrender.com).");
  }
  return {
    plugins: [react()],
    server: { port: 5173 },
    preview: { port: 4173 },
  };
});
