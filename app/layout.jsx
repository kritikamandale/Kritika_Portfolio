import { Fraunces, Yeseva_One, Inter, Fira_Code } from 'next/font/google'
import './globals.css'
import '../src/styles/variables.css'
import SmoothScroll from '../src/components/SmoothScroll/SmoothScroll'

// ─── Self-hosted Google Fonts via next/font ───────────────────────────────────
// Fonts are downloaded at build time and served as first-party static assets.
// No external network request is made at runtime - eliminates the Google Fonts
// CDN dependency entirely and removes the need for preconnect hints.

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: 'variable',
  style: ['normal', 'italic'],
  axes: ['SOFT', 'WONK', 'opsz'],
  variable: '--font-heading-next',
  display: 'swap',
  preload: false, // Section headings use Fraunces below the hero.
})

const yesevaOne = Yeseva_One({
  subsets: ['latin'],
  weight: '400',
  style: ['normal'],
  variable: '--font-yeseva',
  display: 'swap',
  preload: false, // used on a single hero element only - not on critical path
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans-next',
  display: 'swap',
  preload: true,
})

const firaCode = Fira_Code({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono-next',
  display: 'swap',
  preload: false, // monospace font - not on critical path
})

const socialImage = {
  url: '/kritika-mandale-og-image.png?v=3',
  alt: 'Kritika Mandale – Full Stack & AI Developer, featuring her professional portrait and portfolio website.',
}

export const metadata = {
  metadataBase: new URL('https://www.kritikamandale.dev'),
  title: 'Kritika Mandale | Full Stack & AI Developer',
  description: 'Kritika Mandale is an AI/ML and Full-Stack Developer from Nagpur, India, building intelligent applications, computer vision systems, and AI-powered products like Skinest and SnapVerdict.',
  keywords: ['Web Developer', 'AI Developer', 'React', 'Frontend', 'Portfolio', 'Full Stack Developer', 'Kritika Mandale'],
  authors: [{ name: 'Kritika Mandale' }],
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-48.png', type: 'image/png', sizes: '48x48' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    title: 'Kritika Mandale | Full Stack & AI Developer',
    description: 'Kritika Mandale is an AI/ML and Full-Stack Developer from Nagpur, India, building intelligent applications, computer vision systems, and AI-powered products like Skinest and SnapVerdict.',
    url: 'https://www.kritikamandale.dev',
    siteName: 'Kritika Mandale Portfolio',
    images: [{ ...socialImage, width: 1200, height: 630, type: 'image/png' }],
    type: 'website',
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
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kritika Mandale | Full Stack & AI Developer',
    description: 'Kritika Mandale is an AI/ML and Full-Stack Developer from Nagpur, India, building intelligent applications, computer vision systems, and AI-powered products like Skinest and SnapVerdict.',
    images: [socialImage],
  },
}

export const viewport = {
  themeColor: '#f5f0eb',
}



export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      // CSS variables are applied here so they cascade to every element.
      // The existing --font-sans / --font-heading vars in variables.css
      // still work; these next/font vars override them with self-hosted files.
      className={`${fraunces.variable} ${yesevaOne.variable} ${inter.variable} ${firaCode.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Kritika Mandale",
              "jobTitle": "Full Stack and AI Developer",
              "url": "https://www.kritikamandale.dev",
              "sameAs": [
                "https://linkedin.com/in/kritikamandale",
                "https://github.com/kritikamandale",
                "https://instagram.com/can_did_kritika"
              ]
            })
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  )
}
