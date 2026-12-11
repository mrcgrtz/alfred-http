import {execFileSync} from 'node:child_process';
import {
	cp,
	mkdir,
	mkdtemp,
	readFile,
	rm,
	writeFile,
} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import process from 'node:process';
import statusCodes from '../src/status-codes.js';

const root = path.resolve(import.meta.dirname, '..');
const sourceDir = path.join(root, 'src');
const distDir = path.join(root, 'dist');
const output = path.join(distDir, 'http-status.alfredworkflow');

const mdn = 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status';

// Turn the status code data into Alfred Script Filter items.
export function toItems(data) {
	return data.map(({code, title, subtitle, url = `${mdn}/${code}`}) => ({
		title,
		subtitle,
		icon: {path: `icons/${code[0]}xx.png`},
		text: {copy: code, largetype: title},
		mods: {alt: {valid: true, arg: title, subtitle: `Copy “${title}”`}},
		// Codes without a page can still be copied, but not opened.
		...(url === null ? {valid: false} : {arg: url, quicklookurl: url}),
	}));
}

// Escape a string for use inside an XML <string> element.
function escapeXml(value) {
	return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

async function build() {
	const {version} = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
	const buildDir = await mkdtemp(path.join(tmpdir(), 'alfred-http-'));

	try {
		// `dereference` copies the src/icon.png symlink as a regular file.
		await cp(sourceDir, buildDir, {
			recursive: true,
			dereference: true,
			filter: source => source !== path.join(sourceDir, 'status-codes.js'),
		});

		const plistPath = path.join(buildDir, 'info.plist');
		const template = await readFile(plistPath, 'utf8');
		await writeFile(plistPath, template.replace('%version%', () => escapeXml(version)));
		// The Script Filter prints this file and lets Alfred filter the results.
		await writeFile(path.join(buildDir, 'status-codes.json'), JSON.stringify({items: toItems(statusCodes)}));

		await mkdir(distDir, {recursive: true});
		await rm(output, {force: true});
		// -X leaves out extra file attributes, -q keeps the output quiet.
		execFileSync('zip', ['-r', '-X', '-q', output, '.'], {cwd: buildDir, stdio: 'inherit'});
	} finally {
		await rm(buildDir, {recursive: true, force: true});
	}

	console.log(`Built ${path.relative(process.cwd(), output)} (version ${version})`);
}

if (process.argv[1] === import.meta.filename) {
	await build();
}
