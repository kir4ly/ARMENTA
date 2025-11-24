# Liquid Glass Hero Section

A premium, fullscreen hero section featuring animated blue light streaks on a dark background with floating liquid glass UI elements inspired by iOS design language.

## Files

- **liquid-glass-hero.html** - Complete standalone HTML file (no dependencies)
- **liquid-glass-hero-react.jsx** - React component version
- **liquid-glass-hero.css** - Extracted CSS for the React version

## Features

### Animated Background Layer
- Pure black base (`#02030A` / `#000000`)
- 4 independent blue light streaks/gradients
- Smooth, GPU-accelerated animations using CSS transforms
- Radial gradients with heavy blur (120px) for soft, diffused lighting
- Each streak has unique timing (16s-22s) for natural, organic movement

### Liquid Glass Components
- Main hero card with:
  - Semi-transparent background (`rgba(255, 255, 255, 0.03)`)
  - Strong backdrop blur (40px) + saturation boost
  - 28px border radius for smooth, rounded corners
  - 1px border with light blue/white tint
  - Top gradient highlight for light reflection effect
  - Outer glow border using ::after pseudo-element
  - Subtle floating animation (6s cycle)

- 3 floating accent chips with:
  - Similar glass effect with lighter background
  - 18px border radius
  - Independent floating animations (7s-9s)
  - Positioned absolutely around main card
  - Hidden on mobile for cleaner layout

### Typography
- **Display Font**: Anybody (Google Fonts) - bold, geometric, modern
- **Body Font**: Inter with system fallbacks
- Large, responsive heading (2.5rem - 5rem via clamp)
- Gradient text effect on heading
- Clear visual hierarchy
- Staggered fade-in animations (0s, 0.2s, 0.4s, 0.6s delays)

### Interactive Elements
- Primary button: Blue gradient with shine effect on hover
- Secondary button: Glass effect matching card aesthetic
- Smooth hover states with lift animation
- Full responsive behavior

## How the Background Animation Works

The animation system uses 4 `.light-streak` elements with:

1. **Base styling**: Each streak is a colored radial/ellipse gradient with heavy blur
2. **Keyframe animations**: CSS animations control position, scale, rotation, and opacity
3. **GPU acceleration**: Uses `transform` and `opacity` properties (hardware-accelerated)
4. **will-change**: Hints to browser for optimization

### Customizing Animation Speed

Edit the animation durations in the CSS:

```css
/* Faster animations - change from 18s to 10s */
.light-streak-1 {
    animation: float-diagonal-1 10s ease-in-out infinite;
}

/* Slower animations - change from 18s to 30s */
.light-streak-1 {
    animation: float-diagonal-1 30s ease-in-out infinite;
}
```

### Customizing Animation Intensity

**Movement distance**: Edit the `transform` values in keyframes:
```css
@keyframes float-diagonal-1 {
    50% {
        /* Change 25vw/20vh to 40vw/30vh for more movement */
        transform: translate(40vw, 30vh);
    }
}
```

**Opacity/brightness**: Edit opacity values in keyframes:
```css
@keyframes float-diagonal-1 {
    0%, 100% {
        opacity: 0.15; /* Lower = dimmer */
    }
    50% {
        opacity: 0.35; /* Higher = brighter */
    }
}
```

**Blur amount**: Edit the `filter` property:
```css
.light-streak {
    filter: blur(120px); /* Increase for softer, decrease for sharper */
}
```

**Size**: Edit width/height of individual streaks:
```css
.light-streak-1 {
    width: 800px;  /* Larger = more coverage */
    height: 800px;
}
```

## Installation

### Standalone HTML
Simply open `liquid-glass-hero.html` in a browser. No build process required.

### React Version
1. Copy `liquid-glass-hero-react.jsx` into your components folder
2. Copy `liquid-glass-hero.css` into your styles folder
3. Import in your app:

```jsx
import LiquidGlassHero from './components/liquid-glass-hero-react';
import './styles/liquid-glass-hero.css';

function App() {
  return <LiquidGlassHero />;
}
```

4. Make sure Google Fonts (Anybody, Inter) are loaded in your HTML:
```html
<link href="https://fonts.googleapis.com/css2?family=Anybody:wght@300;400;600;700;800&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
```

## Browser Support
- Chrome/Edge 88+ (backdrop-filter support)
- Safari 14+ (with -webkit- prefix)
- Firefox 103+ (backdrop-filter enabled by default)

For older browsers, the glass effect will gracefully degrade to solid backgrounds.

## Performance Notes
- All animations use GPU-accelerated properties (transform, opacity)
- `will-change` hints optimize rendering
- Blur filters are hardware-accelerated on modern browsers
- Mobile gets reduced blur (80px) for better performance
- Floating chips hidden on mobile to reduce render complexity

## Customization Tips
- Change color scheme by editing CSS variables in `:root`
- Adjust glass transparency by editing `rgba()` alpha values
- Modify border radius for different corner styles (18px-32px recommended)
- Add more floating chips by duplicating `.floating-chip` structure
- Change fonts by updating `font-family` declarations