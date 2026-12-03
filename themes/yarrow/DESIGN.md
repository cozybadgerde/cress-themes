---
name: Yarrow
description: A warm-paper personal catalogue for experience, stories, and reviews.
colors:
  paper: "#f3eee4"
  sheet: "#faf8f2"
  ink: "#262821"
  muted: "#58594f"
  rule: "#b7ad9c"
  accent: "#8b3e2d"
  inset: "#e6e0d4"
  print-paper: "#ffffff"
  print-ink: "#000000"
typography:
  display:
    fontFamily: "Alegreya, Georgia, serif"
    fontSize: "clamp(3rem, 7.5vw, 6rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-.025em"
  body:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  reading:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.8
  lead:
    fontFamily: "Alegreya, Georgia, serif"
    fontSize: "clamp(1.4rem, 2.5vw, 2rem)"
    fontWeight: 400
    lineHeight: 1.35
  navigation:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: ".875rem"
    fontWeight: 600
    lineHeight: 1.65
---

# Design System: Yarrow

## Overview

Creative North Star: "The Field-Notes Catalogue"

Yarrow treats a personal site as a considered catalogue of experience and
writing. Warm paper, dark ink, a restrained rust accent, and locally bundled
editorial serif type distinguish titles and introductions from the calm
sans-serif reading voice. Fine rules organize the page instead of cards or
decorative elevation.

The site moves from a compact, ruled masthead into portrait-led introductions,
then gives long-form Markdown room to breathe. Configured navigation and
article links remain the primary routes; image use is optional and ordinary
content images keep their proportions. The theme supports a light palette and
switches to monochrome for print.

**Key Characteristics:**
- Paper-toned surfaces with ink-led text and a configurable rust link accent.
- Editorial Alegreya display paired with system sans-serif reading text.
- Fine rules, generous reading widths, and responsive image-led layouts.

## Colors

The palette pairs warm, low-contrast surfaces with dark text, quieter metadata,
and an accent reserved for navigation and selected content details.

### Primary

- **Rust accent** (`colors.accent`): Links, list markers, and checkbox accents;
  the site's configured brand color can override the default. Choose an
  override with at least 4.5:1 contrast against the page background.

### Neutral

- **Warm paper** (`colors.paper`): The page canvas.
- **Soft sheet** (`colors.sheet`): Selection foreground and the skip-link text
  surface.
- **Dark ink** (`colors.ink`): Main text, masthead and section rules, and the
  skip-link surface.
- **Quiet olive-gray** (`colors.muted`): Dates, image captions, and the 404
  code.
- **Aged rule** (`colors.rule`): Dividers in prose, tables, and story lists.
- **Parchment inset** (`colors.inset`): Inline code and preformatted blocks.
- **Print paper** (`colors.print-paper`) and **print ink**
  (`colors.print-ink`): Monochrome page and link colors in print.

**The Accent-as-Signpost Rule.** Use the accent to identify links and small
content markers, not as a large decorative surface.

## Typography

**Display Font:** Alegreya (with Georgia, serif); bundled locally.
**Body Font:** System UI (with platform sans-serif fallbacks).
**Label/Mono Font:** System monospace stack for code.

**Character:** Alegreya gives titles, quotations, and selected introductions
an editorial voice. System sans-serif keeps navigation, metadata, and the
long reading column familiar and efficient.

### Hierarchy

- **Display** (600, responsive 3–6rem, 1.05): Large page title; headings share
  the display family and a compact line height.
- **Lead** (400, responsive 1.4–2rem, 1.35): Optional introduction beside the
  landing portrait and the first landing-body paragraph.
- **Reading** (400, 1.125rem, 1.8): Long-form page and CV content, with a
  46rem maximum column.
- **Body** (400, 1rem, 1.65): Baseline text, including navigation and the
  general document shell.
- **Navigation** (600, .875rem): Compact primary navigation; links retain a
  2.75rem minimum target height.
- **Metadata** (400, .8125rem, 1.5): Dates and image captions use smaller,
  muted text.

**The Two-Voice Rule.** Keep Alegreya for editorial emphasis and headings;
keep utility text and sustained reading in the system sans-serif.

## Layout

The masthead, landing cover, and footer align to a shared responsive frame:
the outer gutter grows from 1.25rem to 4rem, while the centered frame caps at
84rem. The landing cover uses a 7:4 text-to-image grid when a portrait exists;
at widths up to 45rem it becomes one column, with the centered image before
the title.
Without an image, the text uses the available cover width.

Long-form content is centered in a 46rem column. Page headers, title images,
story lists, and pagination use a 64rem measure; selected prose images and
code blocks can break out to that wider measure. Story rows use a narrower
image column beside a wider text column and stack on small screens. The page
keeps responsive spacing with CSS `clamp()` values rather than a fixed
spacing scale.

## Elevation & Depth

The theme is flat: it defines no shadows. Depth comes from the contrast
between paper surfaces, inset code blocks, typography, whitespace, and thin
rules. The masthead and footer use stronger ink rules; content dividers use
the quieter rule color.

**The Rule-Over-Shadow Rule.** Separate content with whitespace and fine
dividers; do not add elevation to create hierarchy.

## Shapes

The theme uses flat editorial forms rather than rounded cards. Photos have
1rem rounded corners. Images retain their natural proportions except for the
landing portrait, which uses a 4:5 crop with configurable focus. Rules are one pixel
wide; the visible keyboard focus outline is three pixels with a four-pixel
offset.

## Components

### Navigation

The masthead is a flexible, ruled row; site identity and configured links can
wrap as needed. Main navigation is compact, with generous link targets and
underlines for hover, keyboard focus, and the current page or section.
Section context is a progressive enhancement based on configured list links.
Footer navigation
shares the same link language.

### Landing cover

The optional portrait and title form a broad editorial lead. The portrait
comes first in the document and on narrow screens; at wider sizes it occupies
four parts beside seven parts of title and introduction. The title is limited
to a short measure, and the standfirst uses the display face.

### Reading column

Prose uses a dedicated centered measure. Section headings begin with a top
rule; paragraphs and lists have consistent bottom spacing. Figures and code
blocks may break out wider than the text column, while captions stay muted
and close to their images.
Short captions use a soft outlined pill inside a page-colored bottom-left
notch when they fit within two lines and a small part of the photo. A local
script measures the rendered caption; long or cramped captions stay below.
Without JavaScript and in print, captions remain below the images. Code
captions never use the notch.

### Story rows

List entries are separated by horizontal rules, not cards. When an image is
present it sits beside the title, dates, and excerpt; the row stacks at the
small-screen breakpoint. Image-free entries remain supported. Titles keep a
quiet underline that darkens on hover or keyboard focus.

### Links and focus

Links are underlined with a clear offset; hover strengthens the underline.
Keyboard focus uses a visible outline, while the main landmark suppresses its
outline when focused through skip navigation.

## Do's and Don'ts

### Do

- **Do** keep the warm paper canvas, dark text, and restrained accent roles.
- **Do** preserve the theme's long-form reading measure and responsive frame.
- **Do** keep portrait cropping specific to the landing image; other images
  retain their proportions and captions.
- **Do** preserve underlines, visible keyboard focus, skip navigation, and
  accessible image alternatives.

### Don't

- **Don't** turn the catalogue into a repeated card grid; its lists use ruled
  rows.
- **Don't** apply the landing portrait's fixed crop to article or list images.
- **Don't** add shadows or rounded-card styling to replace the flat,
  rule-organized hierarchy.
