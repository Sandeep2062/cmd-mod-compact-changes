import type {ModApi} from '@commandcode/harness';

/**
 * Compact WRITE rows: keep the one-line header and the result summary,
 * drop the line-numbered file preview that follows.
 *
 * Only overrides `tool_row`; the write itself and the stored transcript
 * are untouched.
 */
export default function (cmd: ModApi) {
	cmd.ui.override('tool_row', (props) => {
		const {toolName, displayName, input, result} = props as {
			toolName?: string;
			displayName?: string;
			input?: Record<string, unknown>;
			result?: unknown;
		};

		if (toolName !== 'write_file') return undefined;

		const raw = typeof result === 'string' ? result.trim() : '';
		const summary = raw.split('\n')[0] ?? '';

		let file = '';
		for (const key of ['file_path', 'filePath', 'path', 'file']) {
			const value = input?.[key];
			if (typeof value === 'string' && value) {
				file = value;
				break;
			}
		}
		if (!file) {
			file =
				raw.match(/^(?:Created|Wrote|Updated|Edited)\s+(\S+)/)?.[1] ??
				raw.match(/at:\s*(\S+)/)?.[1] ??
				raw.match(/(\/[^\s:,()]+)/)?.[1] ??
				'';
		}
		if (file) file = file.split(/[\\/]/).pop() ?? file;

		const head = `${displayName ?? 'WRITE'}${file ? `  [${file}]` : ''}`;
		return summary ? [head, ` └  ${summary}`] : [head];
	});
}
