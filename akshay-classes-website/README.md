# Akshay Classes — Portable Website Bundle

This folder contains the self-contained static HTML, CSS, JavaScript, fonts, and image assets for the website. You can download or copy this folder anywhere and launch it on `localhost` with **no extra software installation required**.

## How to Launch on Localhost

- **macOS (double-click):** Double-click **`start-localhost.command`** in Finder (do not double-click `.sh`, as macOS opens `.sh` files in a text editor instead of running them).
  - Or in Terminal: `./start-localhost.sh`
- **Windows (double-click):** Double-click **`start-localhost.bat`** (uses built-in Windows PowerShell—no Python or Node.js needed).
- **Linux:** Run `./start-localhost.sh` in your terminal.

Your browser will open automatically at `http://localhost:8080/` (or the next free port if `8080` is already in use). To specify a custom port, pass it as an argument (e.g. `./start-localhost.sh 3000` or `start-localhost.bat 3000`).

## Contents

- `index.html` — Main webpage
- `_astro/` — Compiled CSS, interactive JavaScript bundles, and self-hosted fonts (Inter & Poppins)
- `assets/` — Brand logo (`logotype.svg`)
- `favicon.*`, `apple-touch-icon.png`, `web-app-manifest-*.png`, `site.webmanifest` — App icons & manifest
- `start-localhost.command` — macOS Finder double-click launcher
- `start-localhost.sh` — macOS / Linux terminal launcher
- `start-localhost.bat` & `_server.ps1` — Zero-dependency Windows launcher
