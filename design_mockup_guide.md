# Visual Design & Mockup Guide

## Design Principles for Psychological Satisfaction

### The Science of Visual Comfort

#### 1. Whitespace (Negative Space)
- **40-60% rule**: Aim for 40-60% of each section to be empty space
- Prevents cognitive overload
- Creates visual breathing room
- Makes important elements stand out

**Implementation:**
```css
.section {
  padding: 120px 60px; /* Generous vertical and horizontal padding */
}

.content-wrapper {
  max-width: 1200px;
  margin: 0 auto;
}

.text-block {
  max-width: 600px; /* Prevents eye strain from long line lengths */
  line-height: 1.7; /* Breathing room between lines */
  margin-bottom: 24px; /* Space between paragraphs */
}
```

#### 2. Visual Hierarchy
- **Size contrast**: 3:1 ratio between header and body text minimum
- **Color contrast**: 4.5:1 for normal text, 3:1 for large text
- **Weight contrast**: Mix 400 (regular) with 600+ (semi-bold/bold)

**Size Scale (based on 16px base):**
```
H1: 48-64px (3-4x base)
H2: 36-42px (2.25-2.625x base)
H3: 28-32px (1.75-2x base)
H4: 20-24px (1.25-1.5x base)
Body: 16-18px (1-1.125x base)
Small: 14px (0.875x base)
```

#### 3. Color Psychology in Practice

