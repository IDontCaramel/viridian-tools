import { runTests } from "@vscode/test-electron";
import { fileURLToPath } from "node:url";
import { mkdtemp, rm, cp, writeFile } from "node:fs/promises";
import path from "node:path";
import { zipSync, strToU8 } from "fflate";

const root = fileURLToPath(new URL("../../", import.meta.url));
const temporary = await mkdtemp(path.join(root, "../.it-"));
try {
  const workspace = path.join(temporary, "workspace");
  await cp(path.join(root, "test/fixtures/pack"), path.join(workspace, "pack"), { recursive: true });
  await writeFile(path.join(workspace, "archive.zip"), zipSync({
    "nested/pack.mcmeta": strToU8('{}'),
    "nested/data/zipped/powers/test.json": strToU8('{"type":"apoli:dummy"}'),
    "nested/data/zipped/origins/test.json": strToU8('{"powers":["zipped:test"]}'),
  }));
  // the update test installs this fixture, so extensions go to a throwaway folder instead of the real profile
  const extensions = path.join(temporary, "extensions");
  const vsix = path.join(temporary, "fixture.vsix");
  await writeFile(vsix, zipSync({
    "extension/package.json": strToU8(JSON.stringify({ name: "viridian-update-fixture", publisher: "viridian-test", version: "1.0.0", engines: { vscode: "^1.100.0" } })),
  }));
  await runTests({
    extensionDevelopmentPath: root,
    extensionTestsEnv: { ELECTRON_RUN_AS_NODE: undefined, VIRIDIAN_TEST_VSIX: vsix, VIRIDIAN_TEST_EXTENSIONS: extensions },
    extensionTestsPath: path.join(root, "dist/test/suite.cjs"),
    launchArgs: [workspace, "--disable-extensions", "--disable-extension=github.copilot-chat", "--disable-extension=github.copilot", "--disable-workspace-trust", "--skip-welcome", "--skip-release-notes", `--extensions-dir=${extensions}`, `--user-data-dir=${path.join(temporary, "u")}`],
  });
} finally { await rm(temporary, { recursive: true, force: true }); }
