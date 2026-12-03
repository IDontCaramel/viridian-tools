const repository = "IDontCaramel/viridian-tools";
export const releasesUrl = `https://github.com/${repository}/releases`;

function versionParts(version: string): number[] | undefined {
  if (!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version)) return;
  const parts = version.split(".").map(Number);
  return parts.every(Number.isSafeInteger) ? parts : undefined;
}

export function isNewerVersion(candidate: string, installed: string): boolean {
  const next = versionParts(candidate), current = versionParts(installed);
  if (!next || !current) return false;
  for (let i = 0; i < 3; i++) {
    if (next[i] !== current[i]) return next[i]! > current[i]!;
  }
  return false;
}

export interface ExtensionRelease { version: string; url: string }

export async function findUpdate(installed: string, request: typeof fetch = fetch): Promise<ExtensionRelease | undefined> {
  // list releases because the repository also contains the workshop
  const response = await request(`https://api.github.com/repos/${repository}/releases?per_page=100`, {
    headers: { Accept: "application/vnd.github+json", "User-Agent": "vscode-viridian" },
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`);
  const releases: unknown = await response.json();
  if (!Array.isArray(releases)) throw new Error("GitHub returned an invalid release list");
  let newest: ExtensionRelease | undefined;
  for (const release of releases) {
    if (!release || typeof release !== "object" || release.draft !== false || release.prerelease !== false) continue;
    if (typeof release.tag_name !== "string" || !release.tag_name.startsWith("vscode-v")) continue;
    const version = release.tag_name.slice("vscode-v".length);
    if (!isNewerVersion(version, newest?.version ?? installed)) continue;
    if (!Array.isArray(release.assets) || !release.assets.some((asset: unknown) =>
      asset !== null && typeof asset === "object" && "name" in asset && asset.name === `vscode-viridian-${version}.vsix`)) continue;
    newest = { version, url: `${releasesUrl}/tag/${encodeURIComponent(release.tag_name)}` };
  }
  return newest;
}
