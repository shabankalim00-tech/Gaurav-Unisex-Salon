# Gaurav Unisex Salon — Official Website

A luxury, editorial web experience crafted for **Gaurav Unisex Salon**, featuring a signature palette of **Charcoal Grey, Crisp White, and Metallic Gold**. Inspired by high-end salon platforms (like Sunny Hairport, Varun Attri Salon) and contemporary Pinterest aesthetics.

---

## 🌟 Key Features

1. **Luxury Visual Architecture & Branding**:
   - Palette: Deep Charcoal (`#121214`), Surface Grey (`#1A1A1E`), Soft White (`#F8F9FA`), and Royal Metallic Gold (`#D4AF37`).
   - High-fashion typography: Playfair Display / Cormorant Garamond serif headings paired with clean modern Montserrat sans-serif.

2. **Full Multi-Page Architecture**:
   - **Home (`/`)**: High-impact editorial hero, trust metrics, brand partner banner (Kérastase, L'Oréal, Olaplex, Dyson), featured services, live before/after slider, and Google review cards.
   - **About Us (`/about`)**: Founder Gaurav Salodiya's story, 4 core hygiene & quality pillars, master stylist profiles, and salon interior atmosphere.
   - **Services & Pricing (`/services`)**: Filterable categorized menu (Balayage, Cuts, Botox, Hydrafacials, Men's Grooming, Bridal & Nails) with live search and direct booking buttons.
   - **Transformations & Lookbook (`/gallery`)**: Interactive before-and-after drag sliders, stylist credits, and an Instagram reel feed.
   - **Online Booking (`/booking`)**: Multi-step reservation wizard with stylist preferences, date/time pickers, guest notes, and dual-action dispatch (Instant WhatsApp + Online Confirmation).
   - **Contact & Map (`/contact`)**: Store hours, contact details, embedded Google Map, and direct inquiry form.

3. **High-Converting Booking Integrations**:
   - **1-Click WhatsApp Booking**: Pre-fills client name, chosen treatment, preferred date/time slot, and opens a direct chat with the salon reception desk.
   - **Interactive Modal**: Quick reservation modal accessible across any service card.
   - **Floating WhatsApp Concierge**: Fixed bottom-right widget with pulsating ring and friendly prompt.

4. **Production Performance**:
   - Built on **React 18 + Vite 6 + Tailwind CSS**.
   - Sub-second page loads, zero runtime bloat, fully responsive across mobile, tablet, and desktop screens.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or pnpm

### Running in Development
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production
```bash
npm run build
```
The optimized production bundle is generated in the `dist/` folder, ready for deployment on Vercel, Netlify, Cloudflare Pages, or traditional web hosts.

### Preview Production Build
```bash
npm run preview
```

---

## 📂 Project Structure

```
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Sticky header with blur & mobile drawer
│   │   ├── Footer.jsx              # 4-column footer & newsletter signup
│   │   ├── WhatsAppWidget.jsx      # Floating WhatsApp chat button
│   │   ├── BeforeAfterSlider.jsx   # Interactive before/after split slider
│   │   ├── BookingModal.jsx        # Pop-up appointment form
│   │   └── ServiceCard.jsx         # Card component with starting price & tags
│   ├── data/
│   │   └── salonData.js            # Services, stylists, reviews, FAQs & info
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Gallery.jsx
│   │   ├── Booking.jsx
│   │   └── Contact.jsx
│   ├── App.jsx                     # Routes & global wrappers
│   ├── index.css                   # Custom gold gradients & base styles
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```
