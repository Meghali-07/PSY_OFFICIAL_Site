# Premium Real Estate Website Rebuild Prompt

## Project Overview
Create a modern, premium real estate website for **PSY Maison Works** - a company specializing in reviving stalled and underutilized real estate projects across India. The website should feature cutting-edge animations, a trending yellow color theme, and a luxurious feel throughout.

---

## 🎨 Design Requirements

### Color Scheme - Trending Yellow Theme
**Primary Colors:**
- **Vibrant Yellow**: `#FFD700` (Gold) - Main accent color
- **Amber Yellow**: `#FFC107` - Secondary accent
- **Honey Yellow**: `#FFAB00` - Hover states and highlights
- **Sunset Orange**: `#FF6F00` - Call-to-action buttons

**Supporting Colors:**
- **Deep Charcoal**: `#1A1A1D` - Dark backgrounds
- **Slate Gray**: `#2D2D30` - Secondary backgrounds
- **Pure White**: `#FFFFFF` - Light mode background
- **Off-White**: `#F8F9FA` - Light mode secondary
- **Soft Gray**: `#E0E0E0` - Borders and dividers

**Text Colors:**
- Light Mode: `#1A1A1D` (primary), `#4A4A4A` (secondary)
- Dark Mode: `#FFFFFF` (primary), `#E0E0E0` (secondary)

### Typography
- **Primary Font**: 'Inter' or 'Outfit' (modern, clean)
- **Headings**: Bold (700-800 weight)
- **Body**: Regular (400-500 weight)
- **Accent Text**: Semi-bold (600 weight)

---

## 🎭 Animation Requirements

### Page Load Animations
1. **Hero Section**: 
   - Fade-in with scale effect (0.95 → 1.0)
   - Staggered text reveal with slide-up
   - Parallax background movement on scroll

2. **Navigation**:
   - Smooth slide-down on page load
   - Magnetic hover effect on nav items
   - Active page indicator with glowing yellow underline
   - Mobile menu: slide-in from right with backdrop blur

3. **Content Sections**:
   - Intersection Observer for scroll-triggered animations
   - Fade-in-up with stagger delay (100ms between elements)
   - Cards: 3D tilt effect on hover
   - Images: Ken Burns zoom effect

### Micro-interactions
- **Buttons**: 
  - Ripple effect on click
  - Smooth scale (1.0 → 1.05) on hover
  - Gradient shift animation
  
- **Cards**:
  - Lift effect with shadow expansion
  - Border glow on hover (yellow)
  - Content slide-in on hover

- **Images**:
  - Smooth zoom (1.0 → 1.1) on hover
  - Overlay fade-in with gradient
  - Lazy loading with blur-up effect

### Advanced Animations
1. **Scroll Progress Indicator**: Yellow bar at top of page
2. **Cursor Trail**: Subtle yellow glow following cursor (desktop only)
3. **Number Counters**: Animated count-up for statistics
4. **Text Reveal**: Word-by-word or letter-by-letter reveal for headings
5. **Morphing Shapes**: Abstract yellow shapes floating in background
6. **Particle Effects**: Subtle golden particles on hero section

---

## 📱 Page Structure & Content

### 1. HOME PAGE

#### Hero Section
- **Full-screen slideshow** with 5 images
- **Overlay**: Dark gradient (rgba(0,0,0,0.5) → transparent)
- **Headline**: "Transforming Potential into Perfection"
- **Subheadline**: "We see value where others see challenges, reviving India's underutilized real estate into vibrant, functional developments."
- **CTA Button**: "Explore Our Projects" (yellow with hover animation)
- **Scroll Indicator**: Animated arrow bouncing

#### About Teaser Section
- **Layout**: Two-column grid (image left, text right)
- **Pill Badge**: "Who We Are" (yellow background)
- **Heading**: "Unlocking Hidden Value in Real Estate"
- **Content**: Brief company introduction (3-4 lines)
- **Image**: Modern building with parallax effect
- **CTA**: "Learn More About Us"

#### Featured Project Section
- **Layout**: Card with image and content side-by-side
- **Project**: Orion Galaxy, Sector 68, Gurugram
- **Image**: Project photo with hover zoom
- **Content**: Project description with location pin icon
- **CTA**: "View Project Details"

