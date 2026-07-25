/* global process */

import { cpSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { desktopRoot, resolveSelfHostRoot } from "./self-host-source.mjs";

const selfHostRoot = resolveSelfHostRoot();
const frontendRoot = resolve(selfHostRoot, "frontend");
const desktopPackage = JSON.parse(
  readFileSync(resolve(desktopRoot, "package.json"), "utf8")
);

const npmCli = process.env.npm_execpath;
const command = npmCli ? process.execPath : "npm";
const args = npmCli ? [npmCli, "run", "build:web"] : ["run", "build:web"];
const result = spawnSync(command, args, {
  cwd: frontendRoot,
  env: {
    ...process.env,
    NEXT_PUBLIC_APP_VERSION:
      process.env.NEXT_PUBLIC_APP_VERSION ?? desktopPackage.version,
    NEXT_PUBLIC_RELEASE_CHANNEL:
      process.env.NEXT_PUBLIC_RELEASE_CHANNEL ??
      process.env.WEBTUI_RELEASE_CHANNEL ??
      "stable",
    TAURI_BUILD: "1"
  },
  stdio: "inherit"
});

if (result.error) {
  throw result.error;
}
if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

const source = resolve(frontendRoot, "apps/web/out");
const destination = resolve(desktopRoot, "web-dist");
rmSync(destination, { force: true, recursive: true });
mkdirSync(destination, { recursive: true });
cpSync(source, destination, { recursive: true });
