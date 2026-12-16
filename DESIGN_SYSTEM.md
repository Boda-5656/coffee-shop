# ☕ Coffee Shop App - Complete Design System

## 🎨 Color Palette

### Primary Colors (CSS Variables in `:root`)
- **--white-color**: `#f5f5f5` (Light white)
- **--dark-color**: `#121212` (Very dark black)
- **--primary-color**: `#1e1e2f` (Dark purple-black)
- **--secondary**: `#bb86fc` (Light purple - accent)
- **--bs-warning**: `#42a5f5` (Bright blue)

### Secondary Colors
- **--light-pink-color**: `#3a3a4f` (Dark pink/purple)
- **--medium-gray-color**: `#2a2a2a` (Dark gray)
- **Body Background**: `#05050a` or `#0a0a0f` (Very dark)

---

## 📐 Typography System

### Font Family
- **Primary**: `'Poppins', cursive, sans-serif`
- **Secondary**: `'Playfair Display', serif` (Logo/titles)
- **Web Font**: Google Fonts: Poppins (weights: 400, 500, 600, 700)

### Font Sizes (CSS Variables)
- **--font-size-s**: `0.9rem` (Small)
- **--font-size-n**: `1rem` (Normal)
- **--font-size-m**: `1.12rem` (Medium)
- **--font-size-l**: `1.5rem` (Large)
- **--font-size-xl**: `2rem` (Extra Large)
- **--font-size-xxl**: `2.3rem` (Heading)

### Font Weights
- **--font-weight-normal**: `400`
- **--font-weight-medium**: `500`
- **--font-weight-semibold**: `600`
- **--font-weight-bold**: `700`

---

## 🔲 Spacing & Sizing

### Border Radius
- **--border-radius-s**: `8px` (Small)
- **--border-radius-m**: `30px` (Medium)
- **--border-radius-circle**: `50%` (Full circle)

### Layout
- **--site-max-width**: `1300px` (Main container)
- **Content Padding**: `0 20px` (Mobile-first)
- **Section Padding**: `80px 20px` (Desktop), `40px 15px` (Mobile)

---

## 🌐 Global Styles

### Base Styles
- **Scroll Behavior**: Smooth scrolling enabled
- **Box Sizing**: `border-box` for all elements
- **List Style**: None (custom styling)
- **Link Decoration**: None removed
- **Button Styling**: No default borders/backgrounds
- **Image Sizing**: 100% width by default

### Section Styling
- **Position**: `relative`
- **Isolation**: `isolate` (new stacking context)

---

## 🎭 Component Designs

### 1. **Navbar** (`.navbar-container`, `.navbar`)
**Location**: `src/app/shared/components/nav-bar/nav-bar.component.css`

#### Features:
- **Position**: Fixed, top-centered at 24px
- **Width**: 100% max 1100px
- **Background**: Gradient backdrop blur effect
  ```css
  background: linear-gradient(135deg, rgba(30, 30, 47, 0.95) 0%, rgba(18, 18, 18, 0.98) 100%)
  backdrop-filter: blur(20px)
  ```
- **Border**: Rounded pill shape (999px)
- **Shadow**: Multi-layered purple glow
- **Z-Index**: 1000

#### Sub-components:
- **Logo Text**: `.logo-text`
  - Font: `Playfair Display` 1.5rem, 800 weight
  - Text Shadow: Purple glow effect
  - Letter Spacing: 4px
- **Nav Menu**: `.nav-menu`
  - Flex row layout
  - Purple dot separators between items
- **Nav Links**: `.nav-link`
  - Font size: 0.82rem
  - Color transition on hover
  - Text shadow on hover
- **Logout Button**: `.logout-btn.organized-logout`
  - Gradient border
  - Box shadow with glow
  - Transform on hover

#### Mobile Responsive:
- Below 900px: Mobile menu with backdrop blur
- Menu slides from left (-300px to 0)
- Hamburger menu icon appears

---

### 2. **Hero Section** (`.hero-section`)
**Location**: `src/app/features/home/hero/hero.component.css`