#### Core Strengths Section
- **Layout**: 3-column grid
- **Cards**: Icon, title, description
- **Features**:
  1. Deep Due Diligence (magnifying glass icon)
  2. On-Site Leadership (people icon)
  3. Restoring Trust (handshake icon)
- **Animation**: Stagger reveal on scroll

#### Testimonials Section
- **Layout**: 3-column grid
- **Cards**: Star rating, title, quote, author
- **Animation**: Slide-in from bottom with stagger
- **Hover**: Lift effect with shadow

#### Location Teaser
- **Layout**: Two-column (text left, image stack right)
- **Content**: Office address with map pin
- **Images**: 3 office photos in stacked layout with hover effects
- **CTA**: "View Full Location"

---

### 2. ABOUT PAGE

#### Hero Section
- **Background**: Full-width image with overlay
- **Heading**: "About PSY Maison Works"
- **Subheading**: "Creating Value Where Others See Challenges"

#### Introduction Section
- **Layout**: Two-column (text left, image right)
- **Heading**: "Unlocking Hidden Potential in Indian Real Estate"
- **Content**: Company story and founding details
- **Image**: Modern architecture with shadow

#### Mission Statement
- **Layout**: Centered card with icon
- **Icon**: Bullseye (yellow)
- **Quote**: Mission statement in large italic text
- **Background**: Subtle yellow gradient

#### Approach Cards
- **Layout**: 3-column grid
- **Cards**: Icon, title, description
- **Animation**: Hover lift with border glow

#### What We Do - Accordion
- **Layout**: Vertical accordion
- **Items**: 4 steps of the process
- **Animation**: Smooth expand/collapse with icon rotation
- **Active State**: Yellow background tint

#### Statistics Section
- **Layout**: 3-column centered
- **Stats**: 
  - 25+ Projects Underwritten
  - 1200+ Families Housed
  - 40% Value Increase
- **Animation**: Counter animation on scroll into view

#### Team Section
- **Layout**: 4-column grid
- **Cards**: Photo, name, role, social links
- **Team Members**:
  1. Devendra Rao - Executive Director
  2. Anish Raghawa - Executive Director
  3. S.K Khanna - Business Advisor
  4. Neha Rao - Research Specialist
- **Animation**: Fade-in with stagger

---

### 3. PROJECTS PAGE

#### Layout
- **Two-column**: Image slideshow (left), content (right)

#### Image Slideshow
- **Images**: 4 project photos
- **Controls**: Previous/Next arrows, dot indicators
- **Animation**: Smooth fade transition (5s auto-play)

#### Project Content
- **Title**: "Orion Galaxy"
- **Location**: Sector 68, Gurugram (with map link)
- **Description**: Full project details
- **Read More**: Expandable content with smooth animation
- **CTA Buttons**: 
  - "Read More" (toggles content)
  - "Download Brochure" (PDF download)

---

### 4. BLOG PAGE

#### Top Section
- **Featured Post**: Large card with image overlay
- **Recent Posts**: Sidebar with 3 recent articles

#### Filter Section
- **Search Bar**: Real-time search
- **Sort Dropdown**: Most recent / Oldest first

#### Blog Grid
- **Layout**: 3-column responsive grid
- **Cards**: Image, title, date, category, excerpt
- **Animation**: Hover lift effect

#### Blog Posts
1. "The 6-Step Psy Maison Method for Reviving Stalled Real Estate Projects"
2. "Why Real Estate Projects Get Stuck and How Psy Maison Rescues Them"
3. "From Stalled to Standing Tall: How Psy Maison Revived the Orion Galaxy Project"

---

### 5. BLOG SINGLE PAGE

#### Layout
- **Centered content**: Max-width 900px
- **Header**: Title, date, category
- **Content**: Rich text with images, headings, lists
- **Images**: Alternating left/right float
- **Video**: Embedded video player (Orion project)
- **Animation**: Scroll-triggered reveal for each element

---

### 6. CONTACT PAGE

#### Hero Section
- **Background**: Office image with overlay
- **Heading**: "Visit Our Office"
- **Subheading**: "We're here to help you with your next real estate venture"

