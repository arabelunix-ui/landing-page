# Page Map — Terminal Industries (https://terminal-industries.com/)

This document outlines the sections of the Terminal Industries website in chronological order from top to bottom, serving as our architectural build plan.

## Overview of Visual Aesthetic
- **Theme**: Dark industrial cyberpunk / high-tech logistics (`bg-[#0A0D0C]`, `text-[#F0F2F0]`).
- **Accent Colors**: Electric Lime (`#D4FF00` / `--c-lime`), Forest Green (`#0F241D`), Subtle borders (`#1F2925`).
- **Fonts**: SuisseIntl / Geist Mono / Inter clean technical sans-serif with monospace numerical badges.

---

## Sections

### 1. Site Header (`Navbar`)
- **Height**: ~80px (Sticky header, z-50).
- **Description**: Sleek dark navigation bar featuring the Terminal logo, nav links (System, Markets, Featured, Resources, About), interactive dropdowns, and high-contrast CTA buttons (Demo / Contact).
- **Interactivity**: Hover animations on links, mobile hamburger menu drawer, sticky frosted-glass effect (`backdrop-blur-md`).

### 2. Hero Section (`Hero`)
- **Height**: ~100vh full screen.
- **Description**: Immersive dark hero section with bold typography ("We have reinvented the future of logistics through the yard.") and ambient video/background imagery representing AI-native logistics.
- **Interactivity**: Subtle fade-up text animation on load, status badges, dynamic scroll prompt.

### 3. Logo Wall (`LogoWall`)
- **Height**: ~300px.
- **Description**: "Powering the yards behind the brands you know" headline above a responsive grid of industry leader logos (DSV, Bimbo, Goodyear, Ocean Spray, Prologis, Ryder, HP, etc.).
- **Interactivity**: Subtle border pulse and animated cross-grid intersections.

### 4. Intelligent Bridge (`IntelligentBridge`)
- **Height**: ~600px.
- **Description**: Vision section explaining "Imagine the yard as an intelligent bridge seamlessly connecting highway to warehouse" with industrial typography and glowing accent lines.
- **Interactivity**: Scroll-triggered opacity reveals and statistics highlights.

### 5. Autonomous Workflows (`AutonomousWorkflows`)
- **Height**: ~800px.
- **Description**: Numerical workflow breakdown (01 through 06) showcasing autonomous, agentic AI-driven operations from gate entry to dock assignment.
- **Interactivity**: Tab/card switching highlighting each step (01 Check-in, 02 Inspection, 03 Orchestration, 04 Docking, 05 Departure, 06 Analytics).

### 6. Yard Operating System (`YOSSection`)
- **Height**: ~500px.
- **Description**: Dramatic statement section introducing "That's the Yard Operating System. YOS™" with high-impact oversized typography.
- **Interactivity**: Scroll-driven glowing lime text gradient reveal.

### 7. Key Benefits (`BenefitsGrid`)
- **Height**: ~700px.
- **Description**: Multi-column bento grid detailing core operational benefits ("Maximum automated throughput", "Zero blind spots", "Predictive yard flow").
- **Interactivity**: Hover card zoom effects and lime corner brackets.

### 8. Built by the Industry (`BuiltByIndustry`)
- **Height**: ~500px.
- **Description**: Credibility and leadership section ("Built by logistics leaders who want a new industry standard in the yard") featuring quote highlights and team credentials.
- **Interactivity**: Static layout with refined border accents.

### 9. How It Works (`HowItWorks`)
- **Height**: ~650px.
- **Description**: Interactive technical deep dive ("Revolutionary technology that transforms your yard from gate to dock. Take a closer look.") showcasing hardware + software synergy.
- **Interactivity**: Interactive toggle or slider between physical cameras/sensors and AI cloud orchestration.

### 10. Contact & Demo Call To Action (`ContactCTA`)
- **Height**: ~450px.
- **Description**: High-conversion footer CTA box asking users to get in touch ("same day, your way") with direct booking or inquiry forms.
- **Interactivity**: Interactive form inputs with lime focus states and button hover glow.

### 11. Site Footer (`Footer`)
- **Height**: ~350px.
- **Description**: Complete bottom navigation featuring brand statement ("The yard of the future starts today"), links, legal notices, and social links.
- **Interactivity**: Clean hover underlines and smooth back-to-top behavior.