#### Background:
- **Canvas Animation**: Particle network system
- **Floating Orbs**: 3 gradient blur orbs with animation
  - Orb 1: Purple (400px)
  - Orb 2: Blue (350px)
  - Orb 3: Purple (250px)
  - Animation duration: 10-15s ease-in-out infinite

#### Card Layout:
- **Container**: `.section-content`
  - Min-height: 100vh
  - Gradient background with backdrop blur
  - 3D perspective transform
  - Animation entrance: `cardIn` 1.2s
  - Padding: 60px 70px
  - Border radius: 36px
  - Box shadow with glow

#### Content Elements:
- **Theme Toggle Button**: `.theme-toggle`
  - Circular button (44px)
  - Gradient background (secondary to blue)
  - Top-right corner positioned
  - Hover: Scale and rotate transform

- **Hero Details**: `.hero-details`
  - Max-width: 440px
  - Coffee Decoration: Line + Icon + Dots
  - Title: `.title-paradise`
    - Font size: 2.4rem
    - Gradient text (purple to pink)
  - Subtitle: `.subtitle`
    - Font size: 1.4rem
    - White color
  - Description: `.description`
    - Font size: 0.9rem
    - Opacity 0.7

- **Buttons**:
  - `.button`: Gradient background (secondary + blue)
  - `.button2`: Transparent with border
  - Both: Hover transform (translateY -2px)

- **Hero Image Wrapper**: `.hero-image-wrapper`
  - Contains `<model-viewer>` web component
  - Orbit rings animation (pulsing)
  - Orbit dots with glow
  - Platform glow effect

#### Mobile Responsive:
- Below 980px: Flex column layout, centered text
- Below 560px: Reduced padding, smaller title

---

### 3. **About Section** (`.about-section`)
**Location**: `src/app/features/home/about/about-section.component.css`

#### Layout:
- Min-height: 100vh
- Background: #0a0a0f
- Padding: 80px 20px

#### 3D Card System:
- **Main Card**: `.card`
  - Front: Product image
  - Back: Content (rotates on hover using rotateX)
  - Border gradient animation
  - Hover: Scale 1.03, glow effect

- **Card Image**: `.card__image`
  - Hover: Scale 0.85, rotate 3deg, blur

- **Card Content**: `.card__content`
  - Transform origin: bottom (flip from bottom)
  - Background: Dark gradient
  - Stats display (15+ Years, 50K Clients, 100% Organic)

#### About Details:
- **Section Title**: `.section-title`
  - Font size: 2.2rem
  - Color: Secondary (purple)
  - Icon with drop shadow
- **Social Links**: Grid of icons with hover effects

#### Mobile Responsive:
- Below 980px: Stack vertically, center aligned

---

### 4. **Gallery Section** (`.gallery-section`)
**Location**: `src/app/features/home/gallary/gallary.component.css`

#### Layout:
- **Grid System**: Flex wrap with gap 20px
- **Items**: calc(33.333% - 20px) width
  - Aspect ratio: 4/3
  - Border radius: 12px
  - Box shadow on hover

#### Effects:
- **Image**: Scale 1.1 and brightness on hover
- **Overlay**: Dark with blur, appears on hover
- **Text**: "Coffee Moments" overlay

#### Mobile Responsive:
- 992px: 2 columns (50% width)
- 576px: 1 column (100% width)

---

### 5. **Contact Section** (`.contact-section`)
**Location**: `src/app/features/home/contact/contact-section.component.css`

#### Background:
- Canvas animation (particle network)
- Floating orbs

#### Layout:
- Two-column layout: `.contact-wrapper`
  - **Left**: `.contact-info-card` (contact details)
  - **Right**: `.contact-form-card` (form inputs)

#### Info Card:
- Dark glass morphism background
- Backdrop blur 30px
- Border: subtle white border
- Box shadow: 0 25px 80px rgba(0,0,0,0.5)

#### Contact Items:
- **Icon Box**: Gradient circular (50px)
  - Background: Linear gradient (purple to blue)
  - Drop shadow: 0 8px 24px rgba(187, 134, 252, 0.35)
- **Item Hover**: translateX 10px

