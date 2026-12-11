// Each entry links to its MDN page unless it sets its own `url`.
const data = [{
	arg: '100',
	title: '100 Continue',
	subtitle: 'RFC 9110 §15.2.1',
	imagefile: 'e693dfeb77bb6d4f02a3766a9795dea7f7095a6c.png',
}, {
	arg: '101',
	title: '101 Switching Protocols',
	subtitle: 'RFC 9110 §15.2.2',
	imagefile: 'e693dfeb77bb6d4f02a3766a9795dea7f7095a6c.png',
}, {
	arg: '102',
	title: '102 Processing',
	subtitle: 'WebDAV; RFC 2518 (deprecated)',
	imagefile: 'e693dfeb77bb6d4f02a3766a9795dea7f7095a6c.png',
	url: 'https://www.rfc-editor.org/rfc/rfc2518#section-10.1',
}, {
	arg: '103',
	title: '103 Early Hints',
	subtitle: 'RFC 8297',
	imagefile: 'e693dfeb77bb6d4f02a3766a9795dea7f7095a6c.png',
}, {
	arg: '200',
	title: '200 OK',
	subtitle: 'RFC 9110 §15.3.1',
	imagefile: '52f4d8c7f9b983c02d74b87c5e4f52aa23d87f96.png',
}, {
	arg: '201',
	title: '201 Created',
	subtitle: 'RFC 9110 §15.3.2',
	imagefile: '52f4d8c7f9b983c02d74b87c5e4f52aa23d87f96.png',
}, {
	arg: '202',
	title: '202 Accepted',
	subtitle: 'RFC 9110 §15.3.3',
	imagefile: '52f4d8c7f9b983c02d74b87c5e4f52aa23d87f96.png',
}, {
	arg: '203',
	title: '203 Non-Authoritative Information',
	subtitle: 'RFC 9110 §15.3.4',
	imagefile: '52f4d8c7f9b983c02d74b87c5e4f52aa23d87f96.png',
}, {
	arg: '204',
	title: '204 No Content',
	subtitle: 'RFC 9110 §15.3.5',
	imagefile: '52f4d8c7f9b983c02d74b87c5e4f52aa23d87f96.png',
}, {
	arg: '205',
	title: '205 Reset Content',
	subtitle: 'RFC 9110 §15.3.6',
	imagefile: '52f4d8c7f9b983c02d74b87c5e4f52aa23d87f96.png',
}, {
	arg: '206',
	title: '206 Partial Content',
	subtitle: 'RFC 9110 §15.3.7',
	imagefile: '52f4d8c7f9b983c02d74b87c5e4f52aa23d87f96.png',
}, {
	arg: '207',
	title: '207 Multi-Status',
	subtitle: 'WebDAV; RFC 4918',
	imagefile: '52f4d8c7f9b983c02d74b87c5e4f52aa23d87f96.png',
}, {
	arg: '208',
	title: '208 Already Reported',
	subtitle: 'WebDAV; RFC 5842',
	imagefile: '52f4d8c7f9b983c02d74b87c5e4f52aa23d87f96.png',
}, {
	arg: '226',
	title: '226 IM Used',
	subtitle: 'RFC 3229',
	imagefile: '52f4d8c7f9b983c02d74b87c5e4f52aa23d87f96.png',
}, {
	arg: '300',
	title: '300 Multiple Choices',
	subtitle: 'RFC 9110 §15.4.1',
	imagefile: '912da0eb59cdb42f27a6c39e704a57c991210f11.png',
}, {
	arg: '301',
	title: '301 Moved Permanently',
	subtitle: 'RFC 9110 §15.4.2',
	imagefile: '912da0eb59cdb42f27a6c39e704a57c991210f11.png',
}, {
	arg: '302',
	title: '302 Found',
	subtitle: 'RFC 9110 §15.4.3',
	imagefile: '912da0eb59cdb42f27a6c39e704a57c991210f11.png',
}, {
	arg: '303',
	title: '303 See Other',
	subtitle: 'RFC 9110 §15.4.4',
	imagefile: '912da0eb59cdb42f27a6c39e704a57c991210f11.png',
}, {
	arg: '304',
	title: '304 Not Modified',
	subtitle: 'RFC 9110 §15.4.5',
	imagefile: '912da0eb59cdb42f27a6c39e704a57c991210f11.png',
}, {
	arg: '305',
	title: '305 Use Proxy',
	subtitle: 'Deprecated; RFC 9110 §15.4.6',
	imagefile: '912da0eb59cdb42f27a6c39e704a57c991210f11.png',
	url: 'https://www.rfc-editor.org/rfc/rfc9110#section-15.4.6',
}, {
	arg: '306',
	title: '306 Switch Proxy',
	subtitle: 'Unused; RFC 9110 §15.4.7',
	imagefile: '912da0eb59cdb42f27a6c39e704a57c991210f11.png',
	url: 'https://www.rfc-editor.org/rfc/rfc9110#section-15.4.7',
}, {
	arg: '307',
	title: '307 Temporary Redirect',
	subtitle: 'RFC 9110 §15.4.8',
	imagefile: '912da0eb59cdb42f27a6c39e704a57c991210f11.png',
}, {
	arg: '308',
	title: '308 Permanent Redirect',
	subtitle: 'RFC 9110 §15.4.9',
	imagefile: '912da0eb59cdb42f27a6c39e704a57c991210f11.png',
}, {
	arg: '400',
	title: '400 Bad Request',
	subtitle: 'RFC 9110 §15.5.1',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '401',
	title: '401 Unauthorized',
	subtitle: 'RFC 9110 §15.5.2',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '402',
	title: '402 Payment Required',
	subtitle: 'RFC 9110 §15.5.3',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '403',
	title: '403 Forbidden',
	subtitle: 'RFC 9110 §15.5.4',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '404',
	title: '404 Not Found',
	subtitle: 'RFC 9110 §15.5.5',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '405',
	title: '405 Method Not Allowed',
	subtitle: 'RFC 9110 §15.5.6',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '406',
	title: '406 Not Acceptable',
	subtitle: 'RFC 9110 §15.5.7',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '407',
	title: '407 Proxy Authentication Required',
	subtitle: 'RFC 9110 §15.5.8',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '408',
	title: '408 Request Timeout',
	subtitle: 'RFC 9110 §15.5.9',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '409',
	title: '409 Conflict',
	subtitle: 'RFC 9110 §15.5.10',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '410',
	title: '410 Gone',
	subtitle: 'RFC 9110 §15.5.11',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '411',
	title: '411 Length Required',
	subtitle: 'RFC 9110 §15.5.12',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '412',
	title: '412 Precondition Failed',
	subtitle: 'RFC 9110 §15.5.13',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '413',
	title: '413 Content Too Large',
	subtitle: 'RFC 9110 §15.5.14',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '414',
	title: '414 URI Too Long',
	subtitle: 'RFC 9110 §15.5.15',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '415',
	title: '415 Unsupported Media Type',
	subtitle: 'RFC 9110 §15.5.16',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '416',
	title: '416 Range Not Satisfiable',
	subtitle: 'RFC 9110 §15.5.17',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '417',
	title: '417 Expectation Failed',
	subtitle: 'RFC 9110 §15.5.18',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '418',
	title: '418 I\'m a teapot',
	subtitle: 'RFC 2324; reserved as unused in RFC 9110 §15.5.19',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '421',
	title: '421 Misdirected Request',
	subtitle: 'RFC 9110 §15.5.20',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '422',
	title: '422 Unprocessable Content',
	subtitle: 'RFC 9110 §15.5.21',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '423',
	title: '423 Locked',
	subtitle: 'WebDAV; RFC 4918',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '424',
	title: '424 Failed Dependency',
	subtitle: 'WebDAV; RFC 4918',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '425',
	title: '425 Too Early',
	subtitle: 'RFC 8470',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '426',
	title: '426 Upgrade Required',
	subtitle: 'RFC 9110 §15.5.22',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '428',
	title: '428 Precondition Required',
	subtitle: 'RFC 6585',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '429',
	title: '429 Too Many Requests',
	subtitle: 'RFC 6585',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '431',
	title: '431 Request Header Fields Too Large',
	subtitle: 'RFC 6585',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '444',
	title: '444 Connection Closed Without Response',
	subtitle: 'nginx',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
	url: 'https://nginx.org/en/docs/http/ngx_http_rewrite_module.html#return',
}, {
	arg: '451',
	title: '451 Unavailable For Legal Reasons',
	subtitle: 'RFC 7725',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
}, {
	arg: '499',
	title: '499 Client Closed Request',
	subtitle: 'nginx',
	imagefile: '40a3d7f369161f74d44be256e00afeda0117a32a.png',
	url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status',
}, {
	arg: '500',
	title: '500 Internal Server Error',
	subtitle: 'RFC 9110 §15.6.1',
	imagefile: '4fd2f6e58877424c90a92e44a61aef61eee99998.png',
}, {
	arg: '501',
	title: '501 Not Implemented',
	subtitle: 'RFC 9110 §15.6.2',
	imagefile: '4fd2f6e58877424c90a92e44a61aef61eee99998.png',
}, {
	arg: '502',
	title: '502 Bad Gateway',
	subtitle: 'RFC 9110 §15.6.3',
	imagefile: '4fd2f6e58877424c90a92e44a61aef61eee99998.png',
}, {
	arg: '503',
	title: '503 Service Unavailable',
	subtitle: 'RFC 9110 §15.6.4',
	imagefile: '4fd2f6e58877424c90a92e44a61aef61eee99998.png',
}, {
	arg: '504',
	title: '504 Gateway Timeout',
	subtitle: 'RFC 9110 §15.6.5',
	imagefile: '4fd2f6e58877424c90a92e44a61aef61eee99998.png',
}, {
	arg: '505',
	title: '505 HTTP Version Not Supported',
	subtitle: 'RFC 9110 §15.6.6',
	imagefile: '4fd2f6e58877424c90a92e44a61aef61eee99998.png',
}, {
	arg: '506',
	title: '506 Variant Also Negotiates',
	subtitle: 'RFC 2295',
	imagefile: '4fd2f6e58877424c90a92e44a61aef61eee99998.png',
}, {
	arg: '507',
	title: '507 Insufficient Storage',
	subtitle: 'WebDAV; RFC 4918',
	imagefile: '4fd2f6e58877424c90a92e44a61aef61eee99998.png',
}, {
	arg: '508',
	title: '508 Loop Detected',
	subtitle: 'WebDAV; RFC 5842',
	imagefile: '4fd2f6e58877424c90a92e44a61aef61eee99998.png',
}, {
	arg: '510',
	title: '510 Not Extended',
	subtitle: 'RFC 2774',
	imagefile: '4fd2f6e58877424c90a92e44a61aef61eee99998.png',
}, {
	arg: '511',
	title: '511 Network Authentication Required',
	subtitle: 'RFC 6585',
	imagefile: '4fd2f6e58877424c90a92e44a61aef61eee99998.png',
}, {
	arg: '599',
	title: '599 Network Connect Timeout Error',
	subtitle: 'Unofficial; used by some proxies',
	imagefile: '4fd2f6e58877424c90a92e44a61aef61eee99998.png',
	url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status',
}];

export default data;
