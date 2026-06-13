# Sattva Krushi Rasayan - Website

A modern React + TypeScript + Node.js website for Sattva Krushi Rasayan.

## Tech Stack
- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, React Router, Lucide Icons
- **Backend**: Node.js, Express, TypeScript
- **Fonts**: Playfair Display (display), DM Sans (body)

## Getting Started

### Install all dependencies
```bash
npm run install:all
```

### Run development server
```bash
npm run dev
```
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

### Build for production
```bash
npm run build
```

## Project Structure
```
sattva-krushi/
├── client/               # React frontend
│   ├── src/
│   │   ├── assets/       # Static data (products)
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   └── types/        # TypeScript types
│   └── ...
└── server/               # Express backend
    └── src/
        └── index.ts
```

## Pages
- `/` — Home (hero, stats, products, why choose us, services)
- `/products` — Product listing with filter by category
- `/products/:id` — Product detail page
- `/about` — About us page
- `/contact` — Contact form (sends to Express backend)

## Configuration
Copy `.env.example` to `.env` and fill in your values.
