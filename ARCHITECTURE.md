# SwitchBike — Architecture & Planning Document

---

## 1. Sitemap

```
switchbike.com/
├── / (Home)
├── /bikes (Bike Listing)
│   └── /bikes/:slug (Bike Details)
├── /compare (Compare Bikes)
├── /pricing (Pricing & EMI)
├── /reviews (Customer Reviews)
├── /charging-stations (Charging Station Map)
├── /about (About Us)
└── /contact (Contact)
```

---

## 2. User Flows

### Primary Flow: Discovery → Purchase Intent
1. Land on Home → Hero CTA "Explore Bikes"
2. Bike Listing → Filter/Sort → Select Bike
3. Bike Details → Spec sheet, Gallery, Customizer
4. Compare (up to 3 bikes) → Decide
5. Pricing & EMI → Calculate EMI → Book Test Ride

### Secondary Flow: Direct Purchase
1. Home → "Book Test Ride" CTA
2. Contact form → Booking confirmation

### Wishlist Flow
1. Any bike card → Heart icon → Added to Wishlist (Redux)
2. Wishlist accessible from nav

---

## 3. Component Architecture

### Atomic Design System

#### Atoms
- Button (primary, secondary, ghost, icon)
- Badge (color, status, tag)
- Icon (SVG wrapper)
- Input, Textarea, Select
- Toggle (dark mode, filters)
- Spinner / Skeleton
- Tag / Chip

#### Molecules
- NavLink
- BikeCard (listing card)
- SpecRow (label + value)
- ReviewCard
- StatCounter (animated number)
- SearchBar (with debounce)
- RangeSlider
- PriceDisplay
- StarRating
- ToastNotification

#### Organisms
- Navbar (logo, links, search, dark mode, wishlist)
- Footer
- HeroSection (video bg, headline, CTAs)
- BikeGrid (responsive card grid)
- ComparisonTable
- EMICalculator
- RangeCalculator
- BikeCustomizer
- FAQAccordion
- ReviewCarousel
- ChargingMap
- BookingModal
- FilterSidebar

#### Templates
- PageLayout (Navbar + main + Footer)
- ListingLayout (sidebar + grid)
- DetailLayout (gallery + specs)

#### Pages
- HomePage
- BikesPage
- BikeDetailPage
- ComparePage
- PricingPage
- ReviewsPage
- ChargingStationsPage
- AboutPage
- ContactPage

---

## 4. Folder Structure

```
switchbike/
├── public/
│   ├── favicon.ico
│   └── og-image.jpg
├── src/
│   ├── assets/
│   │   ├── images/
│   │   └── videos/
│   ├── components/
│   │   ├── atoms/
│   │   ├── molecules/
│   │   ├── organisms/
│   │   └── templates/
│   ├── pages/
│   │   ├── Home/
│   │   ├── Bikes/
│   │   ├── BikeDetail/
│   │   ├── Compare/
│   │   ├── Pricing/
│   │   ├── Reviews/
│   │   ├── ChargingStations/
│   │   ├── About/
│   │   └── Contact/
│   ├── store/
│   │   ├── index.ts
│   │   ├── slices/
│   │   │   ├── bikesSlice.ts
│   │   │   ├── wishlistSlice.ts
│   │   │   ├── compareSlice.ts
│   │   │   ├── uiSlice.ts
│   │   │   └── bookingSlice.ts
│   ├── hooks/
│   │   ├── useDebounce.ts
│   │   ├── useDarkMode.ts
│   │   ├── useIntersectionObserver.ts
│   │   ├── useCountUp.ts
│   │   └── useLocalStorage.ts
│   ├── data/
│   │   ├── bikes.ts
│   │   ├── reviews.ts
│   │   ├── chargingStations.ts
│   │   ├── faqs.ts
│   │   └── team.ts
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   ├── emiCalculator.ts
│   │   ├── rangeCalculator.ts
│   │   └── cn.ts
│   ├── router/
│   │   └── index.tsx
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   └── main.tsx
├── tailwind.config.ts
├── vite.config.ts
└── tsconfig.json
```

