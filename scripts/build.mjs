import { cp, mkdir, readdir, stat, unlink } from 'node:fs/promises';
import { resolve, relative, sep } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const output = resolve(root, 'dist');
const publicFiles = ['index.html', '404.html', 'projects.json', '_headers', 'assets', 'styles', 'scripts', 'partials', 'projects', 'demos'];
const omittedDirectories = new Set(['node_modules', '.git', 'app', 'tests']);
const omittedExtensions = /\.(rar|pptx|mjs)$/i;
const copied = new Set();

await mkdir(output, { recursive: true });
for (const file of publicFiles) {
    await cp(resolve(root, file), resolve(output, file), {
        recursive: true,
        filter: async source => {
            const rel = relative(root, source);
            if (rel.replaceAll(sep, '/') === 'assets/projects/flight-search/FlightDealFinder_v3.0.mp4') return false;
            if (rel.split(sep).some(part => omittedDirectories.has(part)) || omittedExtensions.test(source)) return false;
            const info = await stat(source);
            if (info.isFile() && info.size > 25 * 1024 * 1024) throw new Error(`Cloudflare Pages file limit exceeded: ${rel}`);
            if (info.isFile()) copied.add(rel);
            return true;
        },
    });
}
// Drop stale generated files without ever deleting the output directory recursively.
async function prune(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
        const path = resolve(directory, entry.name);
        if (entry.isDirectory()) await prune(path);
        else if (!copied.has(relative(output, path))) await unlink(path);
    }
}
await prune(output);
console.log(`Built ${copied.size} public files in dist/ for Cloudflare Pages.`);
