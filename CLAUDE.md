# CLAUDE.md

## Project overview

A small ToDo web app. Everything runs in the browser: no server, no database, no frameworks, no build step. Hosted on GitHub Pages.

## Core features

- **Add task**: type in the input and press Enter or click the Add button.
- **Toggle done**: checking the checkbox marks the task done and shows it with a strikethrough; unchecking reverses it.
- **Delete task**: each task has a delete button that removes it.
- **Persist across reloads**: tasks are saved to `localStorage` and restored on page load.

## Stack

- HTML, CSS, vanilla JavaScript only
- `localStorage` for all data (no backend)
- GitHub Pages for hosting

## Constraints

- No frameworks or libraries (no React, jQuery, etc.).
- No build step, bundler, transpiler, or package manager. Files are served as written.
- No server or database. All state lives in the browser.
- Use relative paths for assets so the site works from a GitHub Pages subpath.

## How to run

Open `index.html` directly in a browser (double-click it, or `open index.html` on macOS). No install or server needed.

## Deploy

Push to GitHub and enable GitHub Pages (Settings → Pages → deploy from the main branch root). `index.html` must be at the repository root.

## Suggested file layout

```
index.html   # markup
style.css    # styles
script.js    # app logic
```

## Conventions

- Keep code simple and readable; plain ES6+ JavaScript.
- Store tasks as a JSON array under a single `localStorage` key, e.g. `[{ id, text, done }]`.
- Save to `localStorage` after every change (add, toggle, delete); render from that state on load.
- Escape or use `textContent` for user-entered text (never `innerHTML` with raw input).
- Ignore empty or whitespace-only task input.
- Test manually in the browser: add, toggle, delete, then reload to confirm persistence.
