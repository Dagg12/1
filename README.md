# Asante Eatery – Full-Stack Food Ordering & Delivery Prototype

**Saucy. Cheesy. Irresistible.**

A professional multi-role food ordering and delivery platform for Asante Eatery (Vanderbijlpark, South Africa).

## Features Implemented in this Prototype

- **Customer website**: Responsive storefront, searchable menu, working cart and demo checkout, customer order history and order tracking
- **Authentication**: Demo login/register with role-based access (Customer / Driver / Admin)
- **Admin dashboard**: Live demo metrics, order search/status/driver assignment, menu item editing and availability, customer lookup, driver availability and editable business settings
- **Driver portal**: Mobile-friendly availability toggle, assigned delivery queue and pickup/delivery status actions
- **Brand**: Original logo (SVG), seafood-inspired colour palette, Asante photography from supplied ZIP
- **Responsive**: Mobile, tablet and desktop layouts
- **Demo mode**: Order, menu and business-setting changes persist in this browser using localStorage; sample orders are included to explore each role

## Demo Accounts

| Role     | Email              | Password |
|----------|--------------------|----------|
| Customer | customer@demo.com  | demo123  |
| Driver   | driver@demo.com    | demo123  |
| Admin    | admin@demo.com     | demo123  |

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open http://localhost:5173

## Tech Stack

- React 18 + TypeScript + Vite
- Tailwind CSS
- React Router
- Lucide Icons
- Leaflet (ready for maps)
- Supabase client prepared (add your keys)

## Project Structure

```
asante-eatery-system/
├── public/
│   ├── logo/          # SVG logos & favicon
│   └── images/food/   # Enhanced Asante food photography
├── src/
│   ├── components/
│   ├── contexts/      # Auth + Cart
│   ├── data/          # Menu seed data
│   ├── layouts/       # Customer / Admin / Driver
│   ├── pages/         # All role-specific pages
│   └── ...
├── supabase/          # Migrations & seed (extend here)
└── README.md
```

## Connecting Supabase (Next Steps)

1. Create a Supabase project
2. Copy `.env.example` to `.env` and add:
   ```
   VITE_SUPABASE_URL=your-url
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```
3. Apply SQL migrations from `supabase/migrations/`
4. Replace demo auth/cart with Supabase Auth + Realtime
5. Enable Row Level Security for roles
6. Configure Storage for menu images

## Business Info

- **Location**: CE1, Vanderbijlpark, Gauteng
- **WhatsApp**: 068 231 1109 → https://wa.me/27682311109
- **Instagram**: @asante_eatery
- **Delivery areas**: Vanderbijlpark, Sharpeville, Bedworth Park, Vereeniging, Bophelong
- **Currency**: ZAR (R)
- **Timezone**: Africa/Johannesburg

Prices are intentionally shown as **R000** placeholders until real pricing is configured in the admin panel.

## Notes

- This is a functional prototype. Core flows (browse → cart → checkout, role dashboards) work in demo mode.
- Live GPS tracking, real payments and production RLS require Supabase + credentials.
- Food images are from the supplied Asante Eatery ZIP and used as primary product photography.
- Logo files are original SVG assets created for the brand.

Built as a complete starting point for a production Mr D / Uber Eats style experience tailored to Asante Eatery.
