---
name: Heritage Preservation Interface
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f4'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#444748'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f0f1f1'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#775a0e'
  on-secondary: '#ffffff'
  secondary-container: '#fed57f'
  on-secondary-container: '#785a0f'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1b1c1c'
  on-tertiary-container: '#848483'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#ffdf9f'
  secondary-fixed-dim: '#e9c16e'
  on-secondary-fixed: '#261a00'
  on-secondary-fixed-variant: '#5c4300'
  tertiary-fixed: '#e4e2e2'
  tertiary-fixed-dim: '#c7c6c6'
  on-tertiary-fixed: '#1b1c1c'
  on-tertiary-fixed-variant: '#464747'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
  section-alt: '#F7F7F7'
  border-subtle: '#E6E6E6'
  heritage-gold-deep: '#A3823E'
  error-accent: '#E21D41'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-xl:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.1em
  nav-link:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.02em
spacing:
  container-max: 1440px
  gutter: 24px
  margin-desktop: 80px
  margin-tablet: 40px
  margin-mobile: 20px
  stack-xl: 120px
  stack-lg: 80px
  stack-md: 40px
---

## Brand & Style

The design system is engineered for the "Balai Pelestarian Kebudayaan Wilayah XVII," focusing on a digital experience that bridges archival preservation with modern editorial storytelling. It serves researchers, historians, and the culturally curious, positioning the Ministry of Culture as a sophisticated guardian of heritage.

The style is **Modern Digital Museum**: a blend of high-end minimalism and immersive editorial layouts. It prioritizes clarity, whitespace, and a rhythmic use of gold accents to denote prestige. The UI should feel like a physical gallery—unobtrusive, premium, and designed to make the cultural artifacts the focal point. Elements are refined and quiet, using strict grid alignment to evoke a sense of order and institutional authority.

## Colors

The palette is rooted in an archival aesthetic. **Primary Dark (#0F0F0F)** is reserved for headers, high-impact typography, and deep-footers, providing a heavy anchor for the experience. **Ministry Gold (#C7A252)** is used as a functional accent for highlights, buttons, and decorative separators, symbolizing the value of the preserved heritage.

**White (#FFFFFF)** serves as the primary canvas to ensure maximum legibility and a sense of cleanliness. **Secondary Text (#5E5E5E)** provides a softer contrast for long-form reading, while **Light Background Sections (#F7F7F7)** allow for subtle visual pacing between content blocks without disrupting the minimalist flow.

## Typography

This design system utilizes a high-contrast typographic pairing. **Playfair Display** provides an authoritative, literary feel for headlines, echoing the elegance of traditional manuscripts and museum signage. It should be used with tight tracking in display sizes to maintain its sophisticated silhouette.

**Inter** provides the functional counterpart. It is used for all UI elements, navigation, and body copy to ensure high readability across digital devices. For metadata and category markers, use the `label-caps` style with increased letter spacing to create a distinct visual hierarchy that feels organized and cataloged.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy for desktop (12 columns) to maintain an editorial feel, transitioning to a fluid model for tablet and mobile. High-impact sections utilize generous vertical "stack" spacing to allow the content to breathe, mimicking the physical distance between exhibits in a gallery.

Breakpoints:
- **Desktop:** 1200px+ (12 columns, 80px margins)
- **Tablet:** 768px - 1199px (8 columns, 40px margins)
- **Mobile:** <767px (4 columns, 20px margins)

Content should often be offset from the center or span specific column ranges (e.g., body text spanning columns 3-10) to create dynamic, magazine-style layouts rather than a standard centered column.

## Elevation & Depth

This design system eschews traditional shadows in favor of **Tonal Layers** and **Low-Contrast Outlines**. Depth is communicated through color-blocking and clean dividers.

- **Surface Tiers:** Use the #F7F7F7 background to separate different thematic content modules. 
- **Dividers:** Use 1px solid lines in #E6E6E6 for structural separation.
- **Gold Accents:** Use 2px solid lines in Ministry Gold (#C7A252) to highlight active sections or to underline headlines in immersive hero blocks.
- **Glassmorphism:** Apply a subtle backdrop blur (20px) and 80% opacity to the dark header when scrolling over imagery to maintain the "immersive" quality without losing navigation legibility.

## Shapes

To maintain an institutional and archival aesthetic, the design system utilizes **Sharp (0px)** corners for all primary containers, buttons, and image cards. This reinforces the "architectural" and "precise" nature of the brand. Rounded elements should be avoided entirely to distinguish the interface from consumer-grade SaaS products and align it with cultural and scholarly publishing.

## Components

### Buttons
Primary buttons are solid #0F0F0F with #FFFFFF text, using a sharp-edged rectangular shape. Secondary buttons use a 1px #0F0F0F border. All buttons should have a subtle gold underline or border-color shift on hover.

### Masonry Gallery Cards
Cards for heritage sites or artifacts should have no visible borders. On hover, the image performs a slow `scale(1.05)` zoom effect. Text overlays appear at the bottom of the card using a gradient scrim for legibility, featuring the artifact title in Playfair Display.

### Immersive Hero Sections
Full-bleed imagery or video backgrounds with centered or left-aligned typography. Use a gold accent line (width: 80px, height: 2px) above the headline to signal the "Premium" nature of the content.

### Navigation
The header is high-contrast (#0F0F0F background). Navigation links are in Inter (14px, Medium) with 24px spacing. The active state is indicated by a Ministry Gold underline.

### Input Fields
Fields are minimalist: a single 1px bottom border in #5E5E5E that transitions to Ministry Gold on focus. Labels sit above the field in `label-caps` style.

### Decorative Elements
Use vertical gold lines to connect related chronological events or to lead the eye down the page during long-form storytelling.