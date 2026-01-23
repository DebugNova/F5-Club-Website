# Quick Start Guide

Get your Next.js project running in 60 seconds!

## 📦 Installation

```bash
npm install
```

## 🚀 Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 🎯 Next Steps

### 1. Customize Branding
- Update `app/layout.tsx` metadata
- Replace `app/favicon.ico` with your logo
- Modify `lib/constants.ts` for app name and links

### 2. Add Pages
Create new pages in the `app/` directory:

```tsx
// app/about/page.tsx
export default function About() {
  return <div>About Page</div>
}
```

### 3. Create Components
Add reusable components to `components/ui/`:

```tsx
// components/ui/Card.tsx
export default function Card({ children }) {
  return (
    <div className="rounded-lg border p-6">
      {children}
    </div>
  )
}
```

### 4. Add Dark Mode Toggle
```tsx
'use client'
import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false)
  
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])
  
  return (
    <button onClick={() => setIsDark(!isDark)}>
      {isDark ? '☀️' : '🌙'}
    </button>
  )
}
```

### 5. Add API Routes
```tsx
// app/api/hello/route.ts
import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({ message: 'Hello World' })
}
```

### 6. Environment Variables
Copy `.env.example` to `.env.local` and add your variables:

```bash
cp .env.example .env.local
```

## 🎨 Customizing Tailwind

Edit `tailwind.config.ts` to add your colors, fonts, etc:

```ts
theme: {
  extend: {
    colors: {
      brand: '#your-color',
    },
    fontFamily: {
      sans: ['Your Font', 'sans-serif'],
    },
  },
}
```

## 📚 Common Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🔗 Helpful Links

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind Docs](https://tailwindcss.com/docs)
- [Full README](./README.md)

Happy coding! 🎉
