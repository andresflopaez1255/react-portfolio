import { existsSync } from "node:fs";
import { readFile, rename, writeFile } from "node:fs/promises";

const username = "andresflopaez1255";
const dataFolder = new URL("../src/data/", import.meta.url);
const imageFolder = new URL("../public/images/", import.meta.url);
const snapshot = new URL("github.json", dataFolder);
const repositories = JSON.parse(await readFile(new URL("projects.json", dataFolder), "utf8"))
  .flatMap(({ repository }) => repository ? [repository] : []);
const required = process.argv.includes("--required");

async function request(url, options) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`HTTP ${response.status} · ${new URL(url).pathname}`);
  return response;
}

async function github(path) {
  const response = await request(`https://api.github.com/${path}`, {
    headers: { Accept: "application/vnd.github+json" },
  });
  return response.json();
}

function webUrl(value) {
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

async function writeAtomically(file, content) {
  const pending = new URL(file.href + `.${process.pid}.tmp`);
  await writeFile(pending, content);
  await rename(pending, file);
}

try {
  const [user, ...repos] = await Promise.all([
    github(`users/${username}`),
    ...repositories.map((name) => github(`repos/${username}/${encodeURIComponent(name)}`)),
  ]);

  const avatar = await request(user.avatar_url);
  const imageTypes = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/webp": "webp",
    "image/gif": "gif",
  };
  const extension = imageTypes[avatar.headers.get("content-type")?.split(";")[0]];
  if (!extension) throw new Error("GitHub devolvió un formato de avatar no compatible.");
  const avatarFile = `github-avatar.${extension}`;

  const next = {
    profile: {
      login: user.login,
      url: user.html_url,
      bio: user.bio,
      avatar: `images/${avatarFile}`,
      avatarUrl: user.avatar_url,
    },
    repositories: Object.fromEntries(repos.map((repo, index) => [repositories[index], {
      url: repo.html_url,
      description: repo.description,
      language: repo.language,
      homepage: webUrl(repo.homepage),
    }])),
  };

  await writeAtomically(new URL(avatarFile, imageFolder), new Uint8Array(await avatar.arrayBuffer()));
  await writeAtomically(snapshot, JSON.stringify(next, null, 2) + "\n");
  console.log(`GitHub: @${next.profile.login} · ${repos.length} repositorios.`);
} catch (error) {
  if (required || !existsSync(snapshot)) throw error;
  console.warn(`GitHub: se usará la copia guardada. ${error.message}`);
}
