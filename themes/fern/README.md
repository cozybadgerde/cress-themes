# Fern

Fern is a documentation theme for Cress. It suits small software projects,
product manuals, and game guides with a mostly flat set of pages.

It requires Cress 1.x, from 1.1.0. Installation is described in the
[collection README](https://github.com/cozybadgerde/cress-themes/blob/trunk/README.md#install-a-theme).

Local heading and body fonts, ordered custom stylesheets, and trusted HTML
snippets use the standard [Cress customization settings](https://github.com/cozybadgerde/cress-themes/blob/trunk/README.md#customize-a-theme).
Without overrides, the theme keeps its default typography and styles.

## Navigation

Set `[navigation] main` in `cress.toml` to choose the pages and their order:

```toml
[navigation]
main = [
  { label = "Overview", url = "/" },
  { label = "Installation", url = "/install/" },
  { label = "User guide", url = "/user-guide/" },
  { label = "Reference", url = "/reference/" },
]
```

These are published page addresses, not Markdown filenames. Create the
corresponding pages before linking them.

On wide screens, the masthead and sidebar stay in place while the content and
footer scroll beside them. Long navigation lists scroll independently within
the sidebar. On narrow screens, a native "Navigation" disclosure above the
content opens the same links, and the whole page scrolls normally. The current
page is marked with bold, underlined text and a subtle background. Footer
navigation stays separate.

Fern uses only Cress's existing main and footer navigation. It does not
discover pages, generate a page tree, or read custom navigation settings.
With main navigation empty, the reading column uses a layout without a sidebar.

Set `[brand.logo]` to show a logo beside the site title. Leave its `alt`
empty when the adjacent title already provides the same name.

## Pages and content

- Landing pages use the same compact heading and reading layout as ordinary
  pages. Use the home page to explain the project and link to a starting guide.
- Ordinary pages show the title, optional `excerpt`, dates, optional title
  image, and content.
- List pages show their title image before the introduction, followed by
  entries in the order Cress provides and pagination when needed. Entries work
  with or without images.
- The not-found page keeps the navigation and includes a link home.

Images retain their original proportions. Fern does not crop images, so the
image `focus` setting has no effect. Captions and alternative text come from
the site's content.

The layout spans the viewport, with a constrained reading width for prose.
Code blocks and tables share the prose column's width and scroll locally when
needed. Keyboard focus remains visible on links, navigation, disclosures, and
table wrappers.

Fern has no JavaScript, search, version selector, or generated table of
contents. Heading links authored in Markdown remain available.

## Color and typography

Text uses system sans-serif fonts on white. The sidebar, code blocks, and table
headers use a light neutral surface. Monospace is reserved for code.

The default accent is dark teal, `#17655d`. Set `[brand] color` in
`cress.toml` to change links and the current navigation text. Choose a color
with at least 4.5:1 contrast against white and check its contrast on the light
sidebar too.

Syntax colors are loaded only when `[syntax] highlight = true`. Setting it to
`false` keeps code plain. Fern uses no external fonts or other remote resources.

## Languages and settings

Fern includes English (`en`) and German (`de`) labels. It reads no
`[theme.custom]` settings. Navigation labels and documentation come from the
site.
