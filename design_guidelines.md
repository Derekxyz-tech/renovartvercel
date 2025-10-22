# RenovArt Design Guidelines

## Design Approach
**Reference-Based Premium Construction/Renovation Aesthetic**
Drawing inspiration from high-end architecture and design firms like Studio McGee, Joanna Gaines' Magnolia, and premium construction portfolios. The design emphasizes bold project imagery, sophisticated typography, and refined elegance that conveys craftsmanship and trust.

## Color Palette

**Dark Mode Primary** (based on logo analysis):
- Primary Black: 0 0% 8%
- Accent Red: 0 85% 45%
- Pure White: 0 0% 98%
- Warm Gray: 20 8% 25%
- Light Gray: 20 5% 92%

**Supporting Colors:**
- Success Green: 140 60% 45%
- Subtle Background: 20 10% 96%

## Typography System

**Primary Font:** Montserrat (Google Fonts) - Headlines, navigation, CTAs
**Secondary Font:** Open Sans (Google Fonts) - Body text, descriptions

**Scale:**
- Hero Headline: text-6xl md:text-7xl lg:text-8xl font-bold
- Section Headers: text-4xl md:text-5xl font-bold
- Subsections: text-2xl md:text-3xl font-semibold
- Body: text-base md:text-lg
- Small Text: text-sm

## Layout System

**Spacing Primitives:** Consistently use Tailwind units of 4, 8, 12, 16, 20, 24, 32 for margins and padding
**Container:** max-w-7xl mx-auto px-4 md:px-8
**Section Padding:** py-16 md:py-24 lg:py-32

## Core Components

### Navigation
Fixed header with blur backdrop, logo left-aligned, menu items right-aligned with "Get Free Quote" CTA button in accent red. Mobile: hamburger menu with slide-in overlay.

### Hero Section (100vh)
Full-viewport hero with large background image (modern Haitian architecture or dramatic renovation shot), dark overlay (bg-black/60), centered content with bold headline, subtitle about Port-au-Prince expertise, dual CTA buttons (primary solid red, secondary outline white with blur backdrop).

### Services Grid
Three-column grid (single column mobile) with hover-lift cards featuring icon, title, description, and "Learn More" link. Cards have subtle shadow and white background.

### Portfolio Gallery
Masonry grid layout showcasing 6-8 projects with before/after slider functionality. Each project card includes location tag, project type, and expand icon. Lightbox modal for full-screen viewing.

### Statistics Counter
Four-column grid (2x2 mobile) with animated counting numbers: Years Experience, Projects Completed, Happy Clients, Team Members. Dark background section with white text.

### Testimonials
Carousel with three visible cards (one on mobile), auto-rotating every 5 seconds. Each card: client photo, quote, name, project type. Navigation dots below.

### Contact Section
Two-column layout: left side has contact form (name, email, phone, message, submit button), right side shows embedded Google Maps for Port-au-Prince location, office hours, phone, email with icons.

### Footer
Three-column grid: Company info with logo, Quick Links, Contact Details. Social media icons. Copyright bar at bottom. Dark background (primary black) with light gray text.

## Animation Strategy

**Scroll Animations (Intersection Observer):**
- Fade-in-up for section headers and text blocks
- Stagger animation for service cards (100ms delay between each)
- Scale-in for statistic counters
- Slide-in from sides for two-column layouts

**Micro-interactions:**
- Card hover: translateY(-8px) with shadow increase (0.3s ease)
- Button hover: slight scale (1.02) and brightness increase
- Image hover in portfolio: subtle zoom (scale 1.05)
- Smooth scroll for anchor links

**Performance:** Use `will-change` sparingly, requestAnimationFrame for counters, lazy-load images below fold.

## Images

**Hero Image:** High-quality photograph of a beautifully renovated Haitian residence or commercial space, preferably exterior shot with dramatic lighting (sunset/golden hour). Size: 1920x1080px minimum.

**Portfolio Images:** 8-10 before/after project photos showcasing variety (kitchens, bathrooms, commercial spaces, exteriors). Each pair should clearly demonstrate transformation. Size: 800x600px minimum.

**About Section:** Team photo or workshop/construction site image showing craftsmanship. Size: 600x800px.

**Service Icons:** Use Font Awesome for service category icons (hammer, building, paint-roller, etc.).

## Responsive Breakpoints

- Mobile: < 768px (single column, stacked layouts)
- Tablet: 768px - 1024px (two-column grids)
- Desktop: > 1024px (full multi-column layouts)

## Accessibility

- WCAG AA contrast ratios maintained
- Focus states for all interactive elements (2px red outline)
- Alt text for all images
- Semantic HTML5 structure
- Keyboard navigation support