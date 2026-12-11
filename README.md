# alfred-http

An [Alfred](https://www.alfredapp.com/) workflow to quickly lookup HTTP status codes.
Opens the status code's page on [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status) for more details.

## Install

Download [http-status.alfredworkflow](https://github.com/mrcgrtz/alfred-http/releases/latest/download/http-status.alfredworkflow) from the [latest release](https://github.com/mrcgrtz/alfred-http/releases/latest) and double-click to install.

## Usage

Open Alfred and type `http`, optionally followed by a status code or part of its name.

- <kbd>↩</kbd> opens the status code's documentation, usually on MDN Web Docs.
- <kbd>⌥</kbd><kbd>↩</kbd> copies the code and name, such as “404 Not Found”.
- <kbd>⌘</kbd><kbd>C</kbd> copies the code.
- <kbd>⇧</kbd> or <kbd>⌘</kbd><kbd>Y</kbd> shows the documentation in Quick Look.
- <kbd>⌘</kbd><kbd>L</kbd> shows the code and name in Large Type.

## Development

- `npm test` lints the code and checks the status code data in `src/status-codes.js`.
- `npm run build` creates `dist/http-status.alfredworkflow`. It needs the `zip` command, which is preinstalled on macOS and on GitHub's Ubuntu runners.

## Release

1. Run `npm version <patch|minor|major>`. This updates `package.json` and creates a matching `v*` tag.
2. Run `git push --follow-tags`.

GitHub Actions builds `http-status.alfredworkflow` and attaches it to a new release. The workflow version in `info.plist` is taken from `package.json` during the build.

## Screenshot

![HTTP Status Code](https://raw.githubusercontent.com/mrcgrtz/alfred-http/main/screenshot.png)

## License

MIT © [Marc Görtz](https://marcgoertz.de/)
