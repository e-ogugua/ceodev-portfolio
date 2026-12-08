import { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { AboutHero } from '@/components/AboutHero'
import { Timeline } from '@/components/Timeline'
import { PersonaChart } from '@/components/PersonaChart'
import { RandomFacts } from '@/components/RandomFacts'
import { SkillsSection } from '@/components/SkillsSection'
import { FeaturedProject } from '@/components/FeaturedProject'
import { BlogShowcase } from '@/components/BlogShowcase'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'About Emmanuel Chukwuka Ogugua',
  description: 'About Emmanuel Chukwuka Ogugua, an IT support and operations professional in Enugu, Nigeria. Co-Founder and Executive Director of CEOTR Limited and Founder of PoshPOULE Farms Ltd.',
  keywords: [
    'About Emmanuel Ogugua', 'IT Support', 'Project Coordination', 'Business Operations',
    'CEOTR Limited', 'PoshPOULE Farms', 'Enugu', 'Remote Work'
  ],
  openGraph: {
    title: 'About Emmanuel Chukwuka Ogugua - IT Support & Project Coordination',
    description: 'IT support, websites for small businesses, and project coordination. Co-Founder of CEOTR Limited and Founder of PoshPOULE Farms Ltd.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Emmanuel Chukwuka Ogugua - IT Support & Project Coordination',
    description: 'IT support, websites for small businesses, and project coordination from Enugu, Nigeria.',
  },
}

export default function About() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 transition-all duration-500">
        <Navigation />
        <AboutHero />
        <Timeline />
        <PersonaChart />
        <RandomFacts />
        <SkillsSection />
        <FeaturedProject />
        <BlogShowcase />
        <Footer />
      </main>
  )
}
