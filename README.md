# Cress themes

Themes for [Cress](https://github.com/cozybadgerde/cress), maintained by
Cozy Badger.

Browse the [themes overview](docs/THEMES.md) to compare screenshots, intended
uses, and layout choices. Each theme's README covers its settings and usage.

Each theme is a standalone package. Installing one doesn't require the others.
The current themes require Cress 1.1.0 or later within major version 1.
For Cress 1.0.0, use an older theme release whose manifest supports it.

## Install a theme

Cress reads local themes from the `themes/` folder of your site. To install
Foxglove into a site at `my-site/`:

```sh
curl -fLO https://github.com/cozybadgerde/cress-themes/releases/latest/download/foxglove.zip
mkdir -p my-site/themes
unzip foxglove.zip -d my-site/themes
```

Then select it in `my-site/cress.toml`:

```toml
[theme]
name = "foxglove"
```

Preview the result with `cress site preview my-site`. The archive contains
the complete theme folder as real files; Git is not required.

To update a theme, replace its whole folder with the new version. Don't merge
the files. Use the same download URL with another theme's name to install it.
The `latest` URL becomes available after the first final release is published.
For prereleases or older versions, download from the
[releases page](https://github.com/cozybadgerde/cress-themes/releases).

All themes share the collection release version, including unchanged themes.
Starting with 1.1.0, the collection follows the Cress major/minor release line
it targets. Patch releases can ship theme fixes separately. Each theme's
`theme.json` defines compatibility. The [release guide](docs/RELEASE.md)
explains versioning and signature verification.

Each theme's `theme.json` lists the Cress versions it supports, and its README
lists its languages and settings. The
[Cress user guide](https://github.com/cozybadgerde/cress/blob/trunk/docs/USER.md)
covers sites and theme selection.

## Upgrade to 1.1.0

The jump from collection 0.3.0 to 1.1.0 matches the Cress release line.
Upgrade Cress to 1.1.0 before installing these themes. If you stay on Cress
1.0.0, keep the themes from collection 0.3.0.

Back up any local theme edits, then replace the complete installed theme
folder with the new archive. Keep your site's content and `cress.toml`;
neither needs rewriting. Reapply local theme edits deliberately rather than
merging old template files into the new package.

Default layouts and typography stay the same. Custom fonts, stylesheets,
and HTML snippets are optional and use the settings below.

## Customize a theme

All themes support Cress's standard font, stylesheet, and HTML snippet
settings. They are optional; without them, each theme keeps its default
appearance. Add only the settings you need to your site's `cress.toml`.

### Local fonts

Place licensed WOFF2 fonts under `static/fonts/` and assign either or both
roles:

```toml
[brand.fonts]
heading = "static/fonts/heading.woff2"
body = "static/fonts/body.woff2"
```

The heading font applies to headings and the site title; themes with
display-style introductions may use it there too. The body font applies to
reading and utility text. Code keeps its monospace font. Each role falls back
to the theme's original font stack if its custom font cannot load. Use
variable fonts when you need multiple weights. Fonts are served locally;
remote font URLs are not supported.

### Custom stylesheets

Put CSS files under `static/` and list them in the order they should load:

```toml
[styles]
custom = ["static/css/details.css", "static/css/overrides.css"]
```

Custom stylesheets load after theme styles, syntax highlighting, and brand
overrides. Cress publishes their contents unchanged and adds the site path
prefix to stylesheet and configured font URLs. Use relative URLs inside CSS
when the site may live below a path prefix. Selectors that depend on theme
internals may need updating when you switch or update themes.

### HTML snippets

Store trusted HTML fragments in a site folder such as `snippets/`, outside
`static/`, `themes/`, `public/`, and `.cress/`:

```toml
[snippets]
head = ["snippets/integration-head.html"]
body_end = ["snippets/integration-footer.html"]
```

Head fragments appear inside `<head>`; body-end fragments appear immediately
before `</body>`. Both groups keep their configured order. Cress inserts the
HTML as written, without evaluating it as a theme template. Only use
fragments you trust: visitors' browsers may run their scripts or contact
external services.

Builds include configured snippets. Preview omits them by default; to
include them explicitly, run:

```sh
cress site preview --include-snippets my-site
```

## Documentation

- [Themes overview](docs/THEMES.md): screenshots and details for each theme.
- [Developer guide](docs/DEVELOPER.md): preview themes and run the checks.
- [Release guide](docs/RELEASE.md): sign tags, publish releases, and verify
  assets.
- [Cress user guide](https://github.com/cozybadgerde/cress/blob/trunk/docs/USER.md):
  create, configure, preview, and build a site.
- [Cress theme developer guide](https://github.com/cozybadgerde/cress/blob/v1.2.0/docs/THEME-DEVELOPMENT.md):
  theme structure, templates, and settings.

## Contact

Contact Cozy Badger:

- Website: [cozybadger.de](https://www.cozybadger.de/)
- Email: [hello@cozybadger.de](mailto:hello@cozybadger.de)
- Development: [devel@cozybadger.de](mailto:devel@cozybadger.de)
- GitHub: [cozybadgerde](https://github.com/cozybadgerde/)
- LinkedIn: [cozybadgerde](https://www.linkedin.com/company/cozybadgerde)

## License

[BSD 3-Clause](LICENSE) © Daniel Schier
