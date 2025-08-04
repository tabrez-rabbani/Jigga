# Franchise Website Frontend

This is the frontend for the Jigga Dabeli & Pizza Cafe franchise website built with Next.js.

## Features

- ✅ Modern, responsive design
- ✅ Contact form with email notifications
- ✅ Callback request form
- ✅ Franchise application form
- ✅ Image optimization with Next.js
- ✅ SEO optimized
- ✅ Mobile-first design

## Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Create environment file:**
Create a `.env.local` file in the frontend directory:
```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

3. **Start the development server:**
```bash
npm run dev
```

4. **Open your browser:**
Visit [http://localhost:3000](http://localhost:3000) to see the website.

## Backend Setup

Make sure your backend is running on port 3001 before testing the forms:

```bash
cd ../backend
npm install
npm run dev
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
frontend/
├── src/
│   ├── app/           # Next.js app router pages
│   ├── components/    # React components
│   └── utils/         # Utility functions (API calls)
├── public/            # Static assets
└── .env.local         # Environment variables
```

## API Integration

The frontend connects to the backend API endpoints:
- `POST /api/contact` - Contact form submissions
- `POST /api/callback` - Callback requests
- `POST /api/franchise` - Franchise applications

## Technologies Used

- Next.js 15.4.1
- React 19.1.0
- Tailwind CSS
- Framer Motion
- Lucide React Icons

## Deployment

This frontend can be deployed on:
- Vercel (recommended)
- Netlify
- Any static hosting service

Make sure to set the `NEXT_PUBLIC_API_URL` environment variable to your backend URL in production.
