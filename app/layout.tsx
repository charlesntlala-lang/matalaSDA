import React from "react"
import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter'
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: '--font-playfair'
});

export const metadata: Metadata = {
  title: 'Matala SDA Church | Maseru, Lesotho',
  description: 'Welcome to Matala Seventh-day Adventist Church in Maseru, Lesotho. Join us for worship, fellowship, and spiritual growth.',
  keywords: ['Matala SDA Church', 'Seventh-day Adventist', 'Maseru', 'Lesotho', 'Church', 'Worship'],
  icons: {
    icon: '/images/LOGO-removebg-preview.png',
    apple: '/images/LOGO-removebg-preview.png',
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased text-foreground bg-background`}>
        {children}
      </body>
    </html>
  )
}
