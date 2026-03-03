import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import '@/lib/tailwind.css'
import { cn } from '@/lib/cn'

const fontSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const fontMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Commons',
  description:
    'Commons is an open-source, community-first video platform that gives university students a shared online space for studying, collaborating, and meeting in real time.',
}

type LayoutProps = Readonly<{
  children: React.ReactNode
}>

export default function Layout({ children }: LayoutProps) {
  return (
    <html lang="en">
      <body className={cn(fontSans.variable, fontMono.variable, 'antialiased')}>
        {children}
      </body>
    </html>
  )
}
