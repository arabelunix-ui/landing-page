# Hero Section

## INTERACTION MODEL
static + scroll-driven subtle parallax

## DOM Structure
- `<section class="relative min-h-[90vh] flex flex-col justify-center items-center px-6 pt-28 pb-20 overflow-hidden">`
  - Background video/glow aura: radial gradient `#0F241D` fading to `#0A0D0C`
  - Container (`max-w-5xl mx-auto text-center z-10`):
    - Top Status Badge: `<div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1F2925] bg-[#111614] text-xs font-mono text-[#D4FF00] mb-8">`
      - Flashing green dot + "SYSTEM OPERATIONAL // AI YARD AGENTS ACTIVE"
    - Main Headline (`h1 class="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-[#F0F2F0] leading-[1.1] mb-8"`):
      - "We have reinvented the future of logistics through the yard."
    - Subtitle (`p class="text-lg md:text-xl text-[#8F9E98] max-w-3xl mx-auto font-normal leading-relaxed mb-10"`):
      - "AI-native technology that turns manual tasks into connected missions. Moving the world by making goods flow."
    - Action Buttons: Demo CTA + Watch Video CTA

## Computed CSS
- Headline: `color: #F0F2F0`, `letter-spacing: -0.03em`
- Badge: `border: 1px solid #1F2925`, `color: #D4FF00`

## Content
- Headline: "We have reinvented the future of logistics through the yard."
- Subtitle: "AI-native technology that turns manual tasks into connected missions. Moving the world by making goods flow."
