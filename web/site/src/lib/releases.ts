import data from "@/data/releases.json"

export type Apk = { name: string; size: number; url: string }
export type Release = { tag: string; name: string; prerelease: boolean; publishedAt: string; url: string; apks: Apk[] }

export const repoUrl = `https://github.com/${data.repo}`
export const releasesUrl = `${repoUrl}/releases`
export const releases: Release[] = data.releases
export const latest: Release | undefined = releases[0]

export function formatSize(bytes: number) {
  return `${Math.round(bytes / 1_000_000)} Mo`
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso))
}
