# Cozy Kitchen

## Overview

Cozy & Friendly is the first theme for the web boilerplate. Food photography leads; instructions stay legible at arm’s length. The Expo starter is separate. The Next.js implementation uses Tailwind v4. The [Cozy preset](src/design-system/themes/cozy.css) defines colors, shadows and fonts. It loads after [shared sizing and motion defaults](src/design-system/theme.css). See [how to swap presets](README.md#change-the-project-theme). Preview the results at `/ui-kit`. Pen and CSS are maintained separately.

Open [the Pen library](design/Warm-cozy.lib.pen) for editable variables, mode swatches, bilingual specimens and component origins. [Recipe detail](design/Recipe.pen) shows the same recipe in Light and Warm Dark. It currently uses a local snapshot of the library, not a live import. Keep [the sample photo](https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9) beside the screen as `tomato-penne.jpg`.

## Colors

Tangerine is the brand accent, not a reading color. The supporting shades and dark-mode mapping are a first pass for review. Rebrand by changing the values behind these roles, not individual components.

| Role       | Light   | Warm Dark | Use                               |
| ---------- | ------- | --------- | --------------------------------- |
| canvas     | #FFFAF0 | #1C1410   | Page                              |
| surface    | #FFFFFF | #2A1E18   | Ingredient list                   |
| raised     | #FFF3EB | #382820   | Alternate surfaces                |
| primary    | #FF7939 | #FF905C   | Primary action                    |
| on-primary | #2C1810 | #2C1810   | Action text and icons             |
| secondary  | #FFD166 | #FFDA85   | Step markers                      |
| text       | #2C1810 | #FFF5EB   | Titles and instructions           |
| muted      | #6B5344 | #D4BBAA   | Time, servings, quantities        |
| border     | #E8DDD4 | #503B30   | Decorative separators             |
| success    | #4A7C59 | #86C995   | Completion accent                 |
| error      | #D64535 | #FF8275   | Error accent                      |
| focus      | #A6390B | #FFAB80   | Keyboard focus against the canvas |

## Typography

Use Nunito for English headings and Nunito Sans for body copy and measurements. Use Huninn (粉圓體) for Traditional Chinese headings and Noto Sans TC for body copy. Check mixed lines such as “加入 60 ml 煮麵水” without synthesizing bold Huninn.

Proposed scale in px: display 40, H1 32, H2 24, H3 20, cooking instructions 18 with 1.6 line height, body 16, metadata and labels 14, captions 12. Never put cooking steps or quantities in captions.

## Layout

Comfortable density on a 4 px base. Use 20 px mobile and 40 px desktop page insets, 40 px between sections, 16 px grid gaps, 20 px card padding and 48 px minimum control heights. Let translated labels wrap and controls grow.

## Elevation & Depth

Use warm borders and soft diffused shadows. The Pen sample uses a 6 px vertical offset and 24 px blur. Use contrast, not shadow alone, for interactive boundaries.

## Shapes

Use 12 px radii for buttons and inputs, 16 px for images and 20 px for cards.

## Components

The `UI /` origins on the UI Kit board correspond to [the React components](src/components). Use Tailwind Variants for visual options. Drive focus, disabled, expanded and selected styles from real control states rather than preview flags. The recipe is a static design, not an interactive prototype.

Phosphor: regular by default, bold for emphasis, fill for selected or saved states, duotone for categories and empty states. Size icons at 16 px inline, 20 in controls, 24 in navigation, 32 for features and 48 in empty states. Give icon-only actions accessible names.

Gentle & Natural motion: 150 ms press compression, 200 ms hover lift or favorite pop, 250 ms fade and slide for dialogs. Remove nonessential movement when reduced motion is requested.

## Do's and Don'ts

Target WCAG AA. Use dark labels on Tangerine, never white. Keep body text at 4.5:1 contrast or higher and essential control boundaries at 3:1. Pair status colors with words or icons. Check both modes, keyboard focus and bilingual wrapping when implementing. Do not hard-code the palette in React components.
