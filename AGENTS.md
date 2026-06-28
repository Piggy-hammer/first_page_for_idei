# AGENTS.md

## Cursor Cloud specific instructions

### Project state
This repository currently contains only a single static file, `home_page.html` (presently empty). There is no package manager, dependency manifest, lockfile, or build system, so there is nothing to install.

### Services
There is one "service": serving the static HTML. The system already provides Python 3 and Node.js, so no install step is needed.

- Run (dev): `python3 -m http.server 8000` from the repo root, then open `http://localhost:8000/home_page.html` (or `http://localhost:8000/` for the directory listing).
- Lint / test / build: none exist yet (no tooling is configured).

When real application code and a dependency manifest are added, update this file and the Cursor environment update script accordingly.
