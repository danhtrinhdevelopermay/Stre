# Design Guidelines: Professional Live Streaming Platform

## Design Approach

**Reference-Based Approach**: Drawing inspiration from Twitch, YouTube Live, and Discord's streaming features - platforms that excel at balancing immersive video content with real-time interaction. The design prioritizes video prominence while maintaining accessible controls and chat functionality.

**Core Principles**:
- Video-first hierarchy: Stream content dominates the viewport
- Persistent accessibility: Controls remain discoverable without obscuring content
- Real-time feedback: Live indicators, viewer counts, and chat create engagement
- Professional credibility: Clean, modern interface that inspires broadcaster confidence

## Typography System

**Font Families** (via Google Fonts):
- Primary: 'Inter' (400, 500, 600, 700) - UI elements, body text, controls
- Accent: 'Space Grotesk' (600, 700) - Headlines, stream titles, branding

**Hierarchy**:
- Page titles: text-4xl to text-5xl, font-bold (Space Grotesk)
- Stream titles: text-2xl to text-3xl, font-semibold (Space Grotesk)
- Section headers: text-xl, font-semibold (Inter)
- Body text: text-base, font-normal (Inter)
- Captions/metadata: text-sm, font-medium (Inter)
- Micro-labels: text-xs, font-normal (Inter)

## Layout System

**Spacing Primitives**: Consistent use of Tailwind units: 2, 4, 6, 8, 12, 16, 20, 24 for padding, margins, and gaps.

**Grid Architecture**:

**Broadcaster View**:
- Primary: 70% width video preview (left), 30% width control panel (right) on desktop
- Mobile: Full-width stacked layout, collapsible control panels
- Video preview: Maintains 16:9 aspect ratio with rounded corners (rounded-lg)

**Viewer View**:
- Primary: 75% width video player (left), 25% width chat sidebar (right) on desktop
- Tablet: 65/35 split
- Mobile: Full-width video, bottom sheet chat (toggleable)

**Stream Grid (Browse)**:
- Desktop: 4 columns (grid-cols-4) with gap-6
- Tablet: 3 columns (md:grid-cols-3)
- Mobile: 2 columns (grid-cols-2) with gap-4

**Container Strategy**:
- App shell: Fixed header (h-16), flex content area fills remaining viewport
- Max-width: max-w-screen-2xl for ultra-wide displays
- Safe padding: px-4 md:px-6 lg:px-8

## Component Library

### Navigation Header
- Fixed top position with backdrop-blur effect
- Height: h-16
- Contains: Logo (left), search bar (center, max-w-md), user profile + notifications (right)
- Mobile: Hamburger menu, search icon trigger

### Video Player Components

**Live Video Container**:
- Aspect ratio lock: aspect-video
- Rounded corners: rounded-xl
- Embedded controls overlay with gradient backdrop
- LIVE indicator: Absolute positioned top-left with red dot pulse animation

**Player Controls Bar**:
- Translucent background with backdrop-blur-md
- Height: h-14
- Icons: Size w-6 h-6, spacing gap-4
- Volume slider, quality selector, fullscreen toggle, share button

**Broadcaster Controls Panel**:
- Sections separated with border dividers and py-6 spacing
- Camera/Mic toggle buttons: Large touch targets (h-12 w-12), rounded-full
- Stream settings cards: p-4 with rounded-lg borders
- Go Live button: Prominent, h-14 with w-full on mobile

### Chat Interface

**Chat Container**:
- Fixed height relative to viewport: h-[calc(100vh-4rem)]
- Message list: flex-1 with overflow-y-auto, scrollbar-thin
- Input area: Fixed bottom, h-16 with backdrop-blur

**Message Components**:
- Avatar: w-8 h-8 rounded-full (left aligned)
- Username: text-sm font-semibold with spacing mr-2
- Message: text-sm with word-wrap
- Timestamp: text-xs opacity-60
- Spacing between messages: space-y-3

### Stream Cards (Browse Grid)

**Card Structure**:
- Thumbnail: aspect-video with rounded-t-lg
- Live indicator badge: Absolute top-2 left-2
- Metadata section: p-4
- Streamer avatar: w-10 h-10 rounded-full
- Title: text-base font-semibold, line-clamp-2
- Viewer count + category: text-sm with icon spacing gap-2
- Hover: Scale transform (scale-105) with transition duration-200

### Status Indicators

**Live Badge**: 
- Inline-flex items with gap-2
- Pulsing red dot: w-2 h-2 rounded-full with animate-pulse
- Text: text-xs font-bold uppercase tracking-wide

**Viewer Counter**:
- Icon + number pairing (gap-1.5)
- Eye icon from Heroicons
- Dynamic number with font-tabular-nums for stable width

### Form Elements

**Stream Settings Inputs**:
- Labels: text-sm font-medium with mb-2 spacing
- Text inputs: h-10 rounded-md with px-3 py-2, ring focus states
- Textareas: min-h-[80px] for stream descriptions
- Select dropdowns: h-10 matching input styling
- Consistent spacing: space-y-4 between form groups

### Modal/Overlay Components

**Settings Modal**:
- Centered overlay with backdrop-blur-sm background
- Content container: max-w-2xl with rounded-xl
- Header: p-6 with border-bottom
- Body: p-6 with max-h-[70vh] overflow-y-auto
- Footer: p-6 with border-top, button group justify-end gap-3

## Images

**Hero Section (Landing Page)**:
- Full-width hero with gradient overlay
- Image: High-quality streaming setup or engaging streamer scene
- Dimensions: min-h-[600px] with background cover
- Overlay buttons: Backdrop-blur-md backgrounds with rounded-lg

**Stream Thumbnails**:
- Auto-generated from live stream via Cloudinary
- Fallback: Gradient placeholder with streamer avatar centered
- All images: object-cover with loading="lazy"

**Profile Avatars**:
- Streamer profiles, chat users
- Rounded-full with ring borders for online status
- Sizes: w-8 h-8 (chat), w-10 h-10 (cards), w-16 h-16 (profiles)

## Accessibility & Interaction

- Focus states: ring-2 with offset for all interactive elements
- Keyboard navigation: Tab order follows visual hierarchy
- Screen reader labels: aria-label for icon-only buttons
- Live region announcements: aria-live for viewer count changes
- High contrast: Maintain 4.5:1 ratio for all text (will be achieved through color selection)
- Touch targets: Minimum h-10 w-10 for mobile interactions

## Responsive Breakpoints

- Mobile: < 768px - Single column, stacked components
- Tablet: 768px - 1024px - 2-column layout, reduced sidebar width
- Desktop: > 1024px - Full multi-column experience
- Ultra-wide: > 1536px - Max container width constraint

## Animation Principles

**Purposeful Motion Only**:
- LIVE badge pulse: Subtle, continuous to indicate active status
- Hover transitions: duration-200 for cards and buttons
- Modal/drawer entries: Slide/fade combinations with duration-300
- Loading states: Skeleton screens with subtle shimmer
- NO decorative scroll animations or parallax effects