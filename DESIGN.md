---
version: alpha
name: VIV MGMT
description: A stark, editorial, image-led system with high contrast, large-scale typography, and minimal chrome.
colors:
  primary: "#000000"
  secondary: "#ffffff"
  tertiary: "#e5e7eb"
  neutral: "#ffffff"
  surface: "#ffffff"
  on-surface: "#000000"
  error: "#d92d20"
  border: "#e5e7eb"
typography:
  headline-display:
    fontFamily: "Helvetica Now Display"
    fontSize: 128px
    fontWeight: 700
    lineHeight: 154px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Helvetica Now Display"
    fontSize: 84px
    fontWeight: 400
    lineHeight: 128.006px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Helvetica Now Display"
    fontSize: 55px
    fontWeight: 400
    lineHeight: 66px
    letterSpacing: 0.14px
  headline-sm:
    fontFamily: "Helvetica Now Display"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 43px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Helvetica Now Display"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0.24px
  body-md:
    fontFamily: "Helvetica Now Display"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.16px
  body-sm:
    fontFamily: "Helvetica Now Display"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.12px
  label-lg:
    fontFamily: "Helvetica Now Display"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.08px
  label-md:
    fontFamily: "Helvetica Now Display"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.08px
  label-sm:
    fontFamily: "Helvetica Now Display"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.08px
  caption:
    fontFamily: "Helvetica Now Display"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.08px
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
spacing:
  xs: 6px
  sm: 20px
  md: 50px
  lg: 120px
  xl: 182px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.secondary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "40px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "40px"
  button-link:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "0px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "16px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: "0px"
---
# VIV MGMT

## Overview
VIV MGMT feels like a high-fashion editorial portfolio: clean, spacious, and image-forward, with very little visual noise. The tone is professional and confident, using stark black-and-white structure to let photography carry most of the emotion. Typography is oversized and expressive, but the interface itself stays restrained and minimal, creating a gallery-like experience.

## Colors
- **Primary (#000000):** Deep black used for headlines, navigation, rules, and primary actions. It provides the strongest possible contrast and gives the system its sharp, fashion-editorial edge.
- **Secondary (#ffffff):** Pure white used as the dominant background and negative space. The layout depends on this bright field to keep imagery and typography feeling elevated.
- **Tertiary (#e5e7eb):** A very light neutral gray used for subtle borders and structural separation when needed. It should stay quiet and never compete with content.
- **Surface (#ffffff):** Card and panel surfaces remain white so the system stays seamless and uncluttered.
- **On-surface (#000000):** Standard readable foreground color for text and icons on white surfaces.
- **Border (#e5e7eb):** Thin divider and card border tone for understated framing.
- **Error (#d92d20):** Reserved for destructive or validation states; it should be used sparingly so it doesn’t break the monochrome discipline.

## Typography
The system relies on two editorial voices: Helvetica Now Display for almost all UI text, and Garamond Narrow for occasional large-format display moments. Helvetica Now Display carries navigation, body copy, labels, and large headings with a neutral, contemporary, magazine-like feel. Garamond Narrow should be treated as the accent voice for dramatic editorial composition rather than everyday interface text.

Headlines are large, airy, and often set with minimal letter spacing. `headline-display` is bold and commanding, while `headline-lg` through `headline-sm` provide a stepped hierarchy for page titles, section leads, and promotional statements. Body styles stay crisp and readable, with modest line height and very light tracking that supports the refined, high-end tone. Labels and navigation text remain compact and matter-of-fact; uppercase treatment is not dominant, so preserve the mostly sentence-case, understated style seen in the source.

## Layout
The layout is fluid and asymmetrical, with generous white space surrounding a collage-like composition of images and oversized type. Content feels anchored by a wide viewport rather than a rigid centered card grid, so preserve broad horizontal breathing room and large vertical bands of negative space. Use a loose rhythm based on the spacing scale: `xs` for small nudges and icon/text separation, `sm` for UI item gaps, `md` for section offsets, and `lg` to `xl` for major composition breaks.

Sections should feel spacious and editorial rather than modular and dense. When placing cards, thumbnails, or supporting copy, keep padding modest and avoid over-framing. The system benefits from wide margins, aligned edges, and open compositions that let imagery overlap or float rather than lock into a strict grid.

## Elevation & Depth
This is a flat visual system. Depth is not created with shadows; it comes from scale, overlap, image cropping, and contrast between black text and white space. Keep shadows off by default and rely on borders, spacing, and stacking order when separation is needed. If an element needs emphasis, use size and placement before adding any decorative effects.

## Shapes
The shape language is minimal and mostly rectilinear. Small radii like `sm` and `md` are enough for utility surfaces, while most of the interface should remain crisp and squared-off. Buttons and cards use subtle rounding rather than soft, pill-like geometry, preserving the sharp editorial character. Avoid overly rounded forms unless a chip or tag specifically benefits from `full`.

## Components
Buttons are restrained and utilitarian. `button-primary` should be black with white text, compact padding, and a 4px radius; it is the clearest action state and should look decisive rather than promotional. `button-secondary` should invert that relationship with a transparent background and black border, used for lower-emphasis actions. `button-link` should be text-only, with no surrounding chrome, for lightweight navigation or inline actions.

Cards should feel like simple content frames: white background, subtle border, and modest padding. Keep `card` visually quiet so imagery remains the focus. Inputs should follow the same minimal treatment as cards, with white surfaces, black text, and small radii; they should read as functional rather than decorative.

Navigation links and chips should remain understated, with no heavy fill or shadow. Chips may use the `chip` token for compact metadata, status, or category markers. If tooltips, lists, checkboxes, or radios appear in future screens, they should inherit the same black-and-white restraint, thin borders, and low-drama interaction states.

## Do's and Don'ts
- Do preserve strong black-on-white contrast for text, icons, and core interface chrome.
- Do use large typography and generous whitespace to maintain the editorial, gallery-like feel.
- Do keep shadows off and use borders, overlap, and scale for hierarchy instead.
- Do let images remain the primary visual event; the interface should frame them, not compete with them.
- Don't introduce bright brand colors or decorative gradients that dilute the monochrome system.
- Don't over-round controls or cards; avoid soft, playful geometry.
- Don't pack the layout tightly or force a uniform grid that removes the open, luxurious spacing.
- Don't use heavy button fills, pills, or exaggerated UI treatments unless clearly necessary.