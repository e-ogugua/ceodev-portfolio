import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

// Optimize fonts with Next.js 13+ font loading
const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
})
import { ThemeProvider } from '@/components/ThemeProvider'

export const metadata: Metadata = {
  title: {
    default: 'Emmanuel Chukwuka Ogugua - IT Support, Project Coordination & Business Operations',
    template: '%s | Emmanuel Chukwuka Ogugua'
  },
  description: 'IT support, websites for small businesses, and project coordination. Emmanuel Chukwuka Ogugua is Co-Founder and Executive Director of CEOTR Limited and Founder of PoshPOULE Farms Ltd, based in Abuja, Nigeria and open to remote work.',
  keywords: [
    'IT Support', 'Project Coordination', 'Business Operations', 'Small Business Websites',
    'Emmanuel Ogugua', 'CEOTR Limited', 'PoshPOULE Farms', 'Abuja', 'Remote IT Support',
    'Portfolio', 'Computer Support', 'Website Updates'
  ],
  authors: [{ name: 'Emmanuel Chukwuka Ogugua' }],
  creator: 'Emmanuel Chukwuka Ogugua',
  publisher: 'CEO Portfolio',
  metadataBase: new URL('https://ceodev.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Emmanuel Chukwuka Ogugua - IT Support, Project Coordination & Business Operations',
    description: 'IT support, websites for small businesses, and project coordination. Co-Founder and Executive Director of CEOTR Limited and Founder of PoshPOULE Farms Ltd.',
    url: 'https://ceodev.vercel.app',
    siteName: 'Emmanuel Ogugua',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Emmanuel Chukwuka Ogugua — IT Support, Project Coordination, and Business Operations',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Emmanuel Chukwuka Ogugua - IT Support, Project Coordination & Business Operations',
    description: 'IT support, websites for small businesses, and project coordination from Abuja, Nigeria. Open to remote work.',
    images: ['/images/og-image.png'],
    creator: '@emmachuka',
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
    icon: '/images/ChukwukaEmmanuelOguguaLogo.png',
    apple: '/images/ChukwukaEmmanuelOguguaLogo.png',
  },
  manifest: '/manifest.json',
  other: {
    'theme-color': '#00A3FF',
    'msapplication-TileColor': '#00A3FF',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  colorScheme: 'light dark',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Emmanuel Chukwuka Ogugua',
              alternateName: 'CEO Emmanuel',
              jobTitle: 'IT Support, Project Coordination, and Business Operations',
              description: 'Co-Founder and Executive Director of CEOTR Limited and Founder of PoshPOULE Farms Ltd. Provides IT support, websites for small businesses, and project coordination.',
              url: 'https://ceodev.vercel.app',
              email: 'e.ogugua.dev@gmail.com',
              telephone: '+2348064508595',
              sameAs: [
                'https://x.com/emmachuka',
                'https://www.linkedin.com/in/emmanuelogugua',
                'https://github.com/e-ogugua',
                'https://web.facebook.com/CEOICLtd/',
                'https://www.instagram.com/ceo231/'
              ],
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Abuja',
                addressCountry: 'Nigeria'
              },
              knowsAbout: [
                'IT Support',
                'Project Coordination',
                'Business Operations',
                'Website Development',
                'Windows and macOS Support',
                'Remote User Support'
              ],
              hasOccupation: {
                '@type': 'Occupation',
                name: 'IT Support and Project Coordination',
                occupationLocation: {
                  '@type': 'City',
                  name: 'Abuja, Nigeria'
                }
              },
              alumniOf: {
                '@type': 'EducationalOrganization',
                name: 'Federal University of Technology Owerri'
              },
              worksFor: [
                {
                  '@type': 'Organization',
                  name: 'CEOTR Limited',
                  url: 'https://ceotr-ltd-erp-suite.vercel.app/'
                },
                {
                  '@type': 'Organization',
                  name: 'PoshPOULE Farms Ltd',
                  url: 'https://poshpoule-farms.vercel.app'
                }
              ]
            })
          }}
        />
      </head>
      <body suppressHydrationWarning className={`${inter.variable} ${jetbrainsMono.variable} min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100 antialiased`}>
        {/* Skip to content link for keyboard navigation */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-md focus:shadow-lg"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <div className="relative">
            {/* Subtle background pattern - always dark for consistency */}
            <div className="fixed inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,rgba(15,23,42,0.8),rgba(15,23,42,0.4))] dark:[mask-image:linear-gradient(180deg,rgba(15,23,42,0.8),rgba(15,23,42,0.4))] opacity-40 pointer-events-none" />

            {/* Main content */}
            <div id="main-content" className="relative z-10">
              {children}
            </div>
          </div>
        </ThemeProvider>

        {/* Performance monitoring script */}
        <script
          defer
          data-domain="ceodev.vercel.app"
          src="https://plausible.io/js/script.js"
        />
      </body>
    </html>
  )
}
