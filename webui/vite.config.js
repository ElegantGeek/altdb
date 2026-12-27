import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

// Same source as scripts/package.py's versionCode: the repo commit count, so
// the WebUI pill and module.prop always report the same release suffix.
function commitCount() {
    try {
        return execFileSync('git', ['rev-list', '--count', 'HEAD'], {
            cwd: fileURLToPath(new URL('..', import.meta.url)),
            encoding: 'utf8',
        }).trim();
    } catch {
        return '0';
    }
}

export default defineConfig({
    base: './',
    define: {
        __COMMIT_COUNT__: JSON.stringify(commitCount()),
    },
});
