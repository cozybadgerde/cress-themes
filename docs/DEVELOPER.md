# Developer guide

Create, preview, and check themes for this collection.

## Before you start

This guide is for contributors familiar with HTML, CSS, and Go HTML
templates. For the theme structure, templates, and settings, follow the
[Cress theme developer guide](https://github.com/cozybadgerde/cress/blob/v1.2.0/docs/THEME-DEVELOPMENT.md).

Check out this repository and install [mise](https://mise.jdx.dev/). Install
the tools pinned in `mise.toml` from the repository root:

```sh
mise install
```

Run the commands below from the repository root.

## Create a theme

Create the theme files with Cress:

```sh
cress theme init my-theme
```

Replace `my-theme` with an unused theme name. The command creates
`themes/my-theme/` with `theme.json`, the standard templates, `public/site.css`,
and English labels in `locales/en.toml`.

Adapt the scaffold to this collection:

- Review `theme.json`. Keep its name equal to the folder name, set its version
  to match the other themes, and declare the supported Cress versions.
- Add `locales/de.toml` with German translations. Keep label keys in sync
  between both languages and render UI labels through `{{label "key"}}`.
- Keep each theme self-contained, including its templates and public assets.
- Add a theme README describing page layouts, image handling, colors, any
  custom settings, and bundled asset licenses.

Follow [Preview a theme](#preview-a-theme), replacing `foxglove` with your
theme's name. Check it in English and German. Add a
[comparable screenshot](#comparable-screenshots) under `docs/assets/` and an
entry in the [themes overview](THEMES.md), linking to the theme's README.
Run the [repository checks](#run-the-checks) before submitting the theme.

## Preview a theme

To try a theme from this repository, create a test site and copy the theme
into it:

```sh
mkdir -p tmp
cress site init tmp/demo
mkdir -p tmp/demo/themes
cp -R themes/foxglove tmp/demo/themes/
```

Set `name = "foxglove"` in `tmp/demo/cress.toml` and run
`cress site preview tmp/demo`. Copy the theme again after each change. The
`tmp/` folder is ignored by Git.

Check every page type with real content: the landing page, a list with and
without images, a long article, `/tour/`, and `404.html`. Check narrow and
wide windows and keyboard focus.

## Comparable screenshots

Use the default scaffold from the Cress version pinned in `mise.toml` for
every theme. Keep its title, navigation, logo, content, and static assets
identical. Enable `[site.image]` with `src = "/images/placeholder.svg"`
and copy `content/index.assets/placeholder.svg` to
`static/images/placeholder.svg`.
Use generic alternative text and a placeholder caption. Leave `[theme.custom]`
empty and change only the selected theme name between sites.

Capture the landing page at 1440 by 900 CSS pixels, with a device scale
factor of 1, English locale, light color scheme, and reduced motion.
Wait for local fonts and images to finish loading, then return to the top.
Capture a single viewport and save it as WebP at quality 80 to
`docs/assets/<theme>.webp`. Use a 390 by 900 viewport for mobile review and
save those images under `tmp/`.

The fixtures and capture settings stay the same; each theme keeps its own
layout. Update screenshot descriptions and remove obsolete photo credits
when replacing sample photographs with placeholders.

## Run the checks

Before sending a change, run the checks with [mise](https://mise.jdx.dev/):

```sh
mise run check
```

They lint Markdown, check spelling and TOML, and build every theme in English
and German with the Cress version pinned in `mise.toml`. Theme builds cover
the default scaffold plus heading-only, body-only, and paired font settings.
Each customization build uses a deployment prefix, two ordered stylesheets,
and two snippets in each document position. Cress checks stylesheet and
snippet placement on every rendered page, including the 404 page. Additional
checks verify font declarations and unchanged published CSS and font files.

Font fixtures check publishing and template wiring, not browser decoding.
For visual checks, use real WOFF2 fonts and inspect heading/body separation,
fallbacks, code typography, and narrow layouts. Keep each theme's default
appearance unchanged when no customizations are configured.

Preview omits snippets unless started with `--include-snippets`. Only enable
them when you intend to run their trusted HTML in visitors' browsers. See the
[customization guide](../README.md#customize-a-theme) for configuration.

CI runs the same checks. Format TOML files with `mise run fmt`.

## Next steps

- [Cress theme developer guide](https://github.com/cozybadgerde/cress/blob/v1.2.0/docs/THEME-DEVELOPMENT.md):
  the theme contract, templates, and settings.
- [Themes overview](THEMES.md): compare the collection's themes and their
  screenshots.
- [Release guide](RELEASE.md): package, sign, and publish the collection.
