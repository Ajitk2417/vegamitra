
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'
import { SmoothScroll } from '@/components/smooth-scroll'
import { Cursor } from '@/components/cursor'
import { Preloader } from '@/components/preloader'
import { StructuredData } from '@/components/structured-data'
import './globals.css'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
})

const siteUrl = 'https://vegamitra.com'
const siteName = 'Vegamitra Technologies'

const siteDescription =
  'Vegamitra Technologies provides managed IT services, cybersecurity, cloud solutions, IT infrastructure, AI automation, software solutions and technical support for businesses in India.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      'Vegamitra Technologies | IT Services, Cybersecurity & AI Solutions',
    template: '%s | Vegamitra Technologies',
  },

  description: siteDescription,
  applicationName: siteName,

  authors: [
    {
      name: siteName,
      url: siteUrl,
    },
  ],

  creator: siteName,
  publisher: siteName,
  category: 'Technology and IT Services',

  keywords: [
    'Vegamitra',
    'Vegamitra Technologies',
    'IT Services India',
    'Managed IT Services',
    'IT Support Services',
    'IT Infrastructure Solutions',
    'Cybersecurity Solutions',
    'Cloud Computing Services',
    'Cloud and DevOps',
    'AI Automation',
    'Business Process Automation',
    'Enterprise IT Solutions',
    'Software Solutions',
    'Annual Maintenance Contract',
    'AMC Support Services',
    'Digital Transformation',
    'Business Technology Solutions',
  ],

  alternates: {
    canonical: '/',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: siteName,
    title:
      'Vegamitra Technologies | Technology that moves business forward',
    description: siteDescription,
  },

  twitter: {
    card: 'summary_large_image',
    title: siteName,
    description: siteDescription,
    images: ['/opengraph-image'],
  },

  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        url: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        url: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
    shortcut: '/icon-light-32x32.png',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#142331',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en-IN"
      className={`${geist.variable} ${geistMono.variable} ${instrument.variable} bg-background`}
    >
      <body className="antialiased">
        <StructuredData />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-signal focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>

        <Preloader />

        <SmoothScroll>{children}</SmoothScroll>

        <Cursor />

        {process.env.VERCEL_ENV === 'production' && (
          <Analytics />
        )}
      </body>
    </html>
  )
}
