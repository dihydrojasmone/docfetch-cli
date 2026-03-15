# docfetch

A CLI tool that fetches, parses, and locally caches software documentation so you can read it entirely in your terminal — even offline.

## What It Does

- **Fetches** any documentation page by URL or shorthand alias
- **Parses** the HTML content, stripping navigation, sidebars, and other noise
- **Converts** the cleaned HTML into Markdown
- **Renders** the Markdown with syntax highlighting and formatting directly in your terminal
- **Caches** every fetched page to `~/.docfetch/` for instant offline access
- **Browse** your saved docs with an interactive menu

## Tech Stack

- **Node.js** (ES Modules)
- **commander** — CLI routing and argument parsing
- **cheerio** — HTML parsing and content extraction
- **turndown** — HTML to Markdown conversion
- **marked** + **marked-terminal** — terminal Markdown rendering with syntax highlighting
- **@inquirer/prompts** — interactive selection menu

## Installation

```bash
# Clone the repository
git clone https://github.com/your-username/docfetch.git
cd docfetch

# Install dependencies
npm install

# Link the CLI globally so you can use it from anywhere
npm link
```

After linking, the `docfetch` command will be available in your terminal.

## Usage

### Fetch a page by URL

Pass any documentation URL directly:

```bash
docfetch fetch https://expressjs.com/en/starter/hello-world.html
```

### Fetch using shorthand aliases

Instead of pasting full URLs, use the built-in shorthands:

**JavaScript (MDN):**

```bash
docfetch fetch js array.map
docfetch fetch js promise.all
docfetch fetch js string.replace
```

**Python (official docs):**

```bash
docfetch fetch python itertools
docfetch fetch python os.path
docfetch fetch python json
```

The resolved URL is printed so you always know what was fetched:

```
[alias] js array.map → https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
```

### Browse cached docs

Launch an interactive menu to browse and read everything you've already fetched:

```bash
docfetch list
```

Use the arrow keys to navigate and press Enter to select a topic. If your cache is empty, you'll see a friendly prompt to fetch some docs first.

### Clear the cache

Delete all cached documentation to free up space:

```bash
docfetch clear-cache
```

### Help

```bash
docfetch --help
docfetch fetch --help
```

## How Caching Works

When you fetch a page for the first time, the Markdown output is saved to `~/.docfetch/` using a directory structure derived from the URL. For example:

```
~/.docfetch/
├── developer.mozilla.org/
│   └── en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/
│       └── map.md
└── docs.python.org/
    └── 3/library/
        └── itertools.html.md
```

On subsequent fetches of the same URL, the cached file is read directly from disk with no network request — giving you full offline access.

## License

ISC
