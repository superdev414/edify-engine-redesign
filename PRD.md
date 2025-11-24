# Planning Guide

Create a modern marketing platform that showcases Edify Engine's no-code 3D world-building capabilities with emphasis on Solana blockchain integration, enabling creators to build immersive virtual environments with true asset ownership and instant deployment.

**Experience Qualities**: 
1. **Immersive** - Visual design and interactions evoke the sense of 3D spatial creation and virtual world exploration
2. **Empowering** - Clear, bold messaging that makes complex 3D creation feel accessible to anyone
3. **Professional** - Polished, modern aesthetic that conveys reliability while maintaining creative energy

**Complexity Level**: Light Application (multiple features with basic state)
  - Multi-page marketing site with navigation, routing, animated backgrounds, social proof elements, feature showcases, pricing tiers, resources library, and company information

## Essential Features

### Navigation & Routing
- **Functionality**: Fixed navigation bar with page routing and mobile menu
- **Purpose**: Allow users to explore different sections of the site with persistent navigation
- **Trigger**: Page load, user clicks navigation items
- **Progression**: Nav loads with page → User clicks menu item → Page transitions smoothly → Scroll to top
- **Success criteria**: Navigation is always accessible and current page is clearly indicated

### Animated Background Gradients
- **Functionality**: Continuously animating gradient orbs that move across the background
- **Purpose**: Create visual depth and immersive atmosphere suggesting 3D spaces
- **Trigger**: Page load, runs continuously
- **Progression**: Background orbs animate in smooth loops → Move in different directions → Scale and transform → Create living, breathing atmosphere
- **Success criteria**: Background adds visual interest without distracting from content

### Hero Section
- **Functionality**: Animated hero with compelling value proposition and clear CTAs
- **Purpose**: Immediately communicate "Build Immersive Virtual Worlds" and Solana integration
- **Trigger**: Page load
- **Progression**: Fade-in animation → Headline reveals → CTAs appear with glow effects → Smooth scroll indicator bounces
- **Success criteria**: Users understand core value and Solana connection within 3 seconds

### Social Proof Statistics
- **Functionality**: Animated counter statistics showing platform adoption and usage
- **Purpose**: Build immediate credibility through quantifiable success metrics
- **Trigger**: Scroll into viewport
- **Progression**: Counter animations trigger when visible → Numbers count up dynamically
- **Success criteria**: Statistics feel trustworthy and impactful

### Interactive Features Grid
- **Functionality**: Hoverable cards showcasing platform capabilities with micro-interactions
- **Purpose**: Demonstrate the no-code tools and cross-platform deployment capabilities
- **Trigger**: User hovers/taps on feature cards
- **Progression**: Card elevation increases → Icon animates → Details become prominent
- **Success criteria**: Each feature is clearly understood and feels interactive

### Solana Integration Section
- **Functionality**: Dedicated content block explaining Web3/blockchain benefits
- **Purpose**: Highlight true ownership, NFT integration, and Solana's performance advantages
- **Trigger**: Scroll into viewport
- **Progression**: Section fades in → Benefits list reveals → Technical specs display
- **Success criteria**: Users understand why Solana matters for their world-building

### Testimonials Section
- **Functionality**: Grid of creator testimonials with names, roles, and quotes
- **Purpose**: Provide authentic social proof from real users across different use cases
- **Trigger**: Scroll into viewport
- **Progression**: Cards fade in with stagger → Hover reveals full quote emphasis
- **Success criteria**: Testimonials feel genuine and cover diverse creator backgrounds

### Final CTA Section
- **Functionality**: Primary and secondary action buttons with compelling copy
- **Purpose**: Drive conversions with clear next steps and low friction ("free" emphasis)
- **Trigger**: User interaction
- **Progression**: Hover → Button morphs/glows → Click → Redirect to signup/docs
- **Success criteria**: CTAs feel satisfying to interact with and reduce signup anxiety

### Features Page
- **Functionality**: Comprehensive feature listing with tabbed interface and comparison table
- **Purpose**: Detail all platform capabilities organized by category
- **Trigger**: Navigate to Features page
- **Progression**: Page loads → User explores tabs → Reviews feature cards → Compares to competitors
- **Success criteria**: Users understand full platform capabilities and competitive advantages

