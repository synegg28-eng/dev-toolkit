# Dev Toolkit

Dev Toolkit is a small, dependency-free web application for everyday developer tasks. It processes inputs locally in the browser without sending them to an application server.

## Features

| Tool | Capabilities |
| --- | --- |
| JSON formatter | Validate, pretty-print and minify JSON |
| Base64 converter | Encode and decode UTF-8 text |
| URL encoder | Percent-encode and decode URL components |
| Unix timestamp | Convert seconds, milliseconds and ISO dates |
| Text tools | Count characters, words, lines and bytes; transform and deduplicate lines |
| UUID generator | Generate up to 100 random UUID v4 identifiers |

## Run locally

Open `index.html` in a modern browser, or run the following from the project directory (requires Python 3):

```sh
python3 -m http.server 8000
```

Visit http://localhost:8000. Clipboard availability depends on your browser and whether it considers the context secure. The app offers manual copying as a fallback.

No dependency installation or backend is required.

## Tests

With Node.js 22 or newer installed:

```sh
npm test
```

Tests cover the conversion utilities, input validation, and UUID generation.

## Publish with GitHub Pages

1. Create a public GitHub repository.
2. Upload the contents of this directory to the repository root, including `index.html`.
3. In repository **Settings → Pages**, select **Deploy from a branch**.
4. Choose your default branch and the root folder, then save.
5. When deployment completes, GitHub Pages displays the published URL.

## Project status

Initial release (v0.1.0). This is an early-stage project. Features are implemented, but adoption and real-world impact have not yet been measured.

## Contributing

Bug reports, feature suggestions and pull requests are welcome. Include a reproducible example for bug reports. Keep changes dependency-free when possible and add tests for new utility functions.

## Privacy and limitations

The app does not include analytics, tracking, external dependencies or application-network requests. Inputs are not persisted by the app. Your browser, extensions or hosting provider may have their own behavior. Base64 is not encryption. Date parsing follows browser JavaScript and explicit ISO dates with timezone offsets are recommended.

## License

MIT.
