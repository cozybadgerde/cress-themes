# Aster

Aster is an editorial product theme for Cress. It opens with a large
photograph, then gives the product's story room to unfold through text and
images. It suits a single product, from physical goods to an app.

It requires Cress 1.x, from 1.1.0. Installation is described in the
[collection README](https://github.com/cozybadgerde/cress-themes/blob/trunk/README.md#install-a-theme).

Local heading and body fonts, ordered custom stylesheets, and trusted HTML
snippets use the standard [Cress customization settings](https://github.com/cozybadgerde/cress-themes/blob/trunk/README.md#customize-a-theme).
Without overrides, the theme keeps its default typography and styles.

## Pages

- Landing pages put the title, optional `excerpt`, and optional action over
  a large title image. Without an image, the title appears on a plain surface.
- Ordinary pages use a reading column and show their title image without
  cropping.
- List pages show entries in the order Cress provides, with or without images.
  Their title image appears before the introduction.
- The not-found page includes a link home.

The site navigation stays at the top as visitors scroll. Set `[brand.logo]`
in `cress.toml` to show a logo beside the site title. Leave its `alt` empty
when the adjacent title already provides the same name.

Landing title images fill the hero and may be cropped. Set `focus` in the
image settings to keep the important part in view. Other images keep their
proportions. Captions and alternative text come from the site's content.

## Set the landing action

Set both values in `cress.toml` to show a primary action on the landing page:

```toml
[theme.custom]
action_label = "Visit the shop"
action_url = "https://example.org/shop/"
```

Use the destination and wording that suit the product, such as a shop,
subscription, store overview, or contact page. If either value is missing,
the action is hidden. A paragraph containing only a link in the landing
page's Markdown is also styled as an action.

Use a full URL for external destinations. For a local destination, include
the site's path prefix in `action_url` if the site is hosted below a folder:
Cress does not add that prefix to custom settings.

Use headings in the landing page content to organize the story. Cress gives
them link targets that can be used in site navigation. Add images and
captions in the page content for the product, its process, and its context.

## Color and typography

The default accent is a dark red. Set `[brand] color` in `cress.toml` to
change links and action backgrounds. Choose a color that has at least 4.5:1
contrast against white and check it on the theme's light background.

Text uses the locally bundled DM Sans by the DM Sans Project Authors, licensed
under the [SIL Open Font License 1.1](public/fonts/DM-SANS-OFL.txt). No
external font service is needed.

## Languages and settings

Aster includes English (`en`) and German (`de`) labels. The optional
`[theme.custom]` action values are site content and are not translated by
the theme.
