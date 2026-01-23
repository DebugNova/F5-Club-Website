/**
 * Application constants
 */

export const APP_NAME = 'Next.js Template'
export const APP_DESCRIPTION = 'A clean, production-ready Next.js 14 template with Tailwind CSS'

// Navigation links
export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/docs', label: 'Docs' },
] as const

// Social links
export const SOCIAL_LINKS = {
  github: 'https://github.com',
  twitter: 'https://twitter.com',
  discord: 'https://discord.com',
} as const

// Breakpoints (must match Tailwind config)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const
