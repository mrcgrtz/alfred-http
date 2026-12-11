import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import path from 'node:path';
import {describe, it} from 'node:test';
import {toItems} from '../scripts/build.js';
import statusCodes from '../src/status-codes.js';

const imageDir = path.resolve(import.meta.dirname, '../src/List Filter Images');
const allowedKeys = new Set(['arg', 'title', 'subtitle', 'imagefile', 'url']);

describe('status codes', () => {
	it('are unique and sorted', () => {
		const codes = statusCodes.map(entry => Number(entry.arg));
		assert.deepEqual(codes, [...new Set(codes)].toSorted((a, b) => a - b));
	});

	for (const entry of statusCodes) {
		describe(entry.arg ?? '(missing arg)', () => {
			it('has a three-digit code', () => {
				assert.match(entry.arg, /^[1-5]\d\d$/v);
			});

			it('has a title starting with its code', () => {
				assert.ok(entry.title?.startsWith(`${entry.arg} `), `title: ${entry.title}`);
			});

			it('has a subtitle', () => {
				assert.equal(typeof entry.subtitle, 'string');
				assert.notEqual(entry.subtitle.trim(), '');
			});

			it('has an existing image', () => {
				assert.ok(existsSync(path.join(imageDir, entry.imagefile ?? '')), `image: ${entry.imagefile}`);
			});

			it('has an HTTPS URL or none', () => {
				assert.ok(entry.url === undefined || new URL(entry.url).protocol === 'https:', `url: ${entry.url}`);
			});

			it('has no unknown fields', () => {
				const unknown = Object.keys(entry).filter(key => !allowedKeys.has(key));
				assert.deepEqual(unknown, []);
			});
		});
	}
});

describe('toItems', () => {
	it('links to MDN by default', () => {
		assert.deepEqual(toItems([{arg: '404', title: '404 Not Found'}]), [{
			title: '404 Not Found',
			arg: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/404',
		}]);
	});

	it('prefers a custom URL', () => {
		assert.equal(toItems([{arg: '444', url: 'https://nginx.org/'}])[0].arg, 'https://nginx.org/');
	});
});