---

## 5. Design System

### Color Palette
| Token           | Value     | Usage                        |
|----------------|-----------|------------------------------|
| primary         | #00C853   | CTAs, highlights, accents    |
| primary-dark    | #009624   | Hover states                 |
| primary-light   | #5EFC82   | Light accents                |
| neutral-900     | #111111   | Main text, backgrounds dark  |
| neutral-800     | #1E1E1E   | Dark surfaces                |
| neutral-700     | #2C2C2C   | Dark borders                 |
| neutral-600     | #444444   | Muted text dark              |
| neutral-400     | #888888   | Placeholder text             |
| neutral-200     | #D0D0D0   | Borders light                |
| neutral-100     | #F5F5F5   | Backgrounds light            |
| white           | #FFFFFF   | White text, light surfaces   |

### Typography
- Display: "Inter" 700/800, 48–96px
- Heading: "Inter" 600/700, 24–48px
- Body: "Inter" 400/500, 14–18px
- Mono: "JetBrains Mono" for specs/numbers

### Spacing
- 4px base unit → 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px

### Shadows
- sm: 0 1px 3px rgba(0,0,0,0.12)
- md: 0 4px 16px rgba(0,0,0,0.16)
- lg: 0 8px 32px rgba(0,0,0,0.20)
- glow: 0 0 24px rgba(0,200,83,0.4)

### Border Radius
- sm: 4px, md: 8px, lg: 16px, xl: 24px, full: 9999px

### Animation Principles
- Ease: cubic-bezier(0.16, 1, 0.3, 1) — snappy spring
- Duration: 200ms (micro), 400ms (standard), 800ms (hero)
- Stagger: 80ms between list items

---

## 6. API Structure (Mock Data Shape)

### Bike
```ts
interface Bike {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  price: number;
  images: string[];
  video?: string;
  colors: { name: string; hex: string }[];
  badge?: 'NEW' | 'BESTSELLER' | 'LIMITED';
  specs: {
    range: number;           // km
    topSpeed: number;        // km/h
    motor: string;           // e.g. "1500W BLDC Hub Motor"
    battery: string;         // e.g. "48V 20Ah Lithium"
    chargingTime: number;    // hours
    weight: number;          // kg
    payload: number;         // kg
    brakes: string;
    suspension: string;
    display: string;
    connectivity: string[];
    modes: string[];
  };
  features: string[];
  inStock: boolean;
  rating: number;
  reviewCount: number;
  category: 'commuter' | 'mountain' | 'performance' | 'cargo';
}
```

### Review
```ts
interface Review {
  id: string;
  bikeId: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
  helpful: number;
}
```

### ChargingStation
```ts
interface ChargingStation {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  type: 'fast' | 'standard';
  slots: number;
  available: number;
  hours: string;
}
```

---

## 7. Development Roadmap

### Milestone 1 — Foundation (Day 1)
- [x] Vite + React 18 + TypeScript setup
- [x] Tailwind CSS + design tokens
- [x] Router setup (all routes)
- [x] Redux store (all slices)
- [x] Mock data (all entities)
- [x] Base layout (Navbar + Footer)
- [x] Design system tokens

### Milestone 2 — Core Pages (Day 2–3)
- [x] Home Page (Hero, Stats, Featured Bikes, Features, Testimonials, CTA)
- [x] Bike Listing Page (filter, sort, search, grid)
- [x] Bike Detail Page (gallery, specs, customizer, booking)

### Milestone 3 — Features (Day 4–5)
- [x] Compare Page
- [x] Pricing & EMI Page
- [x] Reviews Page

### Milestone 4 — Remaining Pages (Day 6)
- [x] Charging Stations
- [x] About Us
- [x] Contact

### Milestone 5 — Polish (Day 7)
- [x] Framer Motion animations throughout
- [x] Skeleton loaders
- [x] Dark mode
- [x] Responsive QA
- [x] Performance optimization
- [x] SEO meta tags
