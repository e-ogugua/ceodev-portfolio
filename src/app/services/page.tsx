import { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { ServicesHero } from '@/components/ServicesHero'
import { ServicesSection } from '@/components/ServicesSection'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Services - Emmanuel Chukwuka Ogugua',
  description: 'IT support, websites for small businesses, project coordination, and business operations support from Emmanuel Chukwuka Ogugua.',
  keywords: [
    'IT Support', 'Small Business Websites', 'Project Coordination', 'Business Operations',
    'Emmanuel Ogugua', 'Remote Support', 'Enugu'
  ],
  openGraph: {
    title: 'Services - Emmanuel Chukwuka Ogugua',
    description: 'IT support, websites for small businesses, and project coordination.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services - Emmanuel Chukwuka Ogugua',
    description: 'IT support, websites for small businesses, and project coordination.',
  },
}

export default function Services() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 transition-all duration-500">
      <Navigation />
      <ServicesHero />
      <ServicesSection />
      <Footer />
    </main>
  )
}
