# Calendula

Calendula is a food-journal theme for recipe writers and small food
producers. It pairs warm paper colors with editorial typography and
photographs set like prints in a notebook.

It requires Cress 1.x, from 1.1.0. Install it as described in the
[collection README](https://github.com/cozybadgerde/cress-themes/blob/trunk/README.md#install-a-theme).

Local heading and body fonts, ordered custom stylesheets, and trusted HTML
snippets use the standard [Cress customization settings](https://github.com/cozybadgerde/cress-themes/blob/trunk/README.md#customize-a-theme).
Without overrides, the theme uses system fonts and its default colors.

## Pages

- Landing pages pair the title and optional excerpt with the title image.
  The image sits beside the text on wide screens and above it on narrow
  screens. The Markdown body follows in a reading column. Add links to
  featured stories in that body.
- List pages show entries in Cress order as ruled rows. Each entry includes
  its title, dates, excerpt, and optional image. Entries without images use
  the full row.
- Ordinary pages use a narrow reading column for articles and recipes.
  Recipe writers can use Markdown headings, lists, tables, and photographs;
  the theme does not require recipe-specific metadata.
- The not-found page provides a link home.

## Images

Landing and list images use a 4:3 crop. Article title images use a 16:9
crop. Use `focus` in image settings to adjust the crop. Images in the body
keep their proportions. Photographs use a paper mat, a small tape detail,
and captions below the image.

## Color and typography

The theme follows the visitor's light or dark color preference. Links use a
tomato-red accent on warm paper. Set `[brand] color` in `cress.toml` to
change the accent. Choose a color with at least 4.5:1 contrast against the
paper background.

Headings use the system serif stack, and body text uses the system sans-serif
stack.

## Languages and settings

Calendula includes English (`en`) and German (`de`) labels. It reads no
`[theme.custom]` settings. A site title, logo, and navigation are optional.
