# Design Guidelines: Netflix-Style Educational Streaming Platform

## Design Approach

**Selected Approach:** Reference-Based Design (Netflix + Educational Streaming Hybrid)

**Primary Reference:** Netflix's interface patterns, visual language, and interaction models
**Secondary Influences:** Disney+ (content discovery), Coursera/Udemy (educational context)

**Core Principles:**
- Immersive, content-first experience with minimal chrome
- Effortless discovery through visual browsing
- Sophisticated dark theme with premium feel
- Smooth, purposeful animations that guide attention

---

## Color Palette

### Dark Mode (Primary)
- **Background Deep:** 8 8% 8% (primary canvas)
- **Background Elevated:** 0 0% 12% (cards, modals)
- **Background Hover:** 0 0% 16% (interactive states)
- **Primary Brand:** 0 100% 50% (Netflix red for CTAs, active states)
- **Text Primary:** 0 0% 100% (headings, primary content)
- **Text Secondary:** 0 0% 70% (descriptions, metadata)
- **Text Muted:** 0 0% 50% (timestamps, supplementary info)
- **Success/Progress:** 142 76% 36% (completed courses, achievements)
- **Category Accent:** 280 100% 70% (educational highlight - purple)

### Light Mode (Optional Toggle)
- **Background:** 0 0% 98%
- **Cards:** 0 0% 100%
- **Text:** Inverse of dark mode values

---

## Typography

**Font Families (via Google Fonts):**
- **Primary:** 'Inter' - UI, navigation, metadata (400, 500, 600, 700)
- **Display:** 'Montserrat' - hero headlines, course titles (600, 700, 800)
- **Body:** 'Open Sans' - descriptions, course details (400, 600)

**Scale:**
- Hero Headline: text-6xl md:text-7xl lg:text-8xl font-bold (Montserrat)
- Section Headers: text-2xl md:text-3xl font-semibold (Inter)
- Course Titles: text-lg md:text-xl font-semibold (Montserrat)
- Body Text: text-sm md:text-base (Open Sans)
- Metadata: text-xs md:text-sm (Inter)

---

## Layout System

**Spacing Primitives:** Tailwind units 2, 4, 6, 8, 12, 16, 20
- Consistent use of p-6, gap-4, space-y-8 for rhythm
- Section padding: py-12 md:py-16 lg:py-20
- Container: max-w-screen-2xl mx-auto px-4 md:px-6 lg:px-8

**Grid Systems:**
- **Content Rows:** Horizontal scroll with snap-x snap-mandatory
- **Course Cards:** Aspect ratio 16:9 for thumbnails
- **Category Grid:** grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4

---

## Component Library

### Navigation
- **Header:** Fixed top, glass morphism effect (backdrop-blur-lg bg-black/80)
- Logo left, search center, profile/notifications right
- Transitions from transparent to solid bg-black on scroll
- Height: h-16 md:h-20

### Hero Section
- **Billboard Design:** Full viewport height (min-h-screen) with gradient overlay
- Featured course with auto-playing silent video preview background
- Text overlay: Course title, instructor, rating, description (max 2 lines)
- CTAs: "Start Learning" (solid red), "More Info" (outline with backdrop-blur)
- Gradient: from-black/60 via-black/40 to-transparent

### Content Rows
- **Category Headers:** text-xl font-semibold with "View All" link
- **Horizontal Scroll:** Smooth snap scrolling, no scrollbar visible
- **Card Hover:** Scale 1.05, z-index elevation, show quick info overlay
- **Thumbnail Ratio:** 16:9 with rounded-lg overflow-hidden
- **Metadata:** Duration badge, difficulty level, progress bar (if started)

### Course Detail Page
- **Layout:** Hero section (video preview) + tabbed content (Overview, Curriculum, Reviews)
- **Sidebar:** Instructor card, related courses, enrollment CTA
- **Video Player:** Custom controls, 10s skip buttons, playback speed, quality selector

### User Profile
- **Dashboard Grid:** Continue watching, saved courses, achievements, learning stats
- **Progress Visualization:** Circular progress for courses, streak calendar
- **Analytics Cards:** Watch time, courses completed, current streak

### Search & Discovery
- **Search Modal:** Full-screen overlay with real-time results
- **Filters:** Category chips, difficulty sliders, duration ranges
- **Results:** Mixed layout - featured at top, grid below

### Interactive Elements
- **Buttons:** Rounded-md with px-6 py-3, transition-all duration-200
- **Cards:** Rounded-lg with hover:shadow-2xl hover:shadow-red-500/20
- **Inputs:** Ring-2 ring-gray-700 focus:ring-red-500 transition

---

## Animations

**Purposeful Motion Only:**
- Card hover: transform scale with ease-out (200ms)
- Page transitions: Fade in with slide-up (300ms)
- Video preview on hover: Fade in after 500ms delay
- Content row reveal: Stagger animation (100ms delay between items)

**NO auto-scroll, parallax, or continuous animations**

---

## Images

### Hero Section
**Large hero image/video:** Full-width background for featured course
- Description: Cinematic wide shot related to featured course topic (e.g., coding workspace, science lab, design studio)
- Overlay: Linear gradient from-black/70 via-black/50 to-black/90 bottom-to-top
- Position: Background with object-cover object-center

### Course Thumbnails
**16:9 aspect ratio cards** throughout all content rows
- Description: High-quality course preview images showing content/instructor
- Treatment: Subtle vignette overlay on hover

### Category Banners
**Wide format headers** for main category pages
- Description: Thematic imagery representing subject area
- Style: Duotone treatment with brand color overlay

---

## Accessibility

- Maintain WCAG AA contrast ratios (4.5:1 minimum)
- Keyboard navigation for all carousel interactions
- Screen reader labels for all interactive elements
- Focus visible states: ring-2 ring-offset-2 ring-red-500
- Video player keyboard controls (space, arrows, M for mute)
- Skip to content link for screen readers

---

## Key Differentiators from Generic Netflix Clone

1. **Educational Context Icons:** Category badges, difficulty indicators, certification markers
2. **Progress Tracking:** Visible progress bars on all started courses
3. **Learning Dashboard:** Statistics and achievements prominently featured
4. **Instructor Profiles:** Highlighted instructor credentials and bio cards
5. **Course Structure Preview:** Curriculum breakdown visible before enrollment
6. **Multi-format Support:** Video, article, quiz, project indicators on content cards

This design creates a premium, immersive learning experience that leverages Netflix's proven engagement patterns while serving educational goals.