# Design Guidelines: Générateur de Posts LinkedIn

## Design Approach: Modern SaaS Reference

**Selected References**: Linear (clean typography, subtle animations), Notion (friendly color palette), Stripe (restrained elegance)

**Design Principles**:
- Professional yet approachable French tech aesthetic
- Conversion-focused with clear visual hierarchy
- LinkedIn brand colors as accent (trust signal)
- Generous whitespace with strategic content density

## Color Palette

**Primary Colors**:
- Brand Primary: 221 83% 53% (LinkedIn-inspired blue, professional trust)
- Brand Dark: 221 39% 11% (deep navy for text/headers)

**Surface Colors**:
- Background Light: 0 0% 100% (pure white)
- Background Dark: 222 47% 11% (rich dark navy)
- Surface Elevated: 217 33% 17% (cards in dark mode)

**Accent & Feedback**:
- Success: 142 76% 36% (post published green)
- Accent Warm: 24 95% 53% (CTA highlights, sparingly)
- Text Primary Light: 222 47% 11%
- Text Primary Dark: 210 40% 98%
- Text Secondary Light: 215 16% 47%
- Text Secondary Dark: 217 33% 65%

## Typography

**Font Families**:
- Primary: 'Inter' (Google Fonts) - UI, body text, clean readability
- Display: 'Cal Sans' or 'Clash Display' fallback to 'Inter' - Hero headlines only

**Type Scale**:
- Display (Hero): 3.5rem/4rem (mobile: 2.5rem), weight 700, tight leading
- H2 (Section): 2.5rem/3rem (mobile: 2rem), weight 600
- H3 (Card titles): 1.5rem, weight 600
- Body: 1.125rem, weight 400, line-height 1.7
- Small: 0.875rem, weight 500

## Layout System

**Spacing Primitives**: Use Tailwind units of **4, 6, 8, 12, 16, 20, 24** for consistent rhythm

**Container Strategy**:
- Max-width sections: max-w-7xl mx-auto px-6
- Hero: Full-width with inner max-w-6xl
- Content blocks: max-w-4xl for readability

**Vertical Rhythm**:
- Section padding: py-16 md:py-24 lg:py-32
- Component spacing: space-y-12 to space-y-16
- Card padding: p-6 md:p-8

## Component Library

**Hero Section**:
- Asymmetric 2-column layout (60/40 split on desktop)
- Left: Headline + subtitle + CTA stack with gap-6
- Right: Mockup placeholder with subtle shadow and rounded corners
- Background: Subtle gradient overlay (from primary/5 to transparent)

**Benefit Cards** (3 cards, grid-cols-1 md:grid-cols-3):
- Icon (Heroicons) in circular container with primary/10 background
- Title (H3) + description with text-secondary
- Hover: Subtle lift (translate-y-[-4px]) and shadow increase

**How It Works** (3 steps, horizontal on desktop):
- Numbered badges with gradient backgrounds
- Step title + description in vertical stack
- Connecting lines between steps (hidden on mobile)

**Post Examples** (3 cards showcase):
- Mock LinkedIn post cards with profile avatar (placeholder)
- Post content preview with gradient fade-out
- Engagement metrics mockup (likes, comments)
- White cards with border and shadow on light mode

**Pricing Section** (2-column comparison):
- Side-by-side cards: Gratuit (outlined) vs Pro (filled with primary)
- Feature list with checkmark icons
- Prominent CTA buttons (outline for Gratuit, solid for Pro)

**FAQ Accordion** (Single column, max-w-3xl):
- Expandable items with chevron icons
- Clean borders, generous padding
- Smooth expand/collapse transitions

**Modal (Example Post)**:
- Overlay with backdrop-blur
- Centered card with close button
- Full LinkedIn post mockup with realistic styling

**Footer**:
- 3-column layout: Logo/tagline, Quick links, Legal/Contact
- Social icons (LinkedIn, Twitter)
- Newsletter signup (optional)
- Subtle top border, muted background

## Images

**Hero Image**: 
- Large mockup/screenshot of the generator interface showing a LinkedIn post being created
- Position: Right side of hero (40% width on desktop)
- Style: Floating with shadow, slight perspective tilt, modern browser chrome
- Alt: "Interface du générateur de posts LinkedIn"

**Benefits Section**:
- Icons only (Heroicons: SparklesIcon, ClockIcon, ChartBarIcon)
- No photography needed

**Post Examples**:
- 3 realistic LinkedIn post card mockups with placeholder avatars
- Show variety: text post, carousel preview, poll format
- Use placeholder profile images and engagement numbers

**Background Elements**:
- Subtle grid pattern or dot matrix in hero background
- Gradient orbs (blurred circles) for depth, very subtle

## Navigation

**Header**:
- Logo left, navigation center (Features, Pricing, FAQ), CTA right
- Sticky with backdrop-blur on scroll
- Mobile: Hamburger menu with slide-in drawer

## Animations & Interactions

**Minimal Animation Strategy**:
- Hero elements: Staggered fade-in on load (50ms delays)
- Scroll reveals: Subtle fade-up for sections (intersection observer)
- Hover states: Gentle scale (1.02) and shadow for cards
- NO distracting background animations or constant motion

## Responsive Breakpoints

- Mobile: < 768px (single column, stacked layout)
- Tablet: 768px - 1024px (2 columns where appropriate)
- Desktop: > 1024px (full multi-column layouts)

## Accessibility & Dark Mode

- Maintain WCAG AA contrast ratios
- Full dark mode implementation including form inputs
- Focus states with visible outlines (ring-2 ring-primary)
- Semantic HTML structure for screen readers