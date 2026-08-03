import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
export const desktopRoot = resolve(scriptDir, "..");

export function resolveSelfHostRoot() {
  const candidates = [
    process.env.WEBTUI_SELF_HOST_DIR,
    resolve(desktopRoot, "../webtui-chat-self-host"),
    resolve(desktopRoot, "../.."),
    resolve(desktopRoot, "../../webtui-chat-self-host")
  ].filter(Boolean);

  for (const candidate of candidates) {
    const root = resolve(candidate);
    if (existsSync(resolve(root, "frontend/package.json"))) {
      return root;
    }
  }

  throw new Error(
    "Không tìm thấy source self-host. Đặt WEBTUI_SELF_HOST_DIR trỏ tới repository chứa frontend/package.json."
  );
}
