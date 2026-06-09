# SwitchBike — Ride the Future

A premium electric bicycle e-commerce website built with modern frontend technologies. Fully responsive, animated, and production-ready.

**Live Demo:** [switchbike.vercel.app](https://switchbike.vercel.app)

---

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** — build tool
- **Tailwind CSS** — styling
- **Redux Toolkit** — state management
- **React Router v6** — routing
- **Framer Motion** — animations
- **React Hook Form + Zod** — form validation
- **Recharts** — data visualization
- **React Leaflet** — interactive maps

---

## Features

- **9 pages** — Home, Bikes, Bike Detail, Compare, Pricing, Reviews, Charging Stations, About, Contact
- **Animated hero** with parallax scroll and floating particles
- **Left sidebar filter** on Bikes page with category, price, sort, stock toggle — slide-in drawer on mobile
- **3D tilt cards** on bike listings using mouse position tracking
- **EMI Calculator** with Recharts chart — down payment, tenure, interest rate sliders
- **Range Calculator** — adjusts for rider weight, terrain, and ride mode
- **Compare page** — side-by-side specs for up to 3 bikes
- **Interactive Leaflet map** for 12 charging stations with live slot availability
- **Booking modal** — React Hook Form + Zod validation
- **Wishlist & Compare** — persisted to localStorage via Redux
- **Dark mode** — class-based, persisted to localStorage
- **Live search** with debounce in navbar
- **Page transitions** — smooth fade/slide between routes
- **Route progress bar** on navigation
- **Animated stat counters** — count up on scroll into view
- **Fully responsive** — mobile drawer, tablet, desktop layouts

---

## Pages

| Route | Page |
|---|---|
| `/` | Home |
| `/bikes` | All Bikes (with filters) |
| `/bikes/:slug` | Bike Detail |
| `/compare` | Compare Bikes |
| `/pricing` | Pricing & EMI Calculator |
| `/reviews` | Customer Reviews |
| `/charging-stations` | Charging Map |
| `/about` | About Us |
| `/contact` | Contact |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

---

## Project Structure

```
src/
├── components/
│   ├── atoms/       # Badge, Button, StarRating, Skeleton, Reveal, etc.
│   ├── molecules/   # BikeCard (3D tilt)
│   ├── organisms/   # Navbar, Footer, BookingModal, PageHero
│   └── templates/   # PageLayout
├── pages/           # All 9 route pages
├── store/           # Redux slices (wishlist, compare, ui)
├── data/            # Mock data (bikes, reviews, FAQs, team, stations)
├── hooks/           # useCountUp, useDebounce, useIntersectionObserver
├── types/           # TypeScript interfaces
└── utils/           # cn(), emiCalculator
```
