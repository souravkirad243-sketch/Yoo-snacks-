---
name: Premium D2C Snacks
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0edec'
  surface-container-high: '#ebe7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#4d4732'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#7e775f'
  outline-variant: '#d0c6ab'
  surface-tint: '#705d00'
  primary: '#705d00'
  on-primary: '#ffffff'
  primary-container: '#ffd700'
  on-primary-container: '#705e00'
  inverse-primary: '#e9c400'
  secondary: '#bb0027'
  on-secondary: '#ffffff'
  secondary-container: '#e51a38'
  on-secondary-container: '#fffbff'
  tertiary: '#00696f'
  on-tertiary: '#ffffff'
  tertiary-container: '#00f1ff'
  on-tertiary-container: '#006a70'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffe16d'
  primary-fixed-dim: '#e9c400'
  on-primary-fixed: '#221b00'
  on-primary-fixed-variant: '#544600'
  secondary-fixed: '#ffdad8'
  secondary-fixed-dim: '#ffb3b1'
  on-secondary-fixed: '#410007'
  on-secondary-fixed-variant: '#92001d'
  tertiary-fixed: '#79f5ff'
  tertiary-fixed-dim: '#00dbe8'
  on-tertiary-fixed: '#002022'
  on-tertiary-fixed-variant: '#004f54'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 80px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
---

## Brand & Style
The design system for this premium Indian snacks brand focuses on a "Gourmet-Modern" aesthetic. It balances the energetic warmth of traditional Indian flavors with a sophisticated, clean D2C interface. The goal is to evoke a sense of high-quality craftsmanship (homemade) while maintaining the efficiency and scale of a modern e-commerce platform.

The style is **Corporate Modern with a Tactile Edge**. It prioritizes high-impact photography and generous white space to let the product textures speak for themselves. The interface is characterized by:
- **Youthful Energy:** Expressed through vibrant accent colors and bold typography.
- **Trustworthy Cleanliness:** Achieved through high-contrast layouts, precise alignment, and a strict "no-clutter" policy.
- **Premium Finish:** Soft elevations and subtle transitions provide a sense of luxury and digital "polish."

## Colors
The palette is designed for maximum appetite appeal and conversion clarity.
- **Primary (Vibrant Yellow):** Used for primary touchpoints, promotional banners, and high-energy highlights. It represents the "crunch" and joy of snacking.
- **Secondary (Energetic Red):** Reserved for high-urgency actions like "Add to Cart," price tags, and critical alerts. It provides the necessary contrast to drive conversions.
- **Neutral (Deep Charcoal):** A 95% black used for typography and icons to ensure readability and a professional, grounded feel.
- **Surface:** Pure white is the primary background to maintain a "Hygienic" look. A light off-white (#F9F9F9) is used for section differentiation to prevent visual fatigue.

## Typography
The typography system uses a dual-sans approach to balance personality with utility.
- **Headlines:** Montserrat provides a geometric, bold, and energetic presence. It is the primary vehicle for brand voice and storytelling. Use tighter letter-spacing for large display sizes to create a "premium" editorial feel.
- **Body & Interface:** Inter is utilized for all functional text. Its high x-height and neutral character ensure maximum readability for product descriptions, nutritional facts, and checkout flows.
- **Labels:** Small labels (e.g., "In Stock", "Best Seller") should use Inter with semi-bold weights and slight letter spacing for clarity at small sizes.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy for desktop (12 columns) and a fluid 2-column grid for mobile to maximize product visibility.
- **Rhythm:** A 4px baseline grid ensures vertical consistency.
- **Container:** The content is centered within a 1280px max-width container to maintain focus on high-resolution product photography.
- **Mobile Adaptive:** On mobile devices, side margins reduce to 16px. Product cards typically switch to a full-width or side-by-side 2-column layout to facilitate fast scrolling.
- **Whitespace:** Emphasize "LG" and "XL" spacing between major sections (Founder's Story, Product Collections) to maintain a premium, non-cramped experience.

## Elevation & Depth
To achieve a "modern Shopify" feel, this design system uses **Ambient Shadows** and **Tonal Layers** rather than heavy borders.
- **Surface Elevation:** The background is flat. Elevated elements (Cards, Popovers, Cart Drawer) use a very soft, diffused shadow: `box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05)`.
- **Interaction Depth:** On hover, product cards should "lift" slightly (increase shadow spread and decrease opacity) and scale by 1-2% to signal interactivity.
- **Cart Drawer:** Uses a semi-transparent backdrop blur (12px) behind the drawer to maintain context of the shop while focusing on the transaction.
- **Ghost Outlines:** For secondary buttons, use a 1px soft-gray border (#E0E0E0) to keep the UI light.

## Shapes
The shape language is friendly and modern.
- **Core Elements:** A 0.5rem (8px) radius is the standard for buttons and inputs.
- **Container Elements:** Product cards and featured containers use a more generous 1rem (16px) or 1.5rem (24px) radius to emphasize the "Soft/Premium" aesthetic.
- **Iconography:** Use a consistent 2px stroke weight with rounded caps and joins to match the typography's friendly nature.

## Components
- **Product Cards:** Featuring high-resolution imagery on a #F9F9F9 background. Includes a "Quick Add" floating button that appears on hover.
- **Primary Buttons:** Solid #E31837 with white text. High contrast, rounded (8px), and 56px height for mobile ease-of-use.
- **Trust Icons:** A dedicated set of 3 icons (Fresh, Hygienic, Pan-India) styled with the Primary Yellow. These should be placed below the "Add to Cart" on PDPs and in the footer.
- **Cart Drawer:** A slide-out panel from the right. It must include a "Progress Bar" for free shipping to increase AOV (Average Order Value).
- **Storytelling Section:** A full-bleed or large-container section featuring the founder's quote in Montserrat Bold, using a warm background tint or a lifestyle photo.
- **Chips/Badges:** Small, pill-shaped badges for "New" or "Best Seller" using Primary Yellow with black text, positioned in the top-left of product cards.