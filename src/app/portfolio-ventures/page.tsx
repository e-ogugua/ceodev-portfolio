import { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { PortfolioHero } from '@/components/PortfolioHero'
import { DynamicDevelopmentPortfolio } from '@/components/DynamicComponents'
import { DynamicBusinessVentures } from '@/components/DynamicComponents'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Business Ventures & Portfolio - Emmanuel Chukwuka Ogugua',
  description: 'Ventures and web projects from Emmanuel Chukwuka Ogugua, Co-Founder of CEOTR Limited and Founder of PoshPOULE Farms Ltd, including IT support work and websites for small businesses.',
  keywords: [
    'Business Ventures', 'Software Portfolio', 'Emmanuel Ogugua Projects',
    'Emmdra Empire', 'PoshPOULE Farms', 'CEOTR Ltd', 'Zereth Foods', 'Roka Table Water', 'CEOWrites',
    'EmmanuelOS Dashboard', 'FarmTrack App', 'Bible Game Hub', 'FinanceFlow Pro',
    'CodeMentor Academy', 'Jepligom Ministry', 'Tech Entrepreneur Ventures',
    'Full Stack Developer Portfolio', 'Business Leadership Portfolio'
  ],
  openGraph: {
    title: 'Business Ventures & Portfolio - Emmanuel Chukwuka Ogugua',
    description: 'Ventures and web projects from Emmanuel Chukwuka Ogugua, including CEOTR Limited and PoshPOULE Farms Ltd.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Business Ventures & Portfolio - Emmanuel Chukwuka Ogugua',
    description: 'Ventures and web projects from Emmanuel Chukwuka Ogugua, including CEOTR Limited and PoshPOULE Farms Ltd.',
  },
}

export default function PortfolioVentures() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 transition-all duration-500">
      <Navigation />
      <PortfolioHero />
      <DynamicBusinessVentures />
      <DynamicDevelopmentPortfolio />
      <Footer />
    </main>
  )
}
