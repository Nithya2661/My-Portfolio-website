# UI/UX Design Planning (Figma/Canva Style Concept)

## Color Palette (Dark Modern Theme)
- Primary BG: #0a0a0a (near-black)
- Secondary BG: #1a1a2e (dark navy)
- Accent Gradient: linear-gradient(135deg, #00d4ff 0%, #8b00ff 50%, #ff00ff 100%) (neon blue-purple)
- Glass BG: rgba(255,255,255,0.05)
- Text Primary: #ffffff
- Text Secondary: #b0b0b0
- Neon Glow: #00d4ff, box-shadow: 0 0 20px #00d4ff
- Success: #00ff88

## Typography (Google Fonts: Poppins, Inter, Roboto)
- Headings: Poppins Bold, clamp(2.5rem, 5vw, 4rem)
- Body: Inter Regular, 1.1rem line-height 1.6
- Labels: Roboto Medium, 1rem
- Clamp for responsive scaling.

## Spacing System (8pt Scale)
- Container Padding: 4rem (mobile 2rem)
- Section Gap: 5rem
- Card Margin: 2rem
- Input Padding: 1rem

## Button Styles
- Primary: Glass bg, neon border, padding 1rem 2rem, border-radius 50px, hover: glow + scale 1.05, transition 0.3s ease
- Social: Circular 3rem, gradient bg, hover rotate + lift

## Card Design (Glassmorphism)
- Bg: rgba(255,255,255,0.1), backdrop-filter: blur(20px), border: 1px solid rgba(255,255,255,0.2)
- Shadow: 0 8px 32px rgba(0,0,0,0.3)
- Hover: translateY(-4px), box-shadow glow

## Effects & Animations
- Glassmorphism: backdrop-blur, transparency
- Hovers: Lift (translateY), zoom (scale), glow (box-shadow animate)
- Transitions: 0.3s cubic-bezier(0.4,0,0.2,1)
- Scroll Reveal: Stagger fade-in/up (0.6s delay per item)
- Loading: Fullscreen gradient spinner fade-out

## UX Principles
- **Visual Hierarchy**: Large hero h1, decreasing sizes, bold accents.
- **Color Theory**: High contrast (14:1 WCAG), neon pops on dark.
- **Typography**: Readable, limited fonts, hierarchy via weight/size.
- **Alignment/Spacing**: Grid/flex centered, consistent gutters.
- **Responsive**: Mobile-first, breakpoints 480px (stack), 768px (2col), 1024px (3col). Touch-friendly buttons >44px.
- **Accessibility**: ARIA for menu/form, keyboard nav, reduced motion query.
- **Interactions**: Smooth no-reload sections, intuitive hamburger.

## Layout Concepts
- Overall: Full-height sections, side drawer menu (300px wide slide from right).
- Home: 50/50 split mobile stack.
- Projects: Masonry-like grid.
- Flow: Visual path top-to-bottom, CTAs prominent.

CSS Preview Example:
```css
.glass { background: rgba(255,255,255,0.1); backdrop-filter: blur(20px); }
.neon-glow { box-shadow: 0 0 30px #00d4ff; }
@keyframes glow { 0%,100%{opacity:1} 50%{opacity:0.5} }
```

