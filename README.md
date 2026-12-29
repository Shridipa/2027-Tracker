# Year in Motion

A gentle, game-like 2027 personal growth tracker. The original vanilla HTML, CSS and JavaScript implementation has been retained and extended.

## Run locally

You do not need a build step or package installation.

1. Open this folder in VS Code.
2. Start a local static server (for example, the **Live Server** VS Code extension), or run `python -m http.server 8000` in this folder.
3. Visit `http://localhost:8000`.

Opening `index.html` directly also works in modern browsers, although a local server is recommended.

## Included

- Isometric goal world that grows as monthly check-ins are recorded.
- Create, edit, search and delete resolutions, with undo for deletion.
- Monthly status check-ins and short reflections.
- Daily mood, accomplishment and tomorrow-intention journal.
- Reflection archive, progress overview and monthly heatmap.
- JSON export and restore so personal data can be backed up or moved between browsers.
- Local goat mascot asset, responsive layout and reduced-motion support.

## Data and privacy

This version stores data in the browser's `localStorage` on the device where it is used. It does **not** yet have cloud sync, user accounts or a shared database. Use **Insights → Export my data** to make a backup before clearing browser data or changing devices. The import option restores a previously exported JSON backup.

## Project files

- `index.html` — app screens and accessible form markup.
- `app.js` — application state, rendering and interactions.
- `tokens.css` — palette and typography variables.
- `components.css` — shared control styles and accessibility defaults.
- `style.css` — page layout, responsive styling and visual details.
- `*.webp` — local Year of the Goat mascot artwork.

## Next production step

For multi-device access, add Supabase Auth and a PostgreSQL database with row-level security. Do not put service-role keys or other secrets in browser JavaScript. The current app is deliberately usable without credentials while that backend is configured.
