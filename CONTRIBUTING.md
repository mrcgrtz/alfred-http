# Contributing

Thanks for helping out! Bug reports, missing status codes and pull requests are all welcome.

## Setup

You need Node.js 26 or newer (see `.nvmrc`). Install the dependencies with `npm install`.

## Development

- `npm test` lints the code and checks the status code data in `src/status-codes.js`.
- `npm run build` creates `dist/http-status.alfredworkflow`. It needs the `zip` command, which is preinstalled on macOS and on GitHub's Ubuntu runners.

Double-click the built workflow to try your changes in Alfred.

## Status codes

Each entry in `src/status-codes.js` has a `code`, a `title` starting with that code and a `subtitle` naming its spec, such as `RFC 9110 §15.5.5`. Entries link to their MDN page unless they set their own `url`, or `null` when there is nothing worth linking to. Keep the list sorted by code; `npm test` checks this and the subtitle format.

## Release

1. Run `npm version <patch|minor|major>`. This updates `package.json` and creates a matching `v*` tag.
2. Run `git push --follow-tags`.

GitHub Actions builds `http-status.alfredworkflow` and attaches it to a new release. The workflow version in `info.plist` is taken from `package.json` during the build.
