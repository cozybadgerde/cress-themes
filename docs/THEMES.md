# Themes overview

Compare the themes below by the content you publish and the layout you
prefer. Each theme is a standalone Cress package with English and German
labels. See its `theme.json` for Cress compatibility and the
[collection README](../README.md#install-a-theme) for installation.

## Before you choose

To preview a theme with your own content, create a site with Cress as
described in the
[user guide](https://github.com/cozybadgerde/cress/blob/trunk/docs/USER.md).
Check the theme's `theme.json` against your Cress version before installing.

## Choose a theme

| Theme | Choose it for | Main distinction |
|-------|---------------|------------------|
| [Foxglove](#foxglove) | Articles, newsletters, and publications | Magazine layout with a full-width lead entry and an editorial grid. |
| [Bluebell](#bluebell) | Business, product, and personal sites | Rounded glass panels with automatic light and dark appearance. |
| [Mariposa](#mariposa) | Menus, opening hours, and local news | Serif broadsheet with ruled tables and columns. |
| [Calendula](#calendula) | Food journals, recipes, and food stories | Warm paper, taped photographs, and an editorial landing page. |
| [Iris](#iris) | Photography, artwork, and project portfolios | Poster typography and uncropped images at different scales. |
| [Woodruff](#woodruff) | Small software and product companies | Forest colors, a full-width hero, and a frosted title card. |
| [Aster](#aster) | One product and its story | Image-led landing page with an optional primary action. |
| [Fern](#fern) | Documentation, manuals, and game guides | Stationary desktop navigation and a compact reading layout. |
| [Yarrow](#yarrow) | Personal CVs, stories, and reviews | Portrait-led personal catalogue with a readable Markdown CV. |

All themes provide landing, list, ordinary, and not-found pages. The sections
below describe their differences. Each links to the theme's README for page
behavior, image handling, colors, and settings.

Every screenshot uses the same default Cress scaffold, generic placeholder
images, and a 1440 by 900 viewport in light mode. Only the selected theme
changes. The [developer guide](DEVELOPER.md#comparable-screenshots) describes
the capture settings.

## Foxglove

![Foxglove scaffold landing page: a white headline on a magenta block with a generic placeholder image.](assets/foxglove.webp)

A magazine theme for publications and businesses that publish long articles.
Headlines use the heaviest system font weight. Page titles and list entries
without images sit on solid magenta or ink blocks. List pages lead with one
full-width entry above a grid.

It works with an article archive that mixes entries with and without images.
Title images use fixed crops, while images inside articles retain their
original proportions. Large pull quotes suit short, quotable passages.

Read the [Foxglove README](../themes/foxglove/README.md) for page layouts,
image crops, and brand-color settings.

## Bluebell

![Bluebell scaffold landing page: a frosted hero card and rounded placeholder image over soft color fields.](assets/bluebell.webp)

A rounded theme for small businesses, products, and personal sites. Content
sits on frosted glass panels over color fields made from the brand color. It
follows the visitor's light or dark setting. List pages show an even grid of
cards.

Title images are cropped to fit their frames. Panels become solid when
background blur is unavailable or reduced transparency is requested. The
brand color shapes the background fields as well as links and buttons.

Read the [Bluebell README](../themes/bluebell/README.md) for image settings,
logo requirements, and accessibility fallbacks.

## Mariposa

![Mariposa scaffold landing page: a ruled serif masthead, a large headline, and a generic placeholder image.](assets/mariposa.webp)

A broadsheet theme for restaurants, cafés, and food trucks. Text is set in
serif system fonts on off-white newsprint, with heavy and thin rules between
sections. Landing pages stack their text in a single reading column, with
wider section headings and tables. Tables suit menus and price lists.

List pages start with one full-width entry, then use ruled columns. This
suits businesses mixing practical information with short updates. Title
images are cropped; images inside the text retain their proportions.

Read the [Mariposa README](../themes/mariposa/README.md) for page layouts,
table styling, and image settings.

## Calendula

![Calendula landing page: warm paper, a taped food photograph, and an editorial title.](assets/calendula.webp)

A food-journal theme for recipe writers and small food producers. The
landing page pairs its title and optional excerpt with a captioned image.
The Markdown body can link to featured stories. List pages arrange entries
as ruled rows instead of cards.

Article pages use a narrow reading column. Images keep their proportions
inside articles, while title and list images use fixed crops. Recipes use
ordinary Markdown headings, lists, and tables.

Read the [Calendula README](../themes/calendula/README.md) for page layouts,
image behavior, and typography.

## Iris

![Iris scaffold landing page: oversized poster lettering on acid yellow above a generic placeholder image.](assets/iris.webp)

An image-first portfolio for photographers, artists, and tattoo studios.
Landing pages use oversized condensed lettering and acid-yellow fields above
black portfolio sections. Image scales vary without cropping, and project
pages keep longer text on light reading sheets. Anton is bundled locally.

Project lists keep titles, dates, and captions visible without hovering.
The yellow poster color stays fixed; the brand color only changes links on
light reading sheets. Add selected images and project links to the landing
page's Markdown content.

Read the [Iris README](../themes/iris/README.md) for portfolio setup, image
behavior, and color customization.

## Woodruff

![Woodruff scaffold landing page: a floating pill menu and frosted title card over a generic placeholder image.](assets/woodruff.webp)

A soft forest theme for small software and product companies. Light serif
headings sit on linen paper, the menu floats as a frosted pill, and images,
code, and list cards have rounded double frames. Landing pages open with a
full-width hero and a frosted title card.

The theme has a light appearance only. Prefer calm product imagery behind
the frosted card; landing images fill their frame and may be cropped. Set a
landing-page excerpt to give the title card supporting text.

Read the [Woodruff README](../themes/woodruff/README.md) for hero content,
image settings, and brand-color behavior.

## Aster

![Aster scaffold landing page: a large generic placeholder image behind an oversized title card.](assets/aster.webp)

An editorial theme for presenting one product, from physical goods to an
app. A large opening image leads into a product story with room for
photographs and captions. Sans-serif text and a reading column support
longer explanations.

Navigation stays at the top while scrolling. An optional landing action can
link to a shop, subscription, or contact page. The landing hero may crop its
image; ordinary-page images keep their original proportions.

Read the [Aster README](../themes/aster/README.md) for the landing action,
logo support, and image settings.

## Fern

![Fern scaffold landing page: stationary sidebar navigation beside the default title, placeholder image, and introduction.](assets/fern.webp)

A documentation theme for small projects, manuals, and game guides.
Navigation stays in a stationary sidebar on wide screens and a native
disclosure on phones. A sans-serif reading column keeps code blocks and wide
tables contained.

The home page uses the same compact reading layout as ordinary pages.
Configure the navigation links and their order in `cress.toml`. Images keep
their proportions, and wide code or tables scroll within the reading column.
Fern has no JavaScript, search, or generated table of contents.

Read the [Fern README](../themes/fern/README.md) for navigation setup,
content behavior, and syntax highlighting.

## Yarrow

![Yarrow scaffold landing page: a portrait image beside a large title on a warm background.](assets/yarrow.webp)

A personal catalogue for a CV, journal, and reviews. The landing page pairs
a portrait with the title and optional introduction, then presents the
Markdown body in a reading column. Lists use ruled entries with room for
photographs and excerpts.

The landing portrait is cropped; other images keep their proportions. The
theme works without a portrait or logo.

Read the [Yarrow README](../themes/yarrow/README.md) for page layouts,
image handling, colors, and typography.

## Next steps

- [Install a theme](../README.md#install-a-theme): add the theme you chose to
  your site.
- [Customize a theme](../README.md#customize-a-theme): change fonts, styles,
  or add HTML snippets.
- [Developer guide](DEVELOPER.md): create or contribute a theme to this
  collection.
