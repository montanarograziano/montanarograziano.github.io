import { defineConfig, fontProviders } from "astro/config";
import { SITE_URL } from "./src/data/config";

const latin = (family, weight, style = "normal") => ({
  src: [`@fontsource/${family}/files/${family}-latin-${weight}-${style}.woff2`],
  weight,
  style,
});

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Source Sans 3",
      cssVariable: "--font-sans",
      fallbacks: ["system-ui", "sans-serif"],
      options: { variants: [latin("source-sans-3", 400), latin("source-sans-3", 600)] },
    },
    {
      provider: fontProviders.local(),
      name: "Source Serif 4",
      cssVariable: "--font-serif",
      fallbacks: ["Georgia", "serif"],
      options: {
        variants: [
          latin("source-serif-4", 400),
          latin("source-serif-4", 400, "italic"),
          latin("source-serif-4", 600),
        ],
      },
    },
  ],
  markdown: {
    syntaxHighlight: "shiki",
    shikiConfig: {
      theme: "nord",
      wrap: false,
    },
  },
});