### Pricing Page
- **Functionality**: Four-tier pricing structure with feature lists and FAQs
- **Purpose**: Present pricing transparently and drive plan selection
- **Trigger**: Navigate to Pricing page
- **Progression**: Page loads → User compares plans → Reviews FAQs → Selects plan
- **Success criteria**: Pricing is clear, users can self-select appropriate tier

### Resources Page
- **Functionality**: Learning resources hub with documentation, tutorials, guides, and updates
- **Purpose**: Provide comprehensive learning materials and keep users informed
- **Trigger**: Navigate to Resources page
- **Progression**: Page loads → User searches or browses categories → Accesses resources
- **Success criteria**: Users can find relevant learning materials quickly

### About Page
- **Functionality**: Company story, mission, values, team, and milestones
- **Purpose**: Build trust and connection with the company behind the platform
- **Trigger**: Navigate to About page
- **Progression**: Page loads → User learns company story → Meets team → Understands values
- **Success criteria**: Users feel confident in the company and its mission

## Edge Case Handling
- **Missing Content**: Skeleton loaders with shimmer effects maintain visual rhythm during any data loading
- **Mobile Interactions**: Touch-optimized hit areas (48px minimum) with haptic-like visual feedback
- **Reduced Motion**: Respect `prefers-reduced-motion` by replacing animations with instant transitions
- **Long Text**: Truncation with expand functionality for feature descriptions that exceed space
- **Slow Connections**: Progressive enhancement ensures core content loads first, enhancements layer in

## Design Direction
The design should feel like a high-end 3D creation tool meets Swiss modernism - clean, geometric layouts with purposeful animations that convey spatial depth and dimensional thinking. Think of it as "professional creativity" - polished enough for serious creators, engaging enough to demonstrate the platform's accessibility. The interface should be minimal yet rich with subtle details that suggest the 3D worlds users can build.

## Color Selection
Analogous (adjacent colors on the color wheel) - Blue to purple gradient spectrum representing creativity, innovation, and digital spaces with energetic accent colors for achievements and build progress indicators.

- **Primary Color**: Deep Purple (oklch(0.45 0.15 290)) - Represents creativity, imagination, and the infinite possibilities of virtual worlds
- **Secondary Colors**: Royal Blue (oklch(0.50 0.18 260)) for trust and digital stability; Vibrant Cyan (oklch(0.70 0.12 240)) for energy and technological innovation
- **Accent Color**: Electric Yellow-Green (oklch(0.85 0.18 130)) - High-energy highlight for achievements, CTAs, and deployment success states
- **Foreground/Background Pairings**:
  - Background (Midnight Blue oklch(0.12 0.02 280)): Light text oklch(0.98 0.01 280) - Ratio 16.2:1 ✓
  - Card (Dark Purple oklch(0.18 0.05 285)): Light text oklch(0.98 0.01 280) - Ratio 13.8:1 ✓
  - Primary (Deep Purple oklch(0.45 0.15 290)): White text oklch(1 0 0) - Ratio 6.8:1 ✓
  - Secondary (Royal Blue oklch(0.50 0.18 260)): White text oklch(1 0 0) - Ratio 5.2:1 ✓
  - Accent (Electric Yellow-Green oklch(0.85 0.18 130)): Dark text oklch(0.12 0.02 280) - Ratio 11.4:1 ✓
  - Muted (Dim Purple oklch(0.25 0.04 285)): Muted text oklch(0.65 0.05 280) - Ratio 5.1:1 ✓

## Font Selection
Typography should feel futuristic yet readable - geometric sans-serif for headlines to convey modernity and 3D creation aesthetics, paired with a humanist sans-serif for body text to maintain readability and approachability.

- **Display Font**: Orbitron (Google Fonts) - Geometric, tech-forward font for headlines and world-building UI elements
- **Body Font**: Inter (Google Fonts) - Clean, highly readable for all body text and UI elements

