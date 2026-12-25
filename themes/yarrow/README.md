# Yarrow

Yarrow is a personal catalogue theme for Cress. It puts a portrait and
introduction above a Markdown CV, with reading-focused pages for stories and
reviews.

It requires Cress 1.x, from 1.1.0. Installation is described in the
[collection README](https://github.com/cozybadgerde/cress-themes/blob/trunk/README.md#install-a-theme).

Local heading and body fonts, ordered custom stylesheets, and trusted HTML
snippets use the standard [Cress customization settings](https://github.com/cozybadgerde/cress-themes/blob/trunk/README.md#customize-a-theme).
Without overrides, the theme keeps its default typography and styles.

## Pages

- Landing pages place the title and optional excerpt to the image's left.
  The Markdown body follows in a reading column. Use headings, lists, and
  tables to organize the CV. Add links to contact details or other pages in
  the body or site navigation.
- Ordinary pages show the title, optional excerpt, dates, title image, and
  body. Images in the body retain their proportions.
- List pages show entries in the order Cress provides, with their dates,
  excerpts, and images when available. They work for both a journal and an
  equipment section, including entries without images.
- The not-found page provides a link home.

Create separate list pages for the journal and equipment sections and add
their links to the site navigation. Add individual stories and reviews as
ordinary pages in those sections.

## Images

The landing title image sits on the right on wide screens and is centered
above the title on narrow screens. It is cropped to a 4:5 portrait.
Use `focus` in its
image settings to adjust the crop. Other title images, list images, and body
images keep their original proportions and have rounded corners.
Short captions sit in a softly outlined pill inside a bottom-left cutout
when the image has room. Long captions and captions on small images sit
below the photo, with their full text and links.
The landing page also works without a title image.

A small local script checks caption fit after images load and on resize.
Without JavaScript, all captions appear below their images. Code captions
always remain below their blocks.

## Navigation

List titles stay underlined. With JavaScript enabled, navigation links to
section lists such as `/journal/list/` also indicate the current section on
its articles. If sections are nested, the most specific matching link wins.
Exact current-page links are indicated without JavaScript.

## Color and typography

The default link color is rust, `#8b3e2d`, on a warm paper background. Set
`[brand] color` in `cress.toml` to change the link color. Choose a color
with at least 4.5:1 contrast against the background.

Headings use Alegreya by Juan Pablo del Peral, bundled locally under the
[SIL Open Font License 1.1](public/fonts/ALEGREYA-OFL.txt). Body text uses
the system sans-serif font. No external font service is needed.

## Languages and settings

Yarrow includes English (`en`) and German (`de`) labels. It reads no
`[theme.custom]` settings. A site title, logo, and navigation are optional.
