/* global process */

import { resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { resolveSelfHostRoot } from "./self-host-source.mjs";

const npmCli = process.env.npm_execpath;
const command = npmCli ? process.execPath : "npm";
const args = npmCli ? [npmCli, "run", "dev:web"] : ["run", "dev:web"];
const result = spawnSync(command, args, {
  cwd: resolve(resolveSelfHostRoot(), "frontend"),
  env: process.env,
  stdio: "inherit"
});

if (result.error) {
  throw result.error;
}
process.exit(result.status ?? 1);