- **Typographic Hierarchy**: 
  - H1 (Hero Title): Orbitron Bold/48px/tight letter spacing/-1px tracking
  - H2 (Section Headings): Orbitron SemiBold/36px/tight letter spacing
  - H3 (Feature Titles): Orbitron Medium/24px/normal letter spacing
  - Body Large (Lead Text): Inter Regular/20px/relaxed line-height (1.6)
  - Body (Standard): Inter Regular/16px/relaxed line-height (1.5)
  - Small (Captions/Labels): Inter Medium/14px/normal line-height (1.4)
  - Micro (Stats/Badges): Inter SemiBold/12px/uppercase/wide letter spacing

## Animations
Animations should feel like 3D tool UI feedback - snappy, purposeful, and empowering. Every interaction should have a satisfying response that makes the interface feel alive and dimensional. The balance leans toward "moments of creativity" given the world-building nature, but functionality always comes first.

- **Purposeful Meaning**: Motion communicates spatial depth, creation progress, and interactivity - key to the 3D building philosophy
- **Hierarchy of Movement**: Hero elements and CTAs get prominent motion; secondary content uses subtle fades and slides; background elements provide ambient movement suggesting 3D space

**Animation Inventory**:
- **Page Load**: Staggered fade-in from bottom (hero → sections → footer) with 100ms delays
- **Statistics**: Count-up animations over 2s when entering viewport
- **Feature Cards**: Elevation lift on hover with 200ms ease-out, card slides up on scroll entry
- **Testimonial Cards**: Fade-in with stagger delay as they enter viewport
- **CTAs**: Scale on hover (1.0 to 1.02) with brightness increase
- **Scroll Indicators**: Continuous gentle bounce animation
- **Solana Section**: Fade and slide animations for benefit list items

## Component Selection

- **Components**: 
  - **Card** (shadcn) - Feature displays and testimonial cards with hover states
  - **Badge** (shadcn) - Section labels and category indicators
  - **Button** (shadcn) - Primary/secondary CTAs with gradient styling
  - **Separator** (shadcn) - Section dividers with subtle styling
  
- **Customizations**: 
  - **Stat Counter Component**: Animated number displays with count-up animation
  - **Feature Card Component**: Extends shadcn Card with icon, hover lift effects
  - **Testimonial Card Component**: Custom card layout with quotes, avatars, and author info
  - **Gradient Text**: Utility styling for purple-to-cyan text gradients

- **States**: 
  - **Buttons**: Default (gradient background) → Hover (scale + glow) → Active (scale down) → Disabled (50% opacity)
  - **Cards**: Rest (subtle shadow) → Hover (elevated + border glow)
  - **Testimonial Cards**: Rest state → Hover (subtle border color change)

- **Icon Selection**: 
  - lucide-react for consistent, modern iconography
  - Rocket - Getting started/Deploy CTA
  - Coins/Wallet - Solana/Web3 features
  - Users - Multiplayer/Community
  - Box - 3D objects/World building
  - Globe - Virtual worlds/Cross-platform
  - Layers - Asset organization
  - Wand2 - Visual builder/No-code tools
  - Quote - Testimonials

- **Spacing**: 
  - Section Padding: py-24 (96px) on desktop, py-16 (64px) on mobile
  - Card Padding: p-8 (32px) for feature cards, p-6 (24px) on mobile
  - Grid Gaps: gap-8 (32px) for feature grids, gap-6 (24px) on mobile
  - Text Spacing: mb-6 (24px) between heading and body, mb-12 (48px) between sections
  - Button Spacing: px-8 py-4 for primary CTAs, px-6 py-3 for secondary

- **Mobile**: 
  - Hero: Single column layout, font sizes scale down 30%, maintain full-width CTAs
  - Features Grid: Switch from 3-column to single column, maintain card aspect ratio
  - Statistics: Stack vertically instead of horizontal layout
  - Navigation: Hamburger menu with slide-in drawer (using Sheet component)
  - Touch Targets: Minimum 48px for all interactive elements
  - Reduce animation intensity: Scale effects reduced by 50%, duration increased by 1.2x