#### Content Section
- **Layout**: Two-column (info panel left, map right)

#### Info Panel
- **Address**: 18th Floor, M3M Broadway, Sector 71, Gurugram
- **Phone**: Display phone numbers
- **Email**: contact@psymaisonworks.com
- **Business Hours**: Monday - Saturday: 10:00 AM - 6:00 PM
- **CTA**: "Get Directions" button (opens Google Maps)

#### Map
- **Embedded Google Map**: Interactive map with location pin

---

## 🧩 Components

### Header/Navigation
- **Logo**: Left-aligned (company logo)
- **Navigation**: Center-aligned with icons
  - Home (house icon)
  - About (info icon)
  - Projects (building icon)
  - Blog (blog icon)
  - Contact (envelope icon)
- **Active State**: Yellow text with glow effect and underline
- **Mobile**: Hamburger menu with slide-in drawer
- **Sticky**: Fixed on scroll with shadow

### Footer
- **Layout**: 3-column grid
- **Column 1**: About text + social icons
- **Column 2**: Contact information
- **Column 3**: Latest project thumbnail
- **Bottom Bar**: Copyright text
- **Background**: Dark charcoal (#2c3e50)

### Floating Buttons
1. **Theme Toggle**: 
   - Position: Fixed right side
   - Icon: Sun/Moon
   - Background: Yellow gradient
   - Animation: Rotate on click

2. **Scroll to Top**:
   - Position: Fixed bottom-right
   - Icon: Arrow up
   - Background: Red gradient
   - Show: After scrolling 300px
   - Animation: Fade-in with bounce

---

## 🎯 Technical Requirements

### Framework & Libraries
- **React 18+** with Vite
- **React Router** for navigation
- **Framer Motion** for animations
- **GSAP** for advanced scroll animations
- **Intersection Observer API** for scroll triggers
- **React Icons** or Font Awesome 6

### Animation Libraries (Choose 1-2)
- **Framer Motion**: Page transitions, micro-interactions
- **GSAP**: Scroll-triggered animations, timelines
- **AOS (Animate On Scroll)**: Simple scroll animations
- **Lottie**: JSON-based animations for icons

### Performance
- **Lazy Loading**: Images and components
- **Code Splitting**: Route-based splitting
- **Image Optimization**: WebP format with fallbacks
- **Preloading**: Critical assets
- **Debouncing**: Scroll and resize events

### Responsive Design
- **Mobile First**: 320px - 768px
- **Tablet**: 769px - 1024px
- **Desktop**: 1025px - 1920px
- **Large Desktop**: 1921px+

### Dark Mode
- **Toggle**: Smooth transition (0.3s)
- **Persistence**: LocalStorage
- **Colors**: Adjust all colors for dark theme
- **Images**: Slight brightness adjustment

---

## 🎨 Premium Features to Add

### 1. Advanced Animations
- **Page Transitions**: Smooth fade/slide between routes
- **Scroll Progress**: Yellow bar at top showing read progress
- **Parallax Scrolling**: Background images move slower than content
- **Magnetic Buttons**: Buttons follow cursor on hover
- **Liquid Cursor**: Custom cursor with yellow trail
- **Text Scramble**: Heading text scramble effect on load

### 2. Interactive Elements
- **3D Card Tilt**: Cards tilt based on mouse position
- **Hover Reveal**: Images reveal on hover with mask animation
- **Ripple Effect**: Click ripple on buttons
- **Smooth Scroll**: Custom smooth scrolling
- **Loading Screen**: Premium loading animation with logo

### 3. Visual Enhancements
- **Gradient Backgrounds**: Animated gradient backgrounds
- **Glassmorphism**: Frosted glass effect on cards
- **Neumorphism**: Soft shadows for depth
- **Glow Effects**: Yellow glow on hover states
- **Particle System**: Floating particles in hero section

### 4. Micro-interactions
- **Button Hover**: Scale + shadow + gradient shift
- **Link Underline**: Animated underline on hover
- **Icon Animations**: Icons animate on hover
- **Form Inputs**: Floating labels with smooth transitions
- **Toast Notifications**: Success/error messages

---

## 📦 Assets Provided

### Images
- **Logo**: `/images/logo.jpeg`
- **Background Images**: 
  - Bgpic1.jpg, Bgpic2.jpg, Bgpic3.jpg, bgpic4.jpg
- **Project Images**: 
  - projectimg1-6.jpeg
- **Office Images**: 
  - officeimg.jpeg, officeimg2.jpeg, officeimg3.jpeg
- **Team**: 
  - devendra.jpeg

### Video
- **Orion Project**: `/vedio/orion.mp4`

### Documents
- **Brochure**: `/Brochure/Brochure.pdf`

---

## 🎯 Key Improvements Over Original

1. **Modern Color Palette**: Trending yellow theme instead of generic blue/orange
2. **Advanced Animations**: Framer Motion + GSAP instead of basic CSS transitions
3. **Premium UI**: Glassmorphism, neumorphism, and gradient effects
4. **Better UX**: Magnetic buttons, smooth scrolling, loading states
5. **Performance**: Lazy loading, code splitting, optimized images
6. **Accessibility**: ARIA labels, keyboard navigation, focus states
7. **SEO**: Meta tags, semantic HTML, structured data
8. **Mobile Experience**: Touch-friendly, optimized animations
9. **Dark Mode**: Smooth transitions with proper color adjustments
10. **Interactive Elements**: 3D effects, particle systems, cursor trails

---

## 🚀 Implementation Priority

### Phase 1: Foundation (Week 1)
- Setup React + Vite project
- Install dependencies (Framer Motion, GSAP, React Router)
- Create color system and design tokens
- Build basic component structure
- Implement routing

### Phase 2: Core Pages (Week 2)
- Home page with hero and sections
- About page with animations
- Projects page with slideshow
- Contact page with map
- Blog listing and single pages

### Phase 3: Animations (Week 3)
- Page transitions
- Scroll-triggered animations
- Hover effects and micro-interactions
- Loading states
- Cursor effects

### Phase 4: Polish (Week 4)
- Dark mode implementation
- Performance optimization
- Responsive design refinement
- Accessibility improvements
- Testing and bug fixes

---

## 📝 Additional Notes

### Favicon
- Create a custom favicon using the company logo
- Generate multiple sizes (16x16, 32x32, 180x180, 192x192, 512x512)
- Include Apple touch icon
- Add manifest.json for PWA support

### SEO Meta Tags
```html
<title>PSY Maison Works - Transforming Potential into Perfection</title>
<meta name="description" content="We revive India's underutilized real estate into vibrant, functional developments. Specializing in stalled project revival and redevelopment." />
<meta property="og:title" content="PSY Maison Works" />
<meta property="og:description" content="Creating Value Where Others See Challenges" />
<meta property="og:image" content="/images/logo.jpeg" />
```

### Performance Targets
- **Lighthouse Score**: 90+ across all metrics
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.5s
- **Cumulative Layout Shift**: < 0.1

---

## 🎨 Design Inspiration

**Style References:**
- Apple.com (clean, minimal, smooth animations)
- Stripe.com (gradient backgrounds, micro-interactions)
- Awwwards.com winners (premium animations)
- Dribbble real estate designs (modern layouts)

**Animation References:**
- Framer Motion showcase
- GSAP ScrollTrigger demos
- Codrops interactive demos

---

## ✅ Final Checklist

- [ ] All pages implemented with content
- [ ] Yellow color theme applied consistently
- [ ] Smooth animations on all interactions
- [ ] Dark mode fully functional
- [ ] Mobile responsive (all breakpoints)
- [ ] Images optimized and lazy loaded
- [ ] Custom favicon implemented
- [ ] SEO meta tags added
- [ ] Accessibility features (ARIA, keyboard nav)
- [ ] Performance optimized (90+ Lighthouse)
- [ ] Cross-browser tested
- [ ] Loading states for async operations
- [ ] Error handling and fallbacks
- [ ] Premium feel throughout

---

**This website should feel luxurious, modern, and professional - reflecting the premium nature of PSY Maison Works' real estate services. Every interaction should be smooth, every animation purposeful, and every detail polished to perfection.**
