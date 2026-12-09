'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Headphones, Briefcase, ExternalLink, Mail } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const personas = [
  {
    id: 0,
    title: 'IT Support',
    subtitle: 'Computers, software, and small-business websites',
    description: 'Hands-on support for Windows and macOS, software setup, Wi-Fi, and websites for small businesses. Based in Abuja, Nigeria, and open to remote work.',
    primaryCta: 'View My Work',
    primaryCtaLink: '/portfolio-ventures',
    secondaryCta: 'Learn More',
    secondaryCtaLink: '/about',
    icon: Headphones,
    gradient: 'from-primary via-slate-800 to-primary',
    image: '/images/optimized/DevEngineerHeroimage2.webp',
  },
  {
    id: 1,
    title: 'Project Coordination',
    subtitle: 'Business operations and founder-led delivery',
    description: 'Co-Founder and Executive Director of CEOTR Limited, and Founder of PoshPOULE Farms Ltd. I plan the work, coordinate people, and keep records, budgets, and client communication moving.',
    primaryCta: 'About Me',
    primaryCtaLink: '/about',
    secondaryCta: 'Get In Touch',
    secondaryCtaLink: '/contact',
    icon: Briefcase,
    gradient: 'from-secondary via-purple-900 to-secondary',
    image: '/images/optimized/bizStrategistHeroimage.webp',
  },
]

export function HeroSection() {
  const [currentPersona, setCurrentPersona] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentPersona((prev) => (prev + 1) % personas.length)
    }, 6000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const handlePersonaChange = (index: number) => {
    setCurrentPersona(index)
    setIsAutoPlaying(false)
  }

  const currentPersonaData = personas[currentPersona]

  return (
    <section className="relative mt-20 bg-slate-950 lg:grid lg:min-h-[calc(100vh-5rem)] lg:grid-cols-2">
      <div className="relative aspect-video w-full overflow-hidden lg:aspect-auto lg:h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPersona}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <Image
              src={currentPersonaData.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority={currentPersona === 0}
              className="object-cover object-center"
            />
            <div className={`absolute inset-0 bg-gradient-to-b ${currentPersonaData.gradient} opacity-20`} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative z-10 flex items-center bg-slate-950 px-4 py-6 sm:px-6 sm:py-8 lg:order-first lg:px-10 lg:py-12 xl:px-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPersona}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45 }}
            className="mx-auto w-full max-w-3xl text-center lg:mx-0 lg:text-left"
          >
            <div className="mb-3 flex items-center justify-center gap-3 lg:justify-start">
              <div className="rounded-xl bg-gradient-to-r from-primary to-secondary p-2.5 shadow-lg">
                <currentPersonaData.icon className="h-5 w-5 text-white sm:h-6 sm:w-6" aria-hidden="true" />
              </div>
              <p className="text-sm font-medium text-slate-200 sm:text-base">
                IT Support · Project Coordination · Business Operations
              </p>
            </div>

            <h1 className="text-balance text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              {currentPersonaData.title}
            </h1>
            <p className="mx-auto mt-2 max-w-2xl text-base font-medium leading-snug text-slate-100 sm:text-lg lg:mx-0">
              {currentPersonaData.subtitle}
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base lg:mx-0">
              {currentPersonaData.description}
            </p>

            <div className="mt-5 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
              <Link href={currentPersonaData.primaryCtaLink} className="sm:w-auto">
                <motion.span
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-primary/60 bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white shadow-xl sm:w-auto sm:px-8 sm:py-4 sm:text-base"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {currentPersonaData.primaryCta}
                  <ArrowRight size={18} />
                </motion.span>
              </Link>
              <Link href={currentPersonaData.secondaryCtaLink} className="sm:w-auto">
                <motion.span
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm sm:w-auto sm:px-8 sm:py-4 sm:text-base"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {currentPersonaData.id === 1 ? <Mail size={18} /> : <ExternalLink size={16} />}
                  {currentPersonaData.secondaryCta}
                </motion.span>
              </Link>
            </div>

            <div className="mt-6 flex justify-center gap-2 lg:justify-start">
              {personas.map((persona, index) => (
                <button
                  key={persona.id}
                  type="button"
                  onClick={() => handlePersonaChange(index)}
                  className={`relative before:absolute before:-inset-y-4 before:-inset-x-1 before:content-[''] h-3 w-3 rounded-full transition-all duration-300 ${
                    index === currentPersona
                      ? 'scale-125 bg-gradient-to-r from-primary to-secondary'
                      : 'bg-white/40 hover:bg-white/70'
                  }`}
                  aria-label={`Show ${persona.title}`}
                  aria-current={index === currentPersona ? 'true' : undefined}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
