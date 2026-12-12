// @ts-check
import { defineConfig, fontProviders, envField } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { unified } from "@astrojs/markdown-remark";
import rehypeExternalLinks from "rehype-external-links";
import { rehypeImageCaptions } from "./src/lib/rehypeImageCaptions";
import icon from "@dallay/astro-icon";

import vercel from "@astrojs/vercel";

// https://astro.build/config
export default defineConfig({
  site: "https://shahabas.vercel.app",
  vite: {
    plugins: [tailwindcss()],
  },

  env: {
    schema: {
      RESEND_API_KEY: envField.string({ context: "server", access: "secret" }),
      TO_EMAIL: envField.string({ context: "server", access: "secret" }),
    },
  },

  integrations: [icon()],

  fonts: [
    {
      name: "Cormorant Garamond",
      cssVariable: "--font-heading",
      provider: fontProviders.google(),
      weights: ["600"],
      styles: ["normal"],
    },
    {
      name: "Recursive",
      cssVariable: "--font-body",
      provider: fontProviders.google(),
      styles: ["normal"],
      weights: ["300 900"],
    },
  ],

  markdown: {
    shikiConfig: {
      theme: "vitesse-dark",
    },
    processor: unified({
      rehypePlugins: [
        rehypeImageCaptions,
        [
          rehypeExternalLinks,
          { target: "_blank", rel: ["nofollow", "noopener", "noreferrer"] },
        ],
      ],
    }),
  },

  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },

  output: "static",
  adapter: vercel(),
});
