#!/usr/bin/env bash
# Install the compact EDIT/WRITE row mods into Command Code's user mod folder.
set -euo pipefail

src_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
dest_dir="${HOME}/.commandcode/mods"

mkdir -p "$dest_dir"

for mod in compact-edit-diff.ts compact-write-diff.ts; do
	target="${dest_dir}/${mod}"
	if [ -e "$target" ] && [ ! -L "$target" ]; then
		cp "$target" "${target}.bak"
		echo "Backed up existing ${mod} to ${mod}.bak"
	fi
	cp "${src_dir}/${mod}" "$target"
	echo "Installed ${mod} -> ${target}"
done

echo
echo "Done. In a running Command Code session, reload with:"
echo "  /mods reload compact-edit-diff"
echo "  /mods reload compact-write-diff"
echo "Or just start a new session. Check with: cmd mods list"
