import fs from "fs";
import path from "path";
import { createHash } from "node:crypto";
import config from "../astro.config.mjs";

const mode = config.siteMode;
const indexHtmlPath = path.resolve("./dist/index.html");
let updatedIndexHtml = fs.readFileSync(indexHtmlPath, "utf-8");

// change gtag by mode
const gtags = {
  moe: "EPS8XLSB6V",
  cn: "W8NZX8HDXQ",
  top: "K3RTHCN381",
};

updatedIndexHtml = updatedIndexHtml.replaceAll(gtags["moe"], gtags[mode]);

updatedIndexHtml = updatedIndexHtml.replaceAll("\n", "")

fs.writeFileSync(indexHtmlPath, updatedIndexHtml, "utf-8");

if (mode === "top") {
  const revision = createHash("sha256").update(updatedIndexHtml).digest("hex").slice(0, 16);
  const worker = fs.readFileSync("./build/sw.js", "utf8");
  fs.writeFileSync("./dist/sw.js", worker.replace("__HOME_REVISION__", revision));
}
