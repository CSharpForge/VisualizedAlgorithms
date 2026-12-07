# Visualized Algorithms

Source code of [visualizedalgorithms.org](https://visualizedalgorithms.org): step-by-step, in-browser visualizations of classic algorithms, available in **English and Arabic**.

## Topics

Sorting, trees, graphs, dynamic programming, greedy algorithms, searching and hashing, heaps, strings, divide and conquer, and computational geometry. Each topic has its own page with interactive visualizers.

## How it is built

- **Server:** a thin ASP.NET Core MVC app (.NET 10). One controller serves a static Razor view per topic; there is no database.
- **Algorithms:** nearly all logic runs in the browser. `wwwroot/js/algorithm-core.js` is the single source of truth for every algorithm and produces the step-by-step frames the page scripts render.
- **Languages:** English is the source text. Arabic is applied by translating the page as it renders, with right-to-left layout handled in CSS (`wwwroot/js/i18n.js` and `wwwroot/js/locales/`).

## Run locally

Requires the [.NET 10 SDK](https://dotnet.microsoft.com/download).

```bash
dotnet run
```

## Tests

The JavaScript tests use Node's built-in test runner (Node 18 or newer):

```bash
node --test test/algorithm-core.test.js
node --test test/i18n.test.js
```

`i18n.test.js` fails if any algorithm message is missing an Arabic translation.

## Docker

A multi-stage `Dockerfile` builds the site for `linux/amd64` and `linux/arm64`.

## License

[MIT](LICENSE). Free and open source.
