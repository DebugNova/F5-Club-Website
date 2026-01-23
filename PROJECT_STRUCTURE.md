# Project Structure

Complete file structure of this Next.js + Tailwind CSS template.

```
Next.js + Tailwind CSS Template/
│
├── 📁 app/                          # Next.js App Router
│   ├── layout.tsx                   # Root layout with Navbar & Footer
│   ├── page.tsx                     # Home page with hero & features
│   ├── globals.css                  # Global styles + CSS variables
│   └── favicon.ico                  # App icon
│
├── 📁 components/                   # React components
│   ├── 📁 ui/                       # Reusable UI components
│   │   ├── Button.tsx               # Button with variants (primary, secondary, outline, ghost)
│   │   └── index.ts                 # Barrel exports
│   └── 📁 layout/                   # Layout components
│       ├── Navbar.tsx               # Responsive navigation bar
│       ├── Footer.tsx               # Multi-column footer
│       └── Container.tsx            # Responsive container wrapper
│
├── 📁 hooks/                        # Custom React hooks
│   ├── useMediaQuery.ts             # Media query detection (mobile, tablet, desktop)
│   └── useMounted.ts                # Mount detection for hydration
│
├── 📁 lib/                          # Utilities and helpers
│   ├── utils.ts                     # Helper functions (cn, formatDate, delay, truncate)
│   └── constants.ts                 # App constants (nav links, social links, breakpoints)
│
├── 📁 types/                        # TypeScript definitions
│   └── index.ts                     # Shared types and interfaces
│
├── 📁 public/                       # Static assets
│   └── .gitkeep                     # Keep directory in git
│
├── 📁 styles/                       # Additional styles (optional)
│   └── .gitkeep                     # Keep directory in git
│
├── 📄 Configuration Files
│   ├── package.json                 # Dependencies and scripts
│   ├── tsconfig.json                # TypeScript configuration
│   ├── next.config.js               # Next.js configuration
│   ├── tailwind.config.ts           # Tailwind CSS configuration
│   ├── postcss.config.js            # PostCSS configuration
│   ├── .eslintrc.json               # ESLint rules
│   ├── .prettierrc                  # Prettier formatting rules
│   ├── .prettierignore              # Prettier ignore patterns
│   ├── .gitignore                   # Git ignore patterns
│   └── .env.example                 # Environment variables template
│
└── 📄 Documentation
    ├── README.md                    # Complete documentation
    ├── QUICKSTART.md                # Quick start guide
    ├── CONTRIBUTING.md              # Contribution guidelines
    └── PROJECT_STRUCTURE.md         # This file
```

## Key Features by Directory

### 📁 app/
- **App Router** - Next.js 14 routing system
- **Server Components** - React Server Components by default
- **Layouts** - Shared layouts with metadata
- **Global Styles** - CSS variables for theming

### 📁 components/
- **UI Components** - Reusable, styled with Tailwind
- **Layout Components** - Page structure elements
- **TypeScript** - Fully typed components
- **Variants** - Multiple component variants

### 📁 hooks/
- **Custom Hooks** - Reusable React logic
- **Client-Side** - Marked with 'use client'
- **Responsive** - Media query utilities
- **SSR-Safe** - Hydration-aware hooks

### 📁 lib/
- **Utilities** - Helper functions
- **Constants** - App-wide constants
- **Type-Safe** - Full TypeScript support

### 📁 types/
- **Shared Types** - Common TypeScript interfaces
- **Centralized** - Single source of truth
- **Extensible** - Easy to add new types

## Import Paths

All directories support absolute imports using the `@/` prefix:

```typescript
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import type { User } from '@/types'
```

## Adding New Features

### New Page
```bash
# Create app/contact/page.tsx
```

### New Component
```bash
# Create components/ui/Card.tsx
# Export in components/ui/index.ts
```

### New Hook
```bash
# Create hooks/useLocalStorage.ts
```

### New Utility
```bash
# Add to lib/utils.ts or create lib/helpers.ts
```

## Best Practices

✅ **DO:**
- Use Server Components by default
- Add 'use client' only when needed
- Use absolute imports with `@/`
- Keep components small and focused
- Use Tailwind for styling
- Add TypeScript types

❌ **DON'T:**
- Mix client and server logic
- Use relative imports for shared code
- Add inline styles
- Create god components
- Skip TypeScript types

---

**Template Version:** 1.0.0  
**Next.js Version:** 14.2.3  
**Last Updated:** January 2026
