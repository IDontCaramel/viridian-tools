# Viridian Origins for VS Code

Language tools for Origins/Apoli datapacks targeting Viridian Origins on Minecraft 26.4. The extension reads the mod's catalog and provides validation, completion, hover documentation, go-to-definition and find-references for origins, layers, powers, badges and global power sets.

Open a folder containing a datapack with `pack.mcmeta`. Packs can be nested inside a larger workspace. Definitions and references are resolved across all indexed packs in the workspace, including merged origin layers and sub-powers of `apoli:multiple`. Built-in mod identifiers are available for completion and reference checks, but have no source location.

JSON, JSONC and JSON5 files are supported where the mod accepts them. Global power sets use `.json`. The extension reads existing documents without formatting or rewriting them. Unknown fields remain untouched. Unsupported types produce warnings, while rejected values and missing required fields produce errors. `viridian:` types are labeled as Viridian-only.

Viridian 1.6.2 support includes origin `credits`, completion and validation for `credit.json` beside `pack.mcmeta`, player spawn references, held-jump flap limits, attack blocking and `start_ready` on key press powers.

## Installation

Download the latest `.vsix` file from [GitHub Releases](https://github.com/IDontCaramel/viridian-tools/releases). In VS Code, open the Extensions view, choose the `...` menu, and select **Install from VSIX...**.

The extension checks GitHub when activated and once a day while running. It notifies you once per newer stable extension release that includes a VSIX. Choose **Update Now** to download that VSIX and install it, then reload the window when VS Code asks. If the install fails, the notification links to the release so you can download the VSIX and use **Install from VSIX...** instead. **Open Release** opens the release page without installing anything. You can also run **Viridian: Check for Updates** at any time. Disable automatic checks in the `viridian.updates.checkAutomatically` setting. Automatic check failures are logged in the Viridian output channel without interrupting editing.

To publish a new release, update the extension version in `package.json` and `package-lock.json`, then push a matching tag such as `vscode-v0.1.0`. GitHub Actions builds and attaches the VSIX to a release.

## Development

Use Node 22.18 or newer, with native TypeScript type stripping.

```sh
npm install
npm run dev
```

Open this folder in VS Code and press F5 to launch the extension development host. The included launch configuration builds the extension first. `npm run dev` keeps the bundle updated while editing; reload the development host after changes.

```sh
npm run build
npm test
```

`npm test` runs type checking, unit tests and VS Code integration tests using `@vscode/test-electron`. The first integration run downloads VS Code. On Linux, run the integration suite in a graphical session or under `xvfb-run`. Test workspaces are temporary copies, so fixture files stay unchanged. Unit tests also validate the mod's built-in datapack files when the sibling mod checkout exists.

## Commands and snippets

Use the command palette:

- **Viridian: New Datapack** creates a new folder with `pack.mcmeta` for Minecraft 26.4, data pack format 129.
- **Viridian: New Origin, Layer or Power** creates a file in an existing pack. It is also available from folder context menus.
- **Viridian: Re-index Datapacks** rebuilds the workspace index.
- **Viridian: Open Zipped Datapack** lets you browse a zip without extracting it. Files open read-only. Extract the pack to edit it.

Zips inside the workspace are indexed automatically, including packs wrapped in a folder. Zip contents stay in memory. Archive reading is limited to 32 MiB per entry and 128 MiB total.

Request completion in an empty origin, layer or power file to insert a scaffold. Power patterns include a toggle, a key press with cooldown, and a resource bar. Nested action and condition slots also offer snippets generated from the catalog's required fields.

## Settings

| Setting | Default | Effect |
| --- | --- | --- |
| `viridian.validation.enable` | `true` | Enable Viridian diagnostics. |
| `viridian.validation.unknownFields` | `warning` | Severity for fields the mod ignores. Also accepts `information` and `off`. |
| `viridian.validation.missingReferences` | `warning` | Severity for unresolved power, origin, layer and badge references. Also accepts `information` and `off`. |

References supplied by packs outside the workspace can produce missing-reference warnings. Add those packs to the workspace or adjust the setting.

## Catalog maintenance

The sibling `../../re-origin-26.3` checkout is the format reference. Regenerate after changing its supported types:

```sh
npm run generate
npm run test:unit
```

The generator writes `catalog/generated.json`. Review its warnings and output. Keep manual corrections in `catalog/overrides.json`, named data types in `catalog/data-types.json`, and document fields in `catalog/documents.json`. New registry entries belong in the data catalog rather than provider-specific code.

The generator currently reports two unresolved codecs, patched in overrides for `prevent_sleep.message` and `status_bar_texture.texture_map`. It also needs overrides for some fields read conditionally or through computed names.
