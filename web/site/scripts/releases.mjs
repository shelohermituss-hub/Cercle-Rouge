// Récupère les releases publiques (APK) au moment du build : src/data/releases.json.
// En cas d'échec réseau, garde le fichier existant (le site reste construisible hors ligne).
import { writeFileSync } from "node:fs"

const repo = process.env.GITHUB_REPOSITORY || "shelohermituss-hub/Cercle-Rouge"
const out = new URL("../src/data/releases.json", import.meta.url)
const headers = { Accept: "application/vnd.github+json", "User-Agent": "cercle-rouge-site" }
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

try {
  const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=30`, { headers })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const releases = (await res.json())
    .filter((r) => !r.draft)
    .map((r) => ({
      tag: r.tag_name,
      name: r.name || r.tag_name,
      prerelease: r.prerelease,
      publishedAt: r.published_at,
      url: r.html_url,
      apks: r.assets
        .filter((a) => a.name.endsWith(".apk"))
        .map((a) => ({ name: a.name, size: a.size, url: a.browser_download_url })),
    }))
    .filter((r) => r.apks.length > 0)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
  writeFileSync(out, JSON.stringify({ repo, releases }, null, 2) + "\n")
  console.log(`releases.json : ${releases.length} release(s), dernière ${releases[0]?.tag ?? "aucune"}`)
} catch (e) {
  console.warn(`releases.json non mis à jour (${e.message}) : fichier existant conservé.`)
}
