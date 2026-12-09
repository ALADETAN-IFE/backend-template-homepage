import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { jsonLd, siteUrl } from '@/lib/seo'
import './globals.css'

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

// Optimized icon served by Cloudinary: auto-format, auto quality, scaled for metadata
const iconUrl = 'https://res.cloudinary.com/dserpv6p5/image/upload/f_auto,q_auto,w_128/v1768904987/ta86tuh6s5wledi2hkkg.png'
const ogImageUrl = 'https://res.cloudinary.com/dserpv6p5/image/upload/f_auto,q_auto,w_1200/v1768904987/ta86tuh6s5wledi2hkkg.png'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Backend Template Generator | Production-Ready Express API Scaffolding',
    template: '%s | Backend Template Generator',
  },
  description:
    'Generate production-ready Node.js backend APIs with Express.js. Supports TypeScript, JavaScript, monolith and microservices, Docker, PM2, JWT authentication, Zod validation, Swagger UI, and npm/pnpm/yarn/bun.',
  applicationName: 'Backend Template Generator',
  keywords: [
    'backend template',
    'express generator',
    'nodejs boilerplate',
    'typescript backend cli',
    'express microservices',
    'monolith backend template',
    'swagger openapi express',
    'zod validation express',
    'docker nodejs template',
    'pm2 microservices',
    '@ifecodes/backend-template',
  ],
  authors: [{ name: 'Aladetan Fortune Ife (IfeCodes)', url: 'https://github.com/ALADETAN-IFE' }],
  creator: 'Aladetan Fortune Ife (IfeCodes)',
  publisher: 'IfeCodes',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Backend Template Generator',
    title: 'Backend Template Generator | Production-Ready Express API Scaffolding',
    description:
      'Generate production-ready Node.js backend APIs with Express.js, TypeScript/JavaScript, microservices, Docker, PM2, Swagger UI, and Zod validation in seconds.',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: 'Backend Template Generator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Backend Template Generator | Production-Ready Express API Scaffolding',
    description:
      'Scaffold production-ready Express.js APIs (Monolith or Microservices) with TypeScript, Docker, PM2, JWT auth, Zod, and Swagger UI.',
    images: [ogImageUrl],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      {
        url: iconUrl,
        sizes: '128x128',
        type: 'image/png',
      },
    ],
    apple: [{ url: iconUrl, sizes: '128x128', type: 'image/png' }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${geist.variable} ${geistMono.variable}`}>
      <head>
        <link rel="preload" href={iconUrl} as="image" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1681271248297811" crossOrigin="anonymous"></script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`font-sans antialiased bg-background text-foreground`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
