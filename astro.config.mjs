import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel/static";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

import tailwind from "@astrojs/tailwind";
import { dartLiveDemo } from "./scripts/dev/dart-live-demo.mjs";

// https://astro.build/config
const siteUrl = process.env.SITE_URL || "https://www.sc-oberfuellbach.de/";
const extraImageDomains = (process.env.EXTRA_IMAGE_DOMAINS || "")
  .split(",")
  .map((d) => d.trim())
  .filter(Boolean);

export default defineConfig({
  site: siteUrl,
  server: {
    port: Number(process.env.PORT || 4328),
  },
  image: {
    domains: ["cms.dart.ingomc.de", ...extraImageDomains],
  },
  integrations: [mdx(), sitemap(), tailwind()],
  vite: {
    plugins: process.env.PUBLIC_DART_LIVE_DEMO === "1" ? [dartLiveDemo()] : [],
  },
  build: {
    // Das CSS ist klein (~18 KB brotli) – inline im HTML spart mobil den
    // render-blockierenden Extra-Request (~120–150 ms bis zum ersten Inhalt).
    inlineStylesheets: "always",
  },
  output: "static",
  adapter: vercel({
    webAnalytics: { enabled: true },
    // Speed Insights wird über <SpeedInsights /> in src/layouts/App.astro eingebunden.
    // Die Adapter-Option zusätzlich zu aktivieren lädt ein zweites Skript, das auf jeder
    // Seite "[Speed Insights] VERCEL_ANALYTICS_ID not found" in die Konsole schreibt.
  }),
});
