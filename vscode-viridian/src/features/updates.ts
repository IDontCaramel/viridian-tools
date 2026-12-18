import { randomUUID } from "node:crypto";
import * as vscode from "vscode";
import { downloadVsix, findUpdate, type ExtensionRelease } from "./releases.ts";

const day = 24 * 60 * 60 * 1000;

// the install command only takes file or vscode-remote uris, so the vsix is downloaded first
export async function installRelease(release: ExtensionRelease, storage: vscode.Uri, request: typeof fetch = fetch): Promise<void> {
  // one folder per attempt so two windows updating at once never delete each other's file
  const folder = vscode.Uri.joinPath(storage, "updates", randomUUID());
  const file = vscode.Uri.joinPath(folder, release.vsix.name);
  try {
    await vscode.workspace.fs.writeFile(file, await downloadVsix(release.vsix, request));
    await vscode.commands.executeCommand("workbench.extensions.installExtension", file);
  } finally {
    await vscode.workspace.fs.delete(folder, { recursive: true, useTrash: false }).then(undefined, () => undefined);
  }
}

export function registerUpdateChecker(context: vscode.ExtensionContext, output: vscode.OutputChannel): void {
  let checking = false;
  let disposed = false;
  const enabled = () => vscode.workspace.getConfiguration("viridian").get("updates.checkAutomatically", true);
  const openRelease = (release: ExtensionRelease) => vscode.env.openExternal(vscode.Uri.parse(release.url));
  async function update(release: ExtensionRelease): Promise<void> {
    try {
      await vscode.window.withProgress(
        { location: vscode.ProgressLocation.Notification, title: `Viridian: Installing ${release.version}...` },
        () => installRelease(release, context.globalStorageUri),
      );
    } catch (error) {
      output.appendLine(`Installing ${release.version} failed: ${error}`);
      if (disposed) return;
      const choice = await vscode.window.showErrorMessage(
        `Viridian: Couldn't install ${release.version}. See the Viridian output channel for details, or install the VSIX from the release.`,
        "Open Release",
      );
      if (choice === "Open Release") await openRelease(release);
      return;
    }
    if (disposed) return;
    const choice = await vscode.window.showInformationMessage(
      `Viridian ${release.version} is installed. Reload the window to use it.`, "Reload Window",
    );
    if (choice === "Reload Window") await vscode.commands.executeCommand("workbench.action.reloadWindow");
  }
  async function check(manual = false): Promise<void> {
    if (checking || disposed || (!manual && !enabled())) return;
    const lastCheck = context.globalState.get<number>("updates.lastCheck", 0);
    if (!manual && Date.now() - lastCheck < day) return;
    checking = true;
    try {
      await context.globalState.update("updates.lastCheck", Date.now());
      const release = await findUpdate(context.extension.packageJSON.version);
      if (disposed || (!manual && !enabled())) return;
      if (!release) {
        if (manual) await vscode.window.showInformationMessage("Viridian: No newer extension release is available on GitHub.");
        return;
      }
      if (!manual && context.globalState.get<string>("updates.notifiedVersion") === release.version) return;
      await context.globalState.update("updates.notifiedVersion", release.version);
      const choice = await vscode.window.showInformationMessage(
        `Viridian ${release.version} is available on GitHub.`,
        "Update Now", "Open Release", "Disable Update Notifications",
      );
      if (choice === "Update Now") await update(release);
      if (choice === "Open Release") await openRelease(release);
      if (choice === "Disable Update Notifications") await vscode.workspace.getConfiguration("viridian").update("updates.checkAutomatically", false, vscode.ConfigurationTarget.Global);
    } catch (error) {
      output.appendLine(`Update check failed: ${error}`);
      if (manual && !disposed) await vscode.window.showWarningMessage("Viridian: Could not check GitHub for updates. See the Viridian output channel for details.");
    } finally { checking = false; }
  }
  const timer = setInterval(() => { void check(); }, day);
  context.subscriptions.push(
    vscode.commands.registerCommand("viridian.checkForUpdates", () => check(true)),
    vscode.workspace.onDidChangeConfiguration(event => {
      if (event.affectsConfiguration("viridian.updates.checkAutomatically")) void check();
    }),
    { dispose() { disposed = true; clearInterval(timer); } },
  );
  void check();
}
