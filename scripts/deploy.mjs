// Uploads the contents of dist/ to the cPanel host over FTPS.
// Credentials come from .env.deploy.local (gitignored). See .env.deploy.example.
//
// Usage: npm run deploy          (builds, then uploads)
//        npm run deploy -- --dry (lists what would be uploaded/removed, no changes)

import { Client } from "basic-ftp";
import { readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, posix } from "node:path";

const DIST = "dist";
const dryRun = process.argv.includes("--dry");

const {
  FTP_HOST,
  FTP_USER,
  FTP_PASSWORD,
  FTP_PORT = "21",
  FTP_REMOTE_DIR = "/public_html",
  FTP_SECURE = "true",
} = process.env;

for (const [name, value] of Object.entries({ FTP_HOST, FTP_USER, FTP_PASSWORD })) {
  if (!value) {
    console.error(`Missing ${name}. Copy .env.deploy.example to .env.deploy.local and fill it in.`);
    process.exit(1);
  }
}
if (!existsSync(join(DIST, "index.html"))) {
  console.error("dist/index.html not found. Run `npm run build` first.");
  process.exit(1);
}

// Files we never upload.
const SKIP = new Set([".DS_Store", "Archive.zip"]);

function listLocal(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...listLocal(full));
    else out.push(relative(DIST, full).split("\\").join("/"));
  }
  return out;
}

const localFiles = listLocal(DIST);
const client = new Client(30_000);

try {
  await client.access({
    host: FTP_HOST,
    port: Number(FTP_PORT),
    user: FTP_USER,
    password: FTP_PASSWORD,
    secure: FTP_SECURE !== "false",
    // Shared cPanel hosts often present a certificate for the server's own hostname,
    // not your domain. Set FTP_ALLOW_SELF_SIGNED=true if the TLS handshake fails.
    secureOptions: { rejectUnauthorized: process.env.FTP_ALLOW_SELF_SIGNED !== "true" },
  });
  console.log(`Connected to ${FTP_HOST}. Deploying to ${FTP_REMOTE_DIR}${dryRun ? " (dry run)" : ""}`);

  // Upload every built file, overwriting what's there.
  for (const file of localFiles) {
    const remotePath = posix.join(FTP_REMOTE_DIR, file);
    console.log(`  ↑ ${file}`);
    if (dryRun) continue;
    await client.ensureDir(posix.dirname(remotePath));
    await client.uploadFrom(join(DIST, file), remotePath);
  }

  // Vite gives assets hashed names, so each build leaves old ones behind.
  // Remove files in remote assets/ that this build no longer produces.
  // Only assets/ is cleaned: everything else in public_html is left alone.
  const remoteAssetsDir = posix.join(FTP_REMOTE_DIR, "assets");
  const keep = new Set(localFiles.filter((f) => f.startsWith("assets/")).map((f) => f.slice(7)));
  let remoteAssets = [];
  try {
    remoteAssets = await client.list(remoteAssetsDir);
  } catch {
    // assets/ didn't exist before this deploy (only possible in a dry run).
  }
  for (const entry of remoteAssets) {
    if (entry.isFile && !keep.has(entry.name)) {
      console.log(`  ✕ assets/${entry.name}`);
      if (!dryRun) await client.remove(posix.join(remoteAssetsDir, entry.name));
    }
  }

  console.log(dryRun ? "Dry run complete." : "Deploy complete.");
} catch (err) {
  console.error("Deploy failed:", err.message ?? err);
  process.exitCode = 1;
} finally {
  client.close();
}
