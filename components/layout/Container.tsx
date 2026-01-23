import React from 'react'

interface ContainerProps {
  children: React.ReactNode
  className?: string
}

/**
 * Responsive container component
 * Wraps content with consistent padding and max-width
 */
export default function Container({ children, className = '' }: ContainerProps) {
  return (
    <div className={`container mx-auto px-4 ${className}`}>
      {children}
    </div>
  )
}
