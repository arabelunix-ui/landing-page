# Site Header (Navbar)

## INTERACTION MODEL
hover-driven dropdowns + click-driven mobile drawer

## DOM Structure
- `<header class="sticky top-0 z-50 w-full backdrop-blur-md bg-[#0A0D0C]/80 border-b border-[#1F2925]">`
  - `<div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">`
    - Brand Logo (`/images/logos/terminal-industries-com_-1.webp`)
    - Desktop Nav Links: System, Markets, Featured Resources, About
    - Action Group: Phone popover, "DEMO" button (`bg-[#D4FF00] text-[#0A0D0C]`), "CONTACT" button
    - Mobile Hamburger button

## Computed CSS — Default State
- Background: `rgba(10, 13, 12, 0.8)`
- Border bottom: `1px solid #1F2925`
- Nav links: `color: #F0F2F0`, `font-size: 14px`, `font-weight: 500`
- Demo CTA: `background-color: #D4FF00`, `color: #0A0D0C`, `padding: 8px 16px`, `border-radius: 9999px`, `font-weight: 600`

## Transition Details
- Nav links hover: color transitions to `#D4FF00` over `150ms ease`
- Demo button hover: opacity `0.9`, scale `1.02` over `200ms ease`

## Content
- Links: "System", "Markets", "Featured", "Resources", "About"
- CTAs: "DEMO", "CONTACT"