**Primary Brown (#6B4423)**
- Use for: Headers, primary CTAs, brand identity
- Psychology: Warmth, earthiness, reliability, comfort
- Weight: 30% of color usage

**Secondary Beige (#E8DCC4)**
- Use for: Section backgrounds, hover states, subtle accents
- Psychology: Calm, welcoming, neutral elegance
- Weight: 40% of color usage

**Neutral Cream (#F9F6F0)**
- Use for: Main background, cards, content areas
- Psychology: Cleanliness, simplicity, spaciousness
- Weight: 25% of color usage

**Accent Terracotta (#C87D5C)**
- Use for: CTAs, links, highlights, hover states
- Psychology: Energy, warmth, attention-grabbing
- Weight: 5% of color usage

---

## Wireframe Specifications

### Hero Section
```
┌─────────────────────────────────────────────────────┐
│  [Logo]                    Home About Menu Contact  │
│                                                       │
│                                                       │
│                  [CAFE NAME]                         │
│          Where morning begins                        │
│                                                       │
│              [Visit Us Button]                       │
│                                                       │
│                    ⌄ scroll                          │
└─────────────────────────────────────────────────────┘

Measurements:
- Navigation height: 80px
- Logo size: 120px x 40px
- Hero text centered, 100vh height
- H1: 64px, margin-bottom: 16px
- Subtitle: 18px, margin-bottom: 40px
- Button: 180px x 56px
```

### About Section
```
┌─────────────────────────────────────────────────────┐
│                                                       │
│                  Our Story                           │
│          The beginning of something special          │
│                                                       │
│  ┌─────────────────────┐  ┌──────────────────────┐ │
│  │                     │  │                      │ │
│  │  [Text Content]     │  │    [Cafe Image]      │ │
│  │  Lorem ipsum dolor  │  │                      │ │
│  │  sit amet...        │  │                      │ │
│  │                     │  │                      │ │
│  └─────────────────────┘  └──────────────────────┘ │
│                                                       │
└─────────────────────────────────────────────────────┘

Layout:
- Grid: 60% / 40% split
- Gap: 60px
- Text padding: 40px all sides
- Image: border-radius 12px, aspect-ratio 4:3
```

### Menu Section
```
┌─────────────────────────────────────────────────────┐
│                                                       │
│                  What We Brew                        │
│                                                       │
│  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐   │
│  │ ☕     │  │ ☕     │  │ ☕     │  │ ☕     │   │
│  │        │  │        │  │        │  │        │   │
│  │Espresso│  │ Latte  │  │Cappuc. │  │ Brew   │   │
│  │$3.50   │  │ $4.50  │  │$4.00   │  │$3.00   │   │
│  └────────┘  └────────┘  └────────┘  └────────┘   │
│                                                       │
│              [View Full Menu]                        │
│                                                       │
└─────────────────────────────────────────────────────┘

Card Specs:
- 4 columns on desktop, 2 on tablet, 1 on mobile
- Card size: 280px x 360px
- Image height: 200px
- Padding: 24px
- Border-radius: 12px
- Gap: 24px
```

### Location Section (with Map)
```
┌─────────────────────────────────────────────────────┐
│                                                       │
│                    Visit Us                          │
│              Find your way to great coffee           │
│                                                       │
│  ┌────────────────────────┐  ┌─────────────────┐   │
│  │                        │  │  📍 Address     │   │
│  │                        │  │  123 Coffee St  │   │
│  │    [Google Map]        │  │                 │   │
│  │                        │  │  ⏰ Hours       │   │
│  │                        │  │  Mon-Fri 7-7    │   │
│  │                        │  │                 │   │
│  │                        │  │  📞 Contact     │   │
│  │                        │  │  (555) 123-4567│   │
│  └────────────────────────┘  │                 │   │
│                               │  [Directions]   │   │
│                               └─────────────────┘   │
│                                                       │
└─────────────────────────────────────────────────────┘

Layout:
- Grid: 2fr 1fr (map larger)
- Map height: 500px
- Info cards: 24px gap between
- Button: full width, 56px height
```

---

## Interaction Design

### Button States
```css
/* Primary Button */
.btn-primary {
  background: #6B4423;
  color: white;
  padding: 16px 32px;
  border-radius: 8px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.btn-primary:hover {
  background: #C87D5C;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(107, 68, 35, 0.2);
}

.btn-primary:active {
  transform: translateY(0);
  box-shadow: 0 4px 12px rgba(107, 68, 35, 0.3);
}
```

### Card Hover Effect
```css
.menu-card {
  transition: transform 0.3s, box-shadow 0.3s;
}

.menu-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1);
}

.menu-card img {
  transition: transform 0.3s;
}

.menu-card:hover img {
  transform: scale(1.05);
}
```

### Smooth Scrolling
```css
html {
  scroll-behavior: smooth;
}

/* OR with JavaScript for better control */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  });
});
```

---

## Animation Guidelines

### Scroll Animations
```javascript
// Using Intersection Observer
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.animate').forEach(el => {
  observer.observe(el);
});
```

```css
.animate {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.animate.fade-in {
  opacity: 1;
  transform: translateY(0);
}
```

### Loading Animations
```css
/* Skeleton loader for images */
.skeleton {
  background: linear-gradient(
    90deg,
    #f0f0f0 25%,
    #e0e0e0 50%,
    #f0f0f0 75%
  );
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

---

## Responsive Design Breakpoints

### Mobile First Approach
```css
/* Base styles (mobile) */
.container {
  padding: 60px 20px;
}

.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

/* Tablet (768px+) */
@media (min-width: 768px) {
  .container {
    padding: 80px 40px;
  }
  
  .grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 30px;
  }
}

/* Desktop (1024px+) */
@media (min-width: 1024px) {
  .container {
    padding: 120px 60px;
  }
  
  .grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 40px;
  }
}
```

### Common Breakpoint Strategy
```css
/* Phone */
@media (max-width: 480px) {
  .hero h1 { font-size: 36px; }
  .nav { flex-direction: column; }
}

/* Tablet Portrait */
@media (min-width: 481px) and (max-width: 768px) {
  .hero h1 { font-size: 48px; }
  .grid { grid-template-columns: repeat(2, 1fr); }
}

/* Tablet Landscape / Small Desktop */
@media (min-width: 769px) and (max-width: 1024px) {
  .hero h1 { font-size: 56px; }
  .grid { grid-template-columns: repeat(3, 1fr); }
}

/* Desktop */
@media (min-width: 1025px) {
  .hero h1 { font-size: 64px; }
  .grid { grid-template-columns: repeat(4, 1fr); }
}
```

---

## Typography Implementation

### Font Loading Strategy
```html
<!-- Preload critical fonts -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<!-- Load fonts with display swap for better performance -->
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@400;500;600&family=Montserrat:wght@500;600&display=swap" rel="stylesheet">
```

```css
/* Font family variables */
:root {
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Inter', sans-serif;
  --font-accent: 'Montserrat', sans-serif;
}

/* Typography scale */
h1 {
  font-family: var(--font-heading);
  font-size: clamp(36px, 5vw, 64px); /* Responsive sizing */
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.02em; /* Tighter for large text */
}

body {
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.7;
  color: #3A3A3A;
}

.btn {
  font-family: var(--font-accent);
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.5px; /* Slightly wider for all-caps */
  text-transform: uppercase;
}
```

---

## Accessibility Considerations

### Keyboard Navigation
```css
/* Visible focus states */
*:focus {
  outline: 3px solid #C87D5C;
  outline-offset: 2px;
}

/* Skip to content link */
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: #6B4423;
  color: white;
  padding: 8px;
  z-index: 100;
}

.skip-link:focus {
  top: 0;
}
```

### ARIA Labels
```html
<!-- Navigation -->
<nav aria-label="Main navigation">
  <ul>
    <li><a href="#home">Home</a></li>
    <li><a href="#about">About</a></li>
  </ul>
</nav>

<!-- Map -->
<div id="map" role="application" aria-label="Google Maps showing cafe location"></div>

<!-- Buttons -->
<button aria-label="Get directions to cafe">
  <svg aria-hidden="true">...</svg>
  Get Directions
</button>
```

---

## Image Guidelines

### Dimensions & Formats

**Hero Image:**
- Desktop: 1920x1080px (16:9)
- Mobile: 1080x1920px (9:16)
- Format: WebP with JPG fallback
- Quality: 80-85%

**Menu Images:**
- Square: 800x800px (1:1)
- Format: WebP with JPG fallback
- Quality: 85-90% (food needs to look appetizing)

**Gallery Images:**
- Landscape: 1200x800px (3:2)
- Format: WebP with JPG fallback
- Quality: 80%

### Image Optimization
```html
<picture>
  <source type="image/webp" srcset="hero.webp">
  <source type="image/jpeg" srcset="hero.jpg">
  <img src="hero.jpg" alt="Cozy cafe interior with morning light" loading="lazy">
</picture>
```

---

## Performance Budget

### Target Metrics
- **First Contentful Paint**: < 1.2s
- **Largest Contentful Paint**: < 2.5s
- **Time to Interactive**: < 3.5s
- **Cumulative Layout Shift**: < 0.1
- **First Input Delay**: < 100ms

### Optimization Checklist
- [ ] Images optimized (WebP, compressed)
- [ ] CSS minified and critical CSS inlined
- [ ] JavaScript minified and deferred
- [ ] Fonts preloaded
- [ ] Third-party scripts (maps) loaded async
- [ ] Lazy loading for below-fold images
- [ ] CDN for static assets
- [ ] Gzip/Brotli compression enabled
- [ ] Browser caching configured

