import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import path from 'node:path';
import {describe, it} from 'node:test';
import {toItems} from '../scripts/build.js';
import statusCodes from '../src/status-codes.js';

const iconDir = path.resolve(import.meta.dirname, '../src/icons');
const allowedKeys = new Set(['code', 'title', 'subtitle', 'url']);
// A spec, optionally with its context, then an optional note: `RFC 2518 (WebDAV) · Deprecated`.
const subtitleFormat = /^(?:RFC \d+(?: §\d+(?:\.\d+)*)?(?: \(WebDAV\))?|nginx|Unofficial)(?: · \p{Uppercase_Letter}.*)?$/v;

describe('status codes', () => {
	it('are unique and sorted', () => {
		const codes = statusCodes.map(entry => Number(entry.code));
		assert.deepEqual(codes, [...new Set(codes)].toSorted((a, b) => a - b));
	});

	for (const entry of statusCodes) {
		describe(entry.code ?? '(missing code)', () => {
			it('has a three-digit code', () => {
				assert.match(entry.code, /^[1-5]\d\d$/v);
			});

			it('has a title starting with its code', () => {
				assert.ok(entry.title?.startsWith(`${entry.code} `), `title: ${entry.title}`);
			});

			it('has a subtitle in the shared format', () => {
				assert.match(entry.subtitle, subtitleFormat);
			});

			it('has an icon for its class', () => {
				assert.ok(existsSync(path.join(iconDir, `${entry.code?.[0]}xx.png`)));
			});

			it('has an HTTPS URL, null or none', () => {
				assert.ok(entry.url === undefined || entry.url === null || new URL(entry.url).protocol === 'https:', `url: ${entry.url}`);
			});

			it('has no unknown fields', () => {
				const unknown = Object.keys(entry).filter(key => !allowedKeys.has(key));
				assert.deepEqual(unknown, []);
			});
		});
	}
});

describe('toItems', () => {
	const [notFound] = toItems([{code: '404', title: '404 Not Found', subtitle: 'RFC 9110 §15.5.5'}]);

	it('links to MDN by default', () => {
		const url = 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/404';
		assert.equal(notFound.arg, url);
		assert.equal(notFound.quicklookurl, url);
	});

	it('uses the icon for the status class', () => {
		assert.deepEqual(notFound.icon, {path: 'icons/4xx.png'});
	});

	it('copies the code and shows the title in Large Type', () => {
		assert.deepEqual(notFound.text, {copy: '404', largetype: '404 Not Found'});
	});

	it('copies the title with ⌥', () => {
		assert.equal(notFound.mods.alt.arg, '404 Not Found');
	});

	it('prefers a custom URL', () => {
		assert.equal(toItems([{code: '444', url: 'https://nginx.org/'}])[0].arg, 'https://nginx.org/');
	});

	it('cannot open a code without a URL', () => {
		const [item] = toItems([{code: '599', title: '599 Network Connect Timeout Error', url: null}]);
		assert.equal(item.valid, false);
		assert.equal(item.arg, undefined);
		assert.equal(item.quicklookurl, undefined);
		assert.equal(item.mods.alt.valid, true);
	});
});
