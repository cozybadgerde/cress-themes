# Developer guide

This guide covers working on the themes in this repository. For theme
structure, templates, and settings, follow the
[Cress theme developer guide](https://github.com/cozybadgerde/cress/blob/trunk/docs/THEMES.md).

Run the commands below from the repository root.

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
Use generic alternative text and a placeholder caption. Change only the
selected theme name between sites; do not enable theme-specific settings.

Capture the landing page at 1440 by 900 CSS pixels, with a device scale
factor of 1, English locale, light color scheme, and reduced motion.
Wait for local fonts and images to finish loading, return to the top, and
capture the viewport rather than the full page. Save WebP at quality 80 to
`docs/assets/<theme>.webp`. Use a 390 by 900 viewport for the corresponding
mobile review, but keep those review images under `tmp/`.

The fixtures and capture settings stay the same; each theme keeps its own
layout. Update screenshot descriptions and remove obsolete photo credits
when replacing sample photographs with placeholders.

## Run the checks

Before sending a change, run the checks with [mise](https://mise.jdx.dev/):

```sh
mise run check
```

They lint Markdown, check spelling and TOML, and build every theme in English
and German with the Cress version pinned in `mise.toml`. CI runs the same
checks. Format TOML files with `mise run fmt`.

The [release guide](RELEASE.md) covers packaging, signing, and publishing.
