import assert from "node:assert/strict";
import { it } from "node:test";
import { downloadVsix, findUpdate, isNewerVersion } from "../../src/features/releases.ts";

it("compares stable versions numerically and rejects invalid versions", () => {
  assert.equal(isNewerVersion("0.10.0", "0.9.9"), true);
  for (const version of ["0.1.2", "0.1.1", "0.1.3-beta.1", "garbage", "01.2.3"]) {
    assert.equal(isNewerVersion(version, "0.1.2"), false);
  }
  assert.equal(isNewerVersion("1.0.0", "0.99.99"), true);
});

const downloadUrl = (version: string) =>
  `https://github.com/IDontCaramel/viridian-tools/releases/download/vscode-v${version}/vscode-viridian-${version}.vsix`;
const asset = (version: string, extra = {}) => ({
  name: `vscode-viridian-${version}.vsix`, state: "uploaded", size: 4, browser_download_url: downloadUrl(version), ...extra,
});
const release = (version: string, extra = {}) => ({
  tag_name: `vscode-v${version}`, draft: false, prerelease: false, assets: [asset(version)], ...extra,
});
const requestFor = (data: unknown): typeof fetch => async () => new Response(JSON.stringify(data));

it("finds the newest extension with a VSIX and ignores other releases", async () => {
  const result = await findUpdate("0.1.2", requestFor([
    release("0.2.0"), release("9.0.0", { draft: true }), release("8.0.0", { prerelease: true }),
    release("7.0.0", { assets: [] }), release("6.0.0", { tag_name: "workshop-v6.0.0" }),
    release("0.10.0"), release("0.3.0"), null,
  ]));
  assert.deepEqual(result, {
    version: "0.10.0",
    url: "https://github.com/IDontCaramel/viridian-tools/releases/tag/vscode-v0.10.0",
    vsix: { name: "vscode-viridian-0.10.0.vsix", downloadUrl: downloadUrl("0.10.0"), size: 4 },
  });
});

it("only offers a fully uploaded VSIX at the release's own download url", async () => {
  const broken = [
    { name: "vscode-viridian-0.9.0.vsix.sha256" }, { state: "open" }, { size: 0 }, { size: "4" },
    { browser_download_url: "https://example.com/vscode-viridian-0.9.0.vsix" },
    { browser_download_url: downloadUrl("0.8.0") },
  ];
  for (const extra of broken) {
    assert.equal(await findUpdate("0.1.2", requestFor([release("0.9.0", { assets: [asset("0.9.0", extra)] })])), undefined, JSON.stringify(extra));
  }
  const fallback = await findUpdate("0.1.2", requestFor([release("0.9.0", { assets: [asset("0.9.0", { state: "open" }), asset("0.9.0", { size: 7 })] })]));
  assert.equal(fallback?.vsix.size, 7);
});

it("does not offer an equal or older release", async () => {
  assert.equal(await findUpdate("0.1.2", requestFor([release("0.1.2"), release("0.1.1")])), undefined);
  assert.equal(await findUpdate("0.1.2", requestFor([])), undefined);
});

it("reports failed requests and malformed responses", async () => {
  await assert.rejects(findUpdate("0.1.2", async () => new Response("", { status: 403 })), /HTTP 403/);
  await assert.rejects(findUpdate("0.1.2", requestFor({})), /invalid release list/);
  await assert.rejects(findUpdate("0.1.2", async () => { throw new Error("offline"); }), /offline/);
});

const vsix = { name: "vscode-viridian-0.2.0.vsix", downloadUrl: downloadUrl("0.2.0"), size: 4 };
const zip = new Uint8Array([0x50, 0x4b, 0x03, 0x04]);

it("downloads the VSIX from its release url", async () => {
  const urls: string[] = [];
  const bytes = await downloadVsix(vsix, async url => { urls.push(String(url)); return new Response(zip); });
  assert.deepEqual([...bytes], [...zip]);
  assert.deepEqual(urls, [downloadUrl("0.2.0")]);
});

it("refuses failed, truncated and non-VSIX downloads", async () => {
  await assert.rejects(downloadVsix(vsix, async () => new Response("missing", { status: 404 })), /HTTP 404/);
  await assert.rejects(downloadVsix(vsix, async () => new Response(zip.slice(0, 3))), /3 bytes, GitHub listed 4/);
  await assert.rejects(downloadVsix(vsix, async () => new Response("<htm")), /isn't a VSIX/);
  await assert.rejects(downloadVsix(vsix, async () => { throw new Error("offline"); }), /offline/);
});
