// Render frontpage.html to entry.png at exactly 1024x1024 using the
// Playwright-bundled headless Chromium shell. No network is used: the
// page is local, the fonts are system fonts, and nothing is downloaded.
import { execFileSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const page = path.join(here, "frontpage.html");
const out = path.join(here, "entry.png");

const shell =
  process.env.HOME +
  "/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";

if (!existsSync(shell)) {
  console.error("headless shell not found at " + shell);
  process.exit(1);
}

execFileSync(
  shell,
  [
    "--headless",
    "--disable-gpu",
    "--no-sandbox",
    "--hide-scrollbars",
    "--window-size=1024,1024",
    "--screenshot=" + out,
    "file://" + page,
  ],
  { stdio: "inherit" }
);

const size = statSync(out).size;
console.log("wrote " + out + " (" + size + " bytes)");
if (size > 1048576) {
  console.error("entry.png is over the 1 MiB limit");
  process.exit(1);
}
