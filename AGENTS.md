# Copilot instructions

## Build, lint, and preview

Run repository checks from the repository root:

```sh
mise run check
```

`mise run check` is the CI-equivalent check. It runs Markdown linting,
spelling, TOML format and syntax checks, and builds every theme in English
and German with the Cress version pinned in `mise.toml`. Format TOML files with:

```sh
mise run fmt
```

Run an individual check when working on one area:

```sh
mise run check:markdown
mise run check:spelling
mise run check:toml-format
mise run check:toml
mise run check:themes
```

There is no unit-test suite. To build one theme in one language, use the
same Cress scaffold pattern as `check:themes`:

```sh
theme=foxglove
language=en
site=$(mktemp -d)
cress site init "$site" >/dev/null
mkdir "$site/themes"
cp -R "themes/$theme" "$site/themes/"
sed -e "s/^name = \"poppy\"$/name = \"$theme\"/" \
  -e "s/^language = \"en\"$/language = \"$language\"/" \
  -e "s|^# host = \"https://example.org\"$|host = \"https://example.org\"|" \
  "$site/cress.toml" >"$site/cress.toml.new"
mv "$site/cress.toml.new" "$site/cress.toml"
cress site build "$site"
```

For interactive work, create `tmp/demo`, copy the changed theme into its
`themes/` folder, set `name` in `tmp/demo/cress.toml`, and run:

```sh
cress site preview tmp/demo
```

Copy the theme into the demo again after each source change. `tmp/` is
ignored and is the appropriate place for generated preview sites.

## Architecture

This repository distributes standalone Cress 1.x themes. Each directory under
`themes/` is an independent package and may be downloaded or copied without
the other themes.

Every theme package contains:

- `theme.json`: package name, package version, minimum Cress version, and
  supported Cress major version.
- `templates/`: Cress Go HTML templates.
- `public/`: CSS and theme-owned public assets.
- `locales/en.toml` and `locales/de.toml`: localized UI labels.
- `README.md`: theme-specific pages, images, colors, and settings.

The repository has no application or build source outside the theme packages.
The shared `mise.toml` pins Cress and the lint tools, defines all
CI checks, and is the source of truth for validation commands. GitHub Actions
run `mise run check`; the release workflow also packages and signs one ZIP
archive per theme.

## Theme conventions

- Keep all themes structurally independent. Do not add imports or asset
  dependencies between theme directories.
- Use the standard template set: `shared.gohtml`, `landing.gohtml`,
  `list.gohtml`, `page.gohtml`, and `404.gohtml`. Shared page shells, metadata,
  navigation, dates, image helpers, and pagination belong in `shared.gohtml`.
- Render user-facing labels through `{{label "key"}}`. Add matching keys to
  both English and German locale files; do not hard-code English labels in
  templates.
- Reference package assets through Cress helpers such as
  `{{asset "site.css"}}`; keep theme CSS and assets in `public/`.
- Keep `theme.json` compatibility values accurate. All theme versions track
  the collection release version; do not bump themes during unreleased work.
- Preview every page type in both wide and narrow viewports: landing, list
  with and without images, ordinary article, tour, and 404.
- Preserve keyboard access, skip navigation, image alternatives, figure
  captions, and visible focus styles. Check brand colors for contrast.

## Release conventions

Starting with 1.1.0, collection major/minor versions follow the targeted Cress
release line. Theme fixes may ship as separate patch releases; manifests
remain the source of truth for compatibility.

Collection tags use SemVer such as `v1.1.0` or `v1.1.0-pre.0`. Before every
release, set every theme's `theme.json` version to the collection's
major.minor.patch version, including themes whose content has not changed.
Prerelease tags and build metadata use the same target final theme version,
so a prerelease can be promoted on the same commit.

Follow the release guide's local, CI, and published-asset sign-off gates.
Local package tests do not replace verification of the signed prerelease.

Compare theme directories with the applicable previous collection tag to
describe changes. The release workflow rejects any theme whose version does
not match the collection's major.minor.patch version.

Published archives contain one complete theme directory and the BSD license;
they must contain real files rather than symlinks. Update a theme by replacing
the complete installed theme directory, not by merging files.
