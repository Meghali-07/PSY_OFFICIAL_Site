# Contact Page - Premium Features Documentation

## Overview
The Contact page has been transformed into a premium, animated experience while maintaining the original two-column layout structure (info panel on left, map on right).

## Key Features Implemented

### 1. Hero Section Enhancements
- **Parallax Background**: Background image moves at 0.5x scroll speed for depth
- **Hero Particles**: 12 floating particles with random positions and animations
- **Premium Badge**: "Available 24/7" badge with pulsing dot indicator
- **Gradient Title**: Multi-line title with staggered fade-in animations
- **Overlay Gradient**: Diagonal gradient from dark to golden tint

### 2. Cursor Effects
- **Cursor Glow**: 400px radial gradient glow following mouse movement
- **Smooth Tracking**: Follows cursor with smooth transitions

### 3. Info Panel (Left Side)
- **Panel Badge**: "Contact Us" badge with gradient background
- **Premium Header**: Large bold title with gradient accent bar on top
- **Animated Info Items**: 4 contact items with staggered slide-in animations
  - Address
  - Phone
  - Email
  - Business Hours

### 4. Info Item Animations
- **Icon Containers**: 60x60px gradient boxes with rounded corners
- **Icon Glow Effect**: Blur glow appears on hover
- **Hover Transform**: Items slide right 10px and lift with shadow
- **Icon Rotation**: Icons rotate 5deg and scale 1.1x on hover
- **Link Arrows**: Animated arrows that slide right on hover

### 5. Directions Button
- **Gradient Background**: #F39C12 to #FFC107 gradient
- **Shine Effect**: Sweeping shine animation on hover
- **Icon Animation**: Location arrow rotates 45deg on hover
- **Lift Effect**: Button lifts 3px with enhanced shadow

### 6. Map Container (Right Side)
- **Map Badge**: "Our Location" badge positioned top-left over map
- **Premium Frame**: 20px border radius with gradient border
- **Enhanced Shadow**: Deep shadow for depth
- **Responsive Height**: 600px on desktop, 400px on mobile

### 7. Scroll Animations
- **Intersection Observer**: Triggers animations when elements enter viewport
- **Scroll Reveal**: Fade-in and slide-up effect for main sections
- **Staggered Delays**: Info items animate in sequence (0.1s, 0.2s, 0.3s, 0.4s)

### 8. Floating Decorations
- **Shape 1**: 300px circle, top-right, floating animation
- **Shape 2**: 200px circle, bottom-left, delayed floating
- **Subtle Gradients**: Golden gradient fills with low opacity

### 9. Layout Preservation
- **Two-Column Layout**: Maintained original structure
- **Flex Distribution**: Info panel (flex: 1), Map (flex: 1.5)
- **Responsive Stack**: Columns stack vertically on tablets/mobile
- **Gap Spacing**: 50px gap between columns

### 10. Dark Mode Support
- **Background Gradients**: Dark gradient backgrounds
- **Panel Colors**: #1e1e1e panel background
- **Text Colors**: Light text on dark backgrounds
- **Border Adjustments**: Golden borders with adjusted opacity

## Color Scheme
- **Primary**: #F39C12 (Warm golden orange)
- **Secondary**: #E6A500 (Darker gold)
- **Accent**: #FFC107 (Bright yellow)
- **Gradients**: 135deg linear gradients throughout

## Animation Timings
- **Cubic Bezier**: cubic-bezier(0.4, 0, 0.2, 1) for smooth easing
- **Hero Animations**: 0.8s duration with staggered delays
- **Hover Transitions**: 0.4s for interactive elements
- **Scroll Reveals**: 0.8s fade and slide animations

## Responsive Breakpoints
- **Desktop**: Full two-column layout with all effects
- **Tablet (992px)**: Columns stack, reduced spacing
- **Mobile (768px)**: Smaller text, compact padding, simplified animations
- **Small Mobile (480px)**: Centered layout, hidden cursor glow

## Performance Optimizations
- **GPU Acceleration**: transform and opacity for animations
- **will-change**: Applied to parallax elements
- **Intersection Observer**: Animations only trigger when visible
- **Conditional Rendering**: Cursor glow hidden on mobile

## Technical Implementation
- **React Hooks**: useState, useEffect, useRef
- **Event Listeners**: mousemove, scroll with cleanup
- **Dynamic Styles**: Inline styles for particle positions
- **Font Awesome Icons**: Used for all info item icons

## User Experience Enhancements
- **Visual Hierarchy**: Clear progression from hero to content
- **Interactive Feedback**: All clickable elements have hover states
- **Smooth Transitions**: No jarring movements or sudden changes
- **Accessibility**: Maintained semantic HTML structure
- **Loading Performance**: Lazy loading for map iframe

## Files Modified
1. `src/pages/Contact.jsx` - Enhanced with animations and effects
2. `src/pages/Contact.css` - New premium stylesheet (replaces locationStyle.css import)
3. `src/utils/constants.js` - No changes (data source)

## Original Features Preserved
✅ Two-column layout structure
✅ Info panel on left side
✅ Google Maps iframe on right side
✅ All contact information displayed
✅ "Get Directions" button functionality
✅ Responsive mobile stacking
✅ Dark mode compatibility

## New Premium Features Added
✨ Cursor glow effect
✨ Hero parallax scrolling
✨ Floating particles in hero
✨ Animated badges and labels
✨ Icon glow effects
✨ Staggered entrance animations
✨ Hover transformations
✨ Button shine effects
✨ Scroll-triggered reveals
✨ Floating background shapes
✨ Gradient text highlights
✨ Premium shadows and borders
