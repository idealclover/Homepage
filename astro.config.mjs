import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

const siteMode = process.env.SITE_MODE || "moe";
const sites = { moe: "https://icl.moe", cn: "https://idealclover.cn", top: "https://idealclover.top" };
if (!Object.hasOwn(sites, siteMode)) throw new Error(`Unknown SITE_MODE: ${siteMode}`);

export default defineConfig({
  integrations: [tailwind()],
  site: sites[siteMode],
  siteMode,
});
