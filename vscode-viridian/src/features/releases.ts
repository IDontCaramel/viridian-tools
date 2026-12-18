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

export interface VsixAsset { name: string; downloadUrl: string; size: number }
export interface ExtensionRelease { version: string; url: string; vsix: VsixAsset }

// only a fully uploaded asset at the exact release download url counts, so the updater never fetches from elsewhere
function vsixAsset(release: { tag_name: string; assets?: unknown }, version: string): VsixAsset | undefined {
  if (!Array.isArray(release.assets)) return;
  const name = `vscode-viridian-${version}.vsix`;
  const downloadUrl = `${releasesUrl}/download/${encodeURIComponent(release.tag_name)}/${name}`;
  for (const asset of release.assets) {
    if (!asset || typeof asset !== "object" || asset.name !== name) continue;
    if (asset.state !== "uploaded" || asset.browser_download_url !== downloadUrl) continue;
    if (!Number.isSafeInteger(asset.size) || asset.size <= 0) continue;
    return { name, downloadUrl, size: asset.size };
  }
}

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
    const vsix = vsixAsset(release, version);
    if (!vsix) continue;
    newest = { version, url: `${releasesUrl}/tag/${encodeURIComponent(release.tag_name)}`, vsix };
  }
  return newest;
}

// a vsix is a zip, so anything else is an error page or a broken upload
export async function downloadVsix(vsix: VsixAsset, request: typeof fetch = fetch): Promise<Uint8Array> {
  const response = await request(vsix.downloadUrl, {
    headers: { Accept: "application/octet-stream", "User-Agent": "vscode-viridian" },
    signal: AbortSignal.timeout(120_000),
  });
  if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status} for ${vsix.name}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.length !== vsix.size) throw new Error(`${vsix.name} is ${bytes.length} bytes, GitHub listed ${vsix.size}`);
  if (bytes[0] !== 0x50 || bytes[1] !== 0x4b || bytes[2] !== 0x03 || bytes[3] !== 0x04) throw new Error(`${vsix.name} isn't a VSIX file`);
  return bytes;
}
