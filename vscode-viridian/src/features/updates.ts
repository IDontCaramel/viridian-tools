import * as vscode from "vscode";
import { findUpdate } from "./releases.ts";

const day = 24 * 60 * 60 * 1000;

export function registerUpdateChecker(context: vscode.ExtensionContext, output: vscode.OutputChannel): void {
  let checking = false;
  let disposed = false;
  const enabled = () => vscode.workspace.getConfiguration("viridian").get("updates.checkAutomatically", true);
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
        `Viridian ${release.version} is available on GitHub. Download the VSIX from the release and use Install from VSIX to update.`,
        "Open Release", "Disable Update Notifications",
      );
      if (choice === "Open Release") await vscode.env.openExternal(vscode.Uri.parse(release.url));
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