#### Form Elements:
- **Input/Textarea**: 
  - Background: rgba(255,255,255,0.03)
  - Border: 1px solid rgba(255,255,255,0.1)
  - Focus: Purple border with glow
  - Padding: 14px 16px
  - Border radius: 14px

#### Buttons:
- **Upload Button**: Transparent with border
- **Submit Button**: Gradient (secondary + blue)
  - Hover: translateY -1px
  - Box shadow: Gradient glow

#### Mobile Responsive:
- Below 576px: Stack vertically
- Form actions: Flex column with 100% width

---

### 6. **Testimonials Section** (`.testimonials-section`)
**Location**: `src/app/features/home/testimonials/testimonials-section.component.css`

#### Layout:
- Min-height: 100vh
- Background: #0a0a0f
- Swiper carousel (auto-rotate 3500ms)

#### Card Design:
- Width: min(700px, 90%)
- Background: Dark glass morphism
  - rgba(18, 18, 30, 0.72)
  - Backdrop blur 16px
- Border radius: 28px
- Padding: 32px 28px

#### Elements:
- **Avatar**: 88px circle, 3px purple border
  - Box shadow: 0 0 18px rgba(187, 134, 252, 0.35)
- **Rating**: 5 stars (gold #ffd76a)
- **Feedback**: 1.02rem, 1.8 line-height
- **Person Name**: 1.2rem, white
- **Person Role**: 0.8rem uppercase, 0.12em letter-spacing

#### Pagination:
- `.swiper-pagination-bullet`: Bullet dots
  - Background: rgba(255,255,255,0.4)
  - Active: Secondary (purple)

#### Mobile Responsive:
- Below 640px: Reduced padding, smaller text

---

### 7. **Footer** (`.footer-section`)
**Location**: `src/app/shared/components/footer/footer.component.css`

#### Layout:
- Background: `var(--primary-color)`
- Padding: 20px 0
- Display: Flex space-between

#### Elements:
- **Copyright Text**: `.copyright-text`
- **Social Links**: `.social-link-list`
  - Gap: 25px (desktop), 15px (mobile)
  - Font size: 1.5rem
  - Hover color: Secondary (purple)
- **Policy Links**: `.policy-link`
  - Separator: `|` character
  - Hover transition: 0.2s

#### Mobile Responsive:
- 768px: Flex column, centered, gap 20px
- 480px: Further reduced padding, single-column

---

### 8. **Login/Auth** (`.login-container`)
**Location**: `src/app/features/auth/login/login.component.css`

#### Background:
- Canvas particle animation (bgCanvas)
- Floating orbs

#### Container:
- Width: 360px (responsive 92% on mobile)
- Centered vertically and horizontally
- Min-height: 100vh

#### Form Content:
- **Background**: rgba(8,8,10,0.95)
- **Border radius**: 6px
- **Padding**: 36px 18px
- **Display**: Flex column, centered

#### Form Elements:
- **Icon**: SVG 260px (responsive to 160px)
- **Welcome Text**: 
  - Line 1: 26px white
  - Line 2: 14px, 0.7 opacity
- **Input Fields**:
  - Background: rgba(255,255,255,0.06)
  - Border: 1px solid rgba(255,255,255,0.04)
  - Padding: 8px 10px
  - Border radius: 4px
  - Icon size: 20px
- **Submit Button**:
  - Background: Secondary (purple)
  - Padding: 10px 20px
  - Border radius: 6px
  - Font weight: 600
  - Hover: Cursor pointer

---

### 9. **Basket/Sidebar** (`.basket-sidebar`)
**Location**: `src/app/features/basket/basket.component.css`

#### Layout:
- Width: 360px
- Background: `var(--primary-color)`
- Color: `var(--white-color)`
- Padding: 20px

#### Header:
- Font weight: 700
- Margin bottom: 12px

---

## 🎬 Animations & Transitions

### Keyframe Animations:

1. **orbFloat1** (12s ease-in-out infinite)
   - Translate and scale variations
   
2. **orbFloat2** (15s ease-in-out infinite)
   - Translate and scale variations
   
3. **orbFloat3** (10s ease-in-out infinite)
   - Center float movement

4. **cardIn** (1.2s cubic-bezier)
   - Entrance: opacity 0 → 1, translateY 40px → 0

5. **aboutEntrance** (1.2s cubic-bezier)
   - 3D perspective entrance

6. **imageReveal** (1.2s cubic-bezier)
   - 3D rotateY transition

7. **borderGlow** (4s ease infinite)
   - Background position animation

### Transitions:
- Default: `0.2s ease` to `0.3s ease`
- Card hovers: `0.1s ease-out` to `0.6s ease`
- Buttons: `0.25s ease`

---

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+ (Hero: 60px 70px padding)
- **Tablet**: 980px - 1199px (Full width, flex column)
- **Small Tablet**: 768px - 979px (Reduced spacing)
- **Mobile**: 576px - 767px (Stack vertically)
- **Phone**: Below 576px (Single column, mobile-first)

---

## 🌟 Visual Effects

### Backdrop Filters:
- Blur: 16px - 30px depending on component
- Opacity: 0.4 - 0.98 (background overlays)

### Box Shadows:
- Small: `0 4px 15px rgba(0, 0, 0, 0.3)`
- Medium: `0 8px 25px rgba(187, 134, 252, 0.3)`
- Large: `0 25px 80px rgba(0, 0, 0, 0.6)`
- Glow: `0 0 24px rgba(187, 134, 252, 0.12)`

### Text Shadows:
- Heading: `0 8px 20px rgba(0, 0, 0, 0.35)`
- Logo: Purple glow effect

### Gradients:
- **Primary**: Linear 135deg dark purple → black
- **Secondary**: 155deg subtle white overlay
- **Text**: Linear 135deg purple → pink
- **Button**: Linear 135deg purple → blue

---

## 🎯 Accessibility

- **Focus States**: Purple border/glow on inputs
- **Reduced Motion**: Animations disabled with `prefers-reduced-motion`
- **Color Contrast**: Purple on dark backgrounds meets WCAG standards
- **Touch Targets**: Minimum 44px for buttons
- **Font Scaling**: Responsive font sizes via CSS variables

---

## 📦 Component Structure

```
src/app/
├── shared/
│   └── components/
│       ├── nav-bar/          (Navbar styling)
│       ├── footer/           (Footer styling)
│       ├── modal/            (Modal styling)
│       ├── loading/          (Loading styling)
│       └── confirmation-dialog/
├── features/
│   ├── home/
│   │   ├── hero/             (Hero section)
│   │   ├── about/            (About section)
│   │   ├── gallary/          (Gallery section)
│   │   ├── contact/          (Contact section)
│   │   └── testimonials/     (Testimonials section)
│   ├── auth/
│   │   └── login/            (Login styling)
│   ├── menu/                 (Menu section)
│   ├── basket/               (Basket sidebar)
│   ├── checkout/             (Checkout styling)
│   └── orders/               (Orders styling)
└── styles.css                (Global styles)
```

---

## 🖼️ Design Tokens Summary

| Token | Value | Usage |
|-------|-------|-------|
| Primary Color | #1e1e2f | Backgrounds, containers |
| Secondary Color | #bb86fc | Accents, highlights, hovers |
| Warning Color | #42a5f5 | Blue accents, icons |
| White | #f5f5f5 | Text, light elements |
| Dark | #121212 | Darkest backgrounds |
| Accent Glow | rgba(187,134,252,0.x) | Shadows, borders |
| Blur Effect | 16px-30px | Glass morphism |
| Border Radius | 8px-36px | Rounded elements |

---

## 🎨 Design Philosophy

**Modern Dark Theme with Purple Accents**
- Premium coffee brand aesthetic
- Dark backgrounds reduce eye strain
- Purple secondary color creates luxury feel
- Glass morphism and blur effects for depth
- Smooth animations for interactive feedback
- Accessible color contrasts
- Mobile-first responsive design
- Performance-optimized (backdrop-filter used sparingly)

---

Generated: 2026-08-14
Version: 1.0
