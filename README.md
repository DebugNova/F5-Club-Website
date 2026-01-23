# Next.js + Tailwind CSS Template

A clean, production-ready Next.js 14 template with TypeScript and Tailwind CSS. Built for scalability and developer experience.

## 🚀 Features

- ⚡ **Next.js 14** - Latest App Router with React Server Components
- 🎨 **Tailwind CSS** - Utility-first CSS with custom configuration
- 📘 **TypeScript** - Full type safety
- 🌙 **Dark Mode** - Built-in dark mode support using CSS variables
- 🎯 **Absolute Imports** - Clean imports using `@/` prefix
- 🧩 **Reusable Components** - Pre-built UI components
- 📱 **Responsive Design** - Mobile-first approach
- ♿ **Accessible** - Semantic HTML and ARIA attributes
- 🔧 **ESLint** - Code quality and consistency
- 🎭 **Animation Ready** - Configured for Framer Motion and GSAP

## 📁 Folder Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles with CSS variables
├── components/
│   ├── ui/                # Reusable UI components
│   │   └── Button.tsx     # Button component with variants
│   └── layout/            # Layout components
│       ├── Navbar.tsx     # Navigation bar
│       └── Footer.tsx     # Footer
├── hooks/                 # Custom React hooks
│   ├── useMediaQuery.ts   # Media query hook
│   └── useMounted.ts      # Mount detection hook
├── lib/                   # Utility functions
│   └── utils.ts           # Helper functions
├── public/                # Static assets
└── styles/                # Additional styles (optional)
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Install dependencies:**

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. **Run the development server:**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. **Open your browser:**

Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run start
```

## 🎨 Tailwind Configuration

The template includes a custom Tailwind configuration with:

### CSS Variables
Colors are defined using CSS variables for easy theming:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 222.2 47.4% 11.2%;
  /* ... more variables */
}
```

### Dark Mode
Toggle dark mode by adding the `dark` class to the `<html>` element:

```tsx
<html className="dark">
```

### Container Defaults
Responsive container padding is pre-configured:

```js
container: {
  center: true,
  padding: {
    DEFAULT: '1rem',
    sm: '2rem',
    lg: '4rem',
    xl: '5rem',
    '2xl': '6rem',
  },
}
```

## 🧩 Components

### Button Component
Includes multiple variants and sizes:

```tsx
import Button from '@/components/ui/Button'

<Button variant="primary" size="lg">
  Click me
</Button>
```

**Variants:** `primary`, `secondary`, `outline`, `ghost`  
**Sizes:** `sm`, `md`, `lg`

### Layout Components
- **Navbar** - Responsive navigation with mobile menu placeholder
- **Footer** - Multi-column footer with links

## 🪝 Custom Hooks

### useMediaQuery
Responsive breakpoint detection:

```tsx
import { useMediaQuery, useIsMobile } from '@/hooks/useMediaQuery'

const isMobile = useIsMobile()
const isLarge = useMediaQuery('(min-width: 1024px)')
```

### useMounted
Prevent hydration mismatches:

```tsx
import { useMounted } from '@/hooks/useMounted'

const mounted = useMounted()
if (!mounted) return null
```

## 🎭 Adding Animation Libraries

### Framer Motion

```bash
npm install framer-motion
```

```tsx
'use client'
import { motion } from 'framer-motion'

export default function AnimatedComponent() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      Content
    </motion.div>
  )
}
```

### GSAP

```bash
npm install gsap
```

```tsx
'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function GSAPComponent() {
  const ref = useRef(null)
  
  useEffect(() => {
    gsap.to(ref.current, { 
      x: 100, 
      duration: 1 
    })
  }, [])
  
  return <div ref={ref}>Animated</div>
}
```

## 📦 Adding More Features

### State Management (Zustand)

```bash
npm install zustand
```

### Forms (React Hook Form)

```bash
npm install react-hook-form
```

### Data Fetching (TanStack Query)

```bash
npm install @tanstack/react-query
```

### Icons (Lucide React)

```bash
npm install lucide-react
```

## 🔧 Configuration Files

### TypeScript (`tsconfig.json`)
- Strict mode enabled
- Absolute imports with `@/` prefix
- Path aliases configured

### ESLint (`.eslintrc.json`)
- Next.js recommended rules
- React best practices

### PostCSS (`postcss.config.js`)
- Tailwind CSS processing
- Autoprefixer for browser compatibility

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Docker

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📝 Best Practices

1. **Use Server Components by default** - Only add `'use client'` when needed
2. **Absolute imports** - Use `@/` prefix for cleaner imports
3. **Type everything** - Leverage TypeScript for better DX
4. **Mobile-first** - Design for mobile, enhance for desktop
5. **Accessibility** - Use semantic HTML and ARIA attributes
6. **Performance** - Optimize images with Next.js Image component

## 🤝 Contributing

Feel free to customize this template for your needs!

## 📄 License

MIT License - feel free to use this template for personal or commercial projects.

## 🔗 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [React Documentation](https://react.dev)

---

Built with ❤️ using Next.js and Tailwind CSS
