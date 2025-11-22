<!--
This file guides AI coding agents (Copilot-style) so they can be immediately
productive in this repository. It is intentionally short and action-oriented.
If you update this file, preserve existing human-written sections and append
local findings under a "Local Findings" heading.
-->

# Copilot Instructions — Repository Discovery & Editing Guide

Purpose: enable an AI agent to quickly discover the project structure,
developer workflows, and concrete examples to make safe code changes.

1) First-step discovery (always run):
   - Run a recursive file listing to detect the language and manifests:

```powershell
Get-ChildItem -Path . -Recurse -Force | Select-Object FullName
```

   - Look for these files (in priority order): `README.md`, `package.json`,
     `requirements.txt`, `pyproject.toml`, `setup.py`, `pom.xml`, `build.gradle`,
     `Makefile`, `Dockerfile`, `*.sln`, `*.csproj`, `go.mod`.

2) If any of the above manifests exist, open them and extract:
   - Build command(s) and test command(s).
   - Primary entrypoint file(s) (e.g., `src/main`, `app.js`, `index.html`).

3) Big-picture analysis (what to look for):
   - Identify major components (web frontend, backend/service, CLI, tests).
   - Note service boundaries (HTTP servers, background workers, DB adapters).
   - Note external integrations from manifests (APIs, cloud SDKs, DB drivers).

4) Project-specific conventions (how to detect and report them):
   - If the repo contains a `src/` and `tests/` layout, prefer modifying `src`
     and adding tests under `tests/` following existing naming conventions.
   - If a `scripts/` or `tools/` folder exists, inspect scripts to learn
     local CLI usage and environment variables.

5) Making edits and merging this file if it exists:
   - Preserve any existing content in `.github/copilot-instructions.md`.
   - Append a **Local Findings** section summarizing facts discovered (files,
     build/test commands, entrypoints, conventions, and at least one concrete
     example of where to change code for common tasks).

6) Example of a useful local finding (template to copy into this file):
   - **Manifest:** `package.json` — build: `npm run build`, test: `npm test`.
   - **Entrypoint:** `src/server.js` starts an Express server on `PORT`.
   - **Conventions:** Unit tests live under `test/` and use `mocha`.
   - **Safe edit example:** To add a new API route, modify
     `src/routes/index.js` and add an integration test under `test/api`.

7) Safety and developer workflow rules (discoverable-only):
   - Do not run commands that modify remote state (e.g., `git push`) without
     explicit user confirmation.
   - If a CI config is present (e.g., `.github/workflows/*`), inspect it for
     test/build commands and mirror them locally when possible.

8) What to return in your change proposal:
   - Short summary: what changed, why, and files touched.
   - Commands to reproduce the change locally (build/test/run).
   - One-line instructions for a human reviewer explaining risks and
     configuration needed (env vars, DB, credentials — do not include secrets).

9) When you cannot find source files or manifests:
   - Report back: "No manifests found — please provide build/test commands
     or a README." Include the file listing output and suggest next actions.

--
Local Findings (placeholder): No repository files detected at the time this
instruction file was created. After you populate the repo, re-run steps 1–3
and add concrete examples above.
