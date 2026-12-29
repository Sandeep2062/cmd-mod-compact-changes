# Command Code Mod — compact file rows

Two tiny [Command Code](https://commandcode.ai) mods that stop `EDIT` and `WRITE` tool rows from dumping line-numbered file content into the terminal transcript. You keep the useful one-line summary; the diff/preview body is gone.

## Before / after

Before:

```text
EDIT  [AGENTS.md]
 └  Updated AGENTS.md with 8 additions
      1 │   # Current State
      2 │ + ...
      … (69 more lines) [ctrl+o to expand]
```

After:

```text
EDIT  [AGENTS.md]
 └  Updated AGENTS.md with 8 additions
```

```text
WRITE  [TelegramSessionGateTest.kt]
 └  Created android/.../TelegramSessionGateTest.kt (79 lines)
```

The file edit/write itself is completely unaffected. Only what the TUI draws is changed — sessions, history, checkpoints and model context stay exactly as they were.

## Files

| File | Handles |
| --- | --- |
| `compact-edit-diff.ts` | `edit_file` rows (`EDIT`) |
| `compact-write-diff.ts` | `write_file` rows (`WRITE`) |
| `install.sh` | Copies both mods into Command Code's user mod folder |

Each mod registers a `cmd.ui.override('tool_row', ...)` and returns `undefined` for every other tool, so other tool rows (READ, SHELL, etc.) keep their normal rendering and other mods can still override them.

## Folder layout

The folder you keep on this drive is the **source copy**:

```text
Command-Code-Mod/
├── cmd-mod-compact-changes/        ← these two mods + docs + installer
│   ├── compact-edit-diff.ts
│   ├── compact-write-diff.ts
│   ├── install.sh
│   ├── package.json
│   ├── LICENSE
│   ├── .gitignore
│   └── README.md
└── cmd-mod-status-bar/             ← separate mod repo, not part of these two
```

Command Code does **not** load mods from this drive. It loads them from `~/.commandcode/mods/` (Windows: `%USERPROFILE%\.commandcode\mods\`). `install.sh` copies the two `.ts` files there. The installed copies are independent snapshots: editing a file in this folder does not change the installed mod until you run `install.sh` again (or copy the file manually). A running session picks up installed changes via `/mods reload <name>`; a new session picks them up automatically.

## Install on any PC (Linux / macOS)

Requires Command Code CLI with mod support (tested on `v1.93.5`).

### Command Code Mods CLI (recommended)

Install straight from GitHub, or from a local checkout:

```bash
cmd mods add Sandeep2062/cmd-mod-compact-changes -g
# or from a local clone/copy:
cmd mods add /path/to/cmd-mod-compact-changes -g
```

The `-g` flag installs it globally (user scope), so the mods apply in every project. This reads the `commandcode.mods` list in `package.json` and installs both `compact-edit-diff.ts` and `compact-write-diff.ts`.

### Installer script

```bash
# clone/copy this folder wherever you like, then:
cd /path/to/Command-Code-Mod/cmd-mod-compact-changes
bash install.sh
```

`install.sh` copies the two `.ts` files into `~/.commandcode/mods/`. That folder is Command Code's user-scope mod directory; it is created if missing.

Then either start a new session or reload mods in the current one:

```text
/mods reload compact-edit-diff
/mods reload compact-write-diff
```

Verify:

```bash
cmd mods list
```

You should see `compact-edit-diff` and `compact-write-diff` listed as user mods.

### Manual install

If you prefer not to run the script:

```bash
mkdir -p ~/.commandcode/mods
cp compact-edit-diff.ts compact-write-diff.ts ~/.commandcode/mods/
```

Windows: copy the same two files into `%USERPROFILE%\.commandcode\mods\`.

## Disable / uninstall

```bash
cmd mods disable compact-edit-diff
cmd mods disable compact-write-diff
# or just delete the files from ~/.commandcode/mods/
```

Changes take effect on the next session or `/mods reload <name>`. Mods hot-reload when the file is saved, so editing the `.ts` files while a session is open updates the rows immediately.

## Customise

To compact another tool row, copy one of the files and change the tool name in the `if (toolName !== '...')` guard. Common names: `shell_command`, `read_file`, `edit_file`, `write_file`. Return `undefined` from the override to keep the built-in row for anything you do not want to touch.

Useful `tool_row` props: `toolName`, `displayName`, `input`, `status` (`pending` / `success` / `error`), `result` (present once the tool finishes). The summary line is taken from the first line of `result`; the filename comes from `input.file_path` or, failing that, from the result text.

## Notes

- These are user-scope mods, so they apply in every project, in the CLI and in the VS Code / Cursor extension (which loads the same mods).
- The mods only restyle rows. They never change tool execution, permissions, or persisted data.
- Command Code's built-in rendering truncates long output at ~10 lines and `ctrl+o` expands it; with these mods the body is not rendered at all, so there is nothing to expand.
- If a future Command Code version changes the `tool_row` override API, the mod falls back harmlessly to the built-in row and reports a `mod_error` in `/mods`.

## License

Licensed under the [Creative Commons Attribution-NonCommercial 4.0 International License (CC BY-NC 4.0)](LICENSE).

- **No commercial use** — you may not use this project, or any fork or derivative of it, for commercial purposes.
- **Credit required** — if you fork, reuse, or redistribute it (or any part of it), you must credit **Sandeep Khadka** ([@Sandeep2062](https://github.com/Sandeep2062)) and link back to this repository.
- **Indicate changes** — note if you modified the original.

See [LICENSE](LICENSE) for the full text.
