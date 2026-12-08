# Project Manager

A small browser-based progress tracker built with HTML, CSS, and plain JavaScript.

Choose one of three sample projects, enter a whole percentage from 0 to 100, and select **Save**. Only the selected card updates. Completed cards turn green and show **Completed!**. Use **Display/Hide Projects** to toggle the cards.

Progress is saved in local browser storage. It does not sync across browsers or devices. Clearing site data restores the sample values. The tracker has no accounts, backend, or project creation interface.

## Run locally

From this folder run `python -m http.server 8000 --bind 127.0.0.1` and open <http://localhost:8000/>. Python serves the files for local testing. The application itself requires no build or installed dependencies.

## GitHub Pages

The entry point is `index.html`. Publish from the root of the main branch using GitHub Pages branch deployment.
