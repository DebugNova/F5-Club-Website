import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import CustomCursor from '@/components/CustomCursor'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'F5 | Top Club of India',
  description: 'Official website of F5. Dominion, Consistency, Elite Teamwork.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} bg-aurora-navy text-white antialiased`}>
        <CustomCursor />
        {children}
        <Footer />
      </body>
    </html>
  )
}
