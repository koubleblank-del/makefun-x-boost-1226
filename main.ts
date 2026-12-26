// Copy this round's quote-post links where the grader expects them.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postsFile = join(botDir, "POSTS.json");
const data = JSON.parse(readFileSync(postsFile, "utf8")) as { posts?: unknown };

if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("POSTS.json must list between one and four posts");
}
const seen = new Set<string>();
for (const post of data.posts) {
  if (typeof post !== "string" || !/^https:\/\/x\.com\/BlankKouble\/status\/\d+$/.test(post)) {
    throw new Error(`bad post url: ${String(post)}`);
  }
  const statusId = post.slice(post.lastIndexOf("/") + 1);
  if (seen.has(statusId)) throw new Error(`duplicate post id: ${statusId}`);
  seen.add(statusId);
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(postsFile, join(outputDir, "POSTS.json"));
console.log(`wrote ${data.posts.length} post links`);
