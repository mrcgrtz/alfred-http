import {cp, readFile, rm} from 'node:fs/promises';
// Gulp and its plugins
import gulp from 'gulp';
import replace from 'gulp-string-replace';
import vinyl from 'gulp-vinyl-zip';
// Data
import statusCodes from './src/status-codes.js';

const {version} = JSON.parse(await readFile('./package.json', 'utf8'));

const mdn = 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status';
const items = statusCodes.map(({arg, url, ...item}) => ({...item, arg: url ?? `${mdn}/${arg}`}));

const cleanup = () => rm('./build', {recursive: true, force: true});

// Copy with Node instead of gulp.src: vinyl-fs resolves the relative
// src/icon.png symlink against the wrong directory. `dereference` copies
// the linked image as a regular file.
const copy = () => cp('./src', './build', {
	recursive: true,
	dereference: true,
	filter: source => !source.endsWith('status-codes.js'),
});

const plist = () => gulp.src('./src/info.plist')
	.pipe(replace('%version%', version))
	.pipe(replace('%status-codes%', () => JSON.stringify(items)))
	.pipe(gulp.dest('./build'));

// Gulp 5 reads files as UTF-8 by default, which corrupts binary files like PNGs.
const zip = () => gulp.src('./build/**/*', {encoding: false})
	.pipe(vinyl.zip('http-status.alfredworkflow'))
	.pipe(gulp.dest('./dist'));

export const build = gulp.series(cleanup, copy, plist);

export default gulp.series(build, zip, cleanup);
