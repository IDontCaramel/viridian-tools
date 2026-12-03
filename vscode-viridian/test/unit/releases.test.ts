import assert from "node:assert/strict";
import { it } from "node:test";
import { findUpdate, isNewerVersion } from "../../src/features/releases.ts";

it("compares stable versions numerically and rejects invalid versions", () => {
  assert.equal(isNewerVersion("0.10.0", "0.9.9"), true);
  for (const version of ["0.1.2", "0.1.1", "0.1.3-beta.1", "garbage", "01.2.3"]) {
    assert.equal(isNewerVersion(version, "0.1.2"), false);
  }
  assert.equal(isNewerVersion("1.0.0", "0.99.99"), true);
});

const release = (version: string, extra = {}) => ({
  tag_name: `vscode-v${version}`, draft: false, prerelease: false,
  assets: [{ name: `vscode-viridian-${version}.vsix` }], ...extra,
});
const requestFor = (data: unknown): typeof fetch => async () => new Response(JSON.stringify(data));

it("finds the newest extension with a VSIX and ignores other releases", async () => {
  const result = await findUpdate("0.1.2", requestFor([
    release("0.2.0"), release("9.0.0", { draft: true }), release("8.0.0", { prerelease: true }),
    release("7.0.0", { assets: [] }), release("6.0.0", { tag_name: "workshop-v6.0.0" }),
    release("0.10.0"), release("0.3.0"), null,
  ]));
  assert.deepEqual(result, { version: "0.10.0", url: "https://github.com/IDontCaramel/viridian-tools/releases/tag/vscode-v0.10.0" });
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
