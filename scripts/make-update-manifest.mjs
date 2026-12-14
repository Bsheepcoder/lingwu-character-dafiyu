#!/usr/bin/env node
/**
 * 为 Release 生成 homeport-update/1 更新清单与发布说明。
 *
 * 用法：node scripts/make-update-manifest.mjs <version> <tag> [notes...]
 * 需要先打好 dist/dafiyu-<version>.petpkg。
 * 仓库地址由 GITHUB_REPOSITORY 提供（默认 Bsheepcoder/lingwu-character-dafiyu）。
 */
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

const [version, tag, ...noteArgs] = process.argv.slice(2);
if (!version || !tag) {
  console.error("用法：node scripts/make-update-manifest.mjs <version> <tag> [notes...]");
  process.exit(2);
}

const repo = process.env.GITHUB_REPOSITORY || "Bsheepcoder/lingwu-character-dafiyu";
const pack = JSON.parse(await readFile("states.json", "utf8"));
if (pack.id !== "dafiyu") throw new Error(`states.json 的 id 不是 dafiyu：${pack.id}`);
if (pack.version !== version) {
  throw new Error(`states.json 的 version（${pack.version}）与参数（${version}）不一致`);
}

const assetName = `${pack.id}-${version}.petpkg`;
const bytes = await readFile(`dist/${assetName}`);
const sha256 = createHash("sha256").update(bytes).digest("hex");
const releasedAt = process.env.RELEASE_DATE || new Date().toISOString().slice(0, 10);

const update = {
  schema: "homeport-update/1",
  id: pack.id,
  version,
  channel: pack.channel ?? "stable",
  releasedAt,
  notes: noteArgs.length ? noteArgs : [`大肥鱼角色包 v${version}`],
  asset: {
    url: `https://github.com/${repo}/releases/download/${tag}/${assetName}`,
    size: bytes.length,
    sha256,
  },
};

await writeFile("dist/dafiyu.update.json", JSON.stringify(update, null, 2) + "\n", "utf8");

const notes = [
  `# 大肥鱼角色包 v${version}`,
  "",
  ...update.notes.map((n) => `- ${n}`),
  "",
  "| 资产 | 文件 |",
  "|---|---|",
  `| 角色包 | \`${assetName}\` |`,
  "| 更新清单 | \`dafiyu.update.json\` |",
  "",
  `sha256：\`${sha256}\`（${bytes.length} 字节）`,
  "",
].join("\n");
await writeFile("dist/release-notes.md", notes, "utf8");

console.log(`已生成 dist/dafiyu.update.json（sha256 ${sha256}，${bytes.length} 字节）`);
