// Fails if a local blog post points at an image that isn't in /public.
// A missing cover only shows up as a 404 on the live site, so check it before deploy.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const posts = JSON.parse(readFileSync("src/lib/posts.json", "utf8"));
const missing = [];

for (const post of posts) {
  const paths = [post.image, ...(post.html ?? "").matchAll(/src="(\/[^"]+)"/g)].map((m) =>
    Array.isArray(m) ? m[1] : m,
  );
  for (const p of paths) {
    if (p?.startsWith("/") && !existsSync(join("public", decodeURI(p.split("?")[0])))) {
      missing.push(`${post.slug}: ${p}`);
    }
  }
}

if (missing.length) {
  console.error(`Missing post images (${missing.length}):\n  ${missing.join("\n  ")}`);
  process.exit(1);
}
console.log(`All post images found (${posts.length} posts checked).`);
