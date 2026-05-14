# Medico Link — Landing Page

The official landing page for **Medico Link**, a healthcare freelancing platform connecting professionals with hospitals and clinics across Nigeria for flexible, shift-based work.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **Language:** TypeScript
- **Font:** Plus Jakarta Sans (Google Fonts)

## Brand Colors

| Name | Hex |
|------|-----|
| Primary Green | `#2E865E` |
| Full Cream | `#FFC77D` |
| Pale Yellow | `#F5EBDB` |
| Blue | `#87CEEA` |
| Light Gray | `#F7F7F7` |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
medicolink/
├── app/
│   ├── layout.tsx          # Root layout + metadata + fonts
│   ├── page.tsx            # Main page — composes all sections
│   ├── globals.css         # Tailwind + custom animations
│   ├── not-found.tsx       # Custom 404 page
│   └── loading.tsx         # Loading state
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Sticky responsive navbar
│   │   └── Footer.tsx      # Footer with links + app store badges
│   └── sections/
│       ├── Hero.tsx            # Hero section with floating cards
│       ├── StatsBar.tsx        # Green stats strip
│       ├── HiringGap.tsx       # Problem statement + photo grid
│       ├── PlatformShowcase.tsx # App screenshots + feature cards
│       ├── FlexibleWork.tsx    # For professionals section
│       ├── HowItWorks.tsx      # 4-step process
│       ├── FindAndHire.tsx     # Split CTA for workers & hospitals
│       ├── Testimonials.tsx    # Review cards
│       ├── ForEmployers.tsx    # How it works for hospitals
│       └── Contact.tsx         # Contact form with success state
└── public/
    └── assets/             # All images and SVGs
```

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```
