// Each entry links to its MDN page unless it sets its own `url`, or `null`
// when there is nothing worth linking to. The icon comes from the status class.
const data = [{
	code: '100',
	title: '100 Continue',
	subtitle: 'RFC 9110 §15.2.1',
}, {
	code: '101',
	title: '101 Switching Protocols',
	subtitle: 'RFC 9110 §15.2.2',
}, {
	code: '102',
	title: '102 Processing',
	subtitle: 'RFC 2518 (WebDAV) · Deprecated',
	url: 'https://www.rfc-editor.org/rfc/rfc2518#section-10.1',
}, {
	code: '103',
	title: '103 Early Hints',
	subtitle: 'RFC 8297',
}, {
	code: '200',
	title: '200 OK',
	subtitle: 'RFC 9110 §15.3.1',
}, {
	code: '201',
	title: '201 Created',
	subtitle: 'RFC 9110 §15.3.2',
}, {
	code: '202',
	title: '202 Accepted',
	subtitle: 'RFC 9110 §15.3.3',
}, {
	code: '203',
	title: '203 Non-Authoritative Information',
	subtitle: 'RFC 9110 §15.3.4',
}, {
	code: '204',
	title: '204 No Content',
	subtitle: 'RFC 9110 §15.3.5',
}, {
	code: '205',
	title: '205 Reset Content',
	subtitle: 'RFC 9110 §15.3.6',
}, {
	code: '206',
	title: '206 Partial Content',
	subtitle: 'RFC 9110 §15.3.7',
}, {
	code: '207',
	title: '207 Multi-Status',
	subtitle: 'RFC 4918 (WebDAV)',
}, {
	code: '208',
	title: '208 Already Reported',
	subtitle: 'RFC 5842 (WebDAV)',
}, {
	code: '226',
	title: '226 IM Used',
	subtitle: 'RFC 3229',
}, {
	code: '300',
	title: '300 Multiple Choices',
	subtitle: 'RFC 9110 §15.4.1',
}, {
	code: '301',
	title: '301 Moved Permanently',
	subtitle: 'RFC 9110 §15.4.2',
}, {
	code: '302',
	title: '302 Found',
	subtitle: 'RFC 9110 §15.4.3',
}, {
	code: '303',
	title: '303 See Other',
	subtitle: 'RFC 9110 §15.4.4',
}, {
	code: '304',
	title: '304 Not Modified',
	subtitle: 'RFC 9110 §15.4.5',
}, {
	code: '305',
	title: '305 Use Proxy',
	subtitle: 'RFC 9110 §15.4.6 · Deprecated',
	url: 'https://www.rfc-editor.org/rfc/rfc9110#section-15.4.6',
}, {
	code: '306',
	title: '306 Switch Proxy',
	subtitle: 'RFC 9110 §15.4.7 · Unused',
	url: 'https://www.rfc-editor.org/rfc/rfc9110#section-15.4.7',
}, {
	code: '307',
	title: '307 Temporary Redirect',
	subtitle: 'RFC 9110 §15.4.8',
}, {
	code: '308',
	title: '308 Permanent Redirect',
	subtitle: 'RFC 9110 §15.4.9',
}, {
	code: '400',
	title: '400 Bad Request',
	subtitle: 'RFC 9110 §15.5.1',
}, {
	code: '401',
	title: '401 Unauthorized',
	subtitle: 'RFC 9110 §15.5.2',
}, {
	code: '402',
	title: '402 Payment Required',
	subtitle: 'RFC 9110 §15.5.3',
}, {
	code: '403',
	title: '403 Forbidden',
	subtitle: 'RFC 9110 §15.5.4',
}, {
	code: '404',
	title: '404 Not Found',
	subtitle: 'RFC 9110 §15.5.5',
}, {
	code: '405',
	title: '405 Method Not Allowed',
	subtitle: 'RFC 9110 §15.5.6',
}, {
	code: '406',
	title: '406 Not Acceptable',
	subtitle: 'RFC 9110 §15.5.7',
}, {
	code: '407',
	title: '407 Proxy Authentication Required',
	subtitle: 'RFC 9110 §15.5.8',
}, {
	code: '408',
	title: '408 Request Timeout',
	subtitle: 'RFC 9110 §15.5.9',
}, {
	code: '409',
	title: '409 Conflict',
	subtitle: 'RFC 9110 §15.5.10',
}, {
	code: '410',
	title: '410 Gone',
	subtitle: 'RFC 9110 §15.5.11',
}, {
	code: '411',
	title: '411 Length Required',
	subtitle: 'RFC 9110 §15.5.12',
}, {
	code: '412',
	title: '412 Precondition Failed',
	subtitle: 'RFC 9110 §15.5.13',
}, {
	code: '413',
	title: '413 Content Too Large',
	subtitle: 'RFC 9110 §15.5.14',
}, {
	code: '414',
	title: '414 URI Too Long',
	subtitle: 'RFC 9110 §15.5.15',
}, {
	code: '415',
	title: '415 Unsupported Media Type',
	subtitle: 'RFC 9110 §15.5.16',
}, {
	code: '416',
	title: '416 Range Not Satisfiable',
	subtitle: 'RFC 9110 §15.5.17',
}, {
	code: '417',
	title: '417 Expectation Failed',
	subtitle: 'RFC 9110 §15.5.18',
}, {
	code: '418',
	title: '418 I\'m a teapot',
	subtitle: 'RFC 2324 · Unused per RFC 9110 §15.5.19',
}, {
	code: '421',
	title: '421 Misdirected Request',
	subtitle: 'RFC 9110 §15.5.20',
}, {
	code: '422',
	title: '422 Unprocessable Content',
	subtitle: 'RFC 9110 §15.5.21',
}, {
	code: '423',
	title: '423 Locked',
	subtitle: 'RFC 4918 (WebDAV)',
}, {
	code: '424',
	title: '424 Failed Dependency',
	subtitle: 'RFC 4918 (WebDAV)',
}, {
	code: '425',
	title: '425 Too Early',
	subtitle: 'RFC 8470',
}, {
	code: '426',
	title: '426 Upgrade Required',
	subtitle: 'RFC 9110 §15.5.22',
}, {
	code: '428',
	title: '428 Precondition Required',
	subtitle: 'RFC 6585',
}, {
	code: '429',
	title: '429 Too Many Requests',
	subtitle: 'RFC 6585',
}, {
	code: '431',
	title: '431 Request Header Fields Too Large',
	subtitle: 'RFC 6585',
}, {
	code: '444',
	title: '444 Connection Closed Without Response',
	subtitle: 'nginx',
	url: 'https://nginx.org/en/docs/http/ngx_http_rewrite_module.html#return',
}, {
	code: '451',
	title: '451 Unavailable For Legal Reasons',
	subtitle: 'RFC 7725',
}, {
	code: '499',
	title: '499 Client Closed Request',
	subtitle: 'nginx',
	url: 'https://github.com/nginx/nginx/blob/master/src/http/ngx_http_request.h',
}, {
	code: '500',
	title: '500 Internal Server Error',
	subtitle: 'RFC 9110 §15.6.1',
}, {
	code: '501',
	title: '501 Not Implemented',
	subtitle: 'RFC 9110 §15.6.2',
}, {
	code: '502',
	title: '502 Bad Gateway',
	subtitle: 'RFC 9110 §15.6.3',
}, {
	code: '503',
	title: '503 Service Unavailable',
	subtitle: 'RFC 9110 §15.6.4',
}, {
	code: '504',
	title: '504 Gateway Timeout',
	subtitle: 'RFC 9110 §15.6.5',
}, {
	code: '505',
	title: '505 HTTP Version Not Supported',
	subtitle: 'RFC 9110 §15.6.6',
}, {
	code: '506',
	title: '506 Variant Also Negotiates',
	subtitle: 'RFC 2295',
}, {
	code: '507',
	title: '507 Insufficient Storage',
	subtitle: 'RFC 4918 (WebDAV)',
}, {
	code: '508',
	title: '508 Loop Detected',
	subtitle: 'RFC 5842 (WebDAV)',
}, {
	code: '510',
	title: '510 Not Extended',
	subtitle: 'RFC 2774',
}, {
	code: '511',
	title: '511 Network Authentication Required',
	subtitle: 'RFC 6585',
}, {
	code: '599',
	title: '599 Network Connect Timeout Error',
	subtitle: 'Unofficial · Used by some proxies',
	url: null,
}];

export default data;
