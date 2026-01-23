/**
 * Shared TypeScript types and interfaces
 */

// Common component props
export interface BaseComponentProps {
  className?: string
  children?: React.ReactNode
}

// Navigation link type
export interface NavLink {
  href: string
  label: string
  icon?: React.ReactNode
}

// API response types
export interface ApiResponse<T> {
  data: T
  message?: string
  error?: string
}

// Example user type (customize as needed)
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}
