'use client'

import { useEffect, useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Sparkles, GraduationCap, Users, Globe, BookOpen, Trophy } from 'lucide-react'
import { HeroSection } from '@/components/public/HeroSection'
import { StatsSection } from '@/components/public/StatsSection'
import { AboutSection } from '@/components/public/AboutSection'
import { FacultiesSection } from '@/components/public/FacultiesSection'
import { ProgramsSection } from '@/components/public/ProgramsSection'
import { NewsSection } from '@/components/public/NewsSection'
import { EventsSection } from '@/components/public/EventsSection'
import { TestimonialsSection } from '@/components/public/TestimonialsSection'
import { PartnersSection } from '@/components/public/PartnersSection'
import { ScrollReveal } from '@/components/public/ScrollReveal'
import { HeroSlide, Statistic } from '@/lib/types'
import { useAppStore } from '@/stores/app-store'
import { useTranslation } from '@/hooks/useTranslation'

interface HomeSection {
  id: string
  type: string
  title: string
  isActive: boolean
  order: number
}

/* Section divider with gradient fade */
function SectionDivider({ from = 'white', to = 'gray-50' }: { from?: string; to?: string }) {
  return (
    <div className="relative h-16 overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-b from-${from} to-${to}`} />
    </div>
  )
}

/* Modern CTA Section */
function CTASection() {
  const { t } = useTranslation()
  const language = useAppStore((s) => s.language)

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background gradient mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-emerald-800 to-gray-900" />
      <div className="absolute inset-0" style={{
        background: [
          'radial-gradient(at 20% 50%, rgba(217,119,6,0.2) 0%, transparent 50%)',
          'radial-gradient(at 80% 30%, rgba(16,185,129,0.15) 0%, transparent 50%)',
          'radial-gradient(at 50% 80%, rgba(6,95,70,0.2) 0%, transparent 50%)',
        ].join(', ')
      }} />

      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-amber-400/20 rounded-full"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal variant="scale">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/20 backdrop-blur-sm text-amber-300 rounded-full text-sm font-semibold mb-6 border border-amber-500/30">
            <Sparkles className="w-4 h-4" />
            {t('readyToStart')}
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fadeUp" delay={0.1}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            {t('ctaTitle')}
          </h2>
        </ScrollReveal>

        <ScrollReveal variant="fadeUp" delay={0.2}>
          <p className="text-lg text-emerald-200/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            {t('ctaDescription')}
          </p>
        </ScrollReveal>

        <ScrollReveal variant="fadeUp" delay={0.3}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/admissions"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-400 text-gray-900 font-bold rounded-xl hover:from-amber-400 hover:to-amber-300 transition-all duration-300 shadow-lg shadow-amber-500/25 hover:shadow-xl hover:shadow-amber-500/30 hover:-translate-y-0.5"
            >
              {t('applyNow')}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/programs"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 hover:border-white/30 transition-all duration-300 hover:-translate-y-0.5 backdrop-blur-sm"
            >
              {t('explorePrograms')}
              <BookOpen className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Quick stats */}
        <ScrollReveal variant="fadeUp" delay={0.5}>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: GraduationCap, value: '50+', label: t('programs') },
              { icon: Users, value: '10K+', label: t('students') },
              { icon: Globe, value: '30+', label: t('countries') },
              { icon: Trophy, value: '95%', label: t('employmentRate') },
            ].map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, y: -2 }}
                className="text-center group cursor-default"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm mb-3 group-hover:bg-amber-500/20 transition-colors duration-300">
                  <stat.icon className="w-5 h-5 text-amber-400" />
                </div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-emerald-300/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

/* Section renderer based on type */
function SectionRenderer({ type }: { type: string }) {
  switch (type) {
    case 'hero':
      return null // Hero is rendered separately
    case 'stats':
      return <StatsSectionWrapper />
    case 'about':
      return <AboutSection />
    case 'faculties':
      return <FacultiesSection />
    case 'programs':
      return <ProgramsSection />
    case 'news':
      return <NewsSection />
    case 'events':
      return <EventsSection />
    case 'testimonials':
      return <TestimonialsSection />
    case 'partners':
      return <PartnersSection />
    case 'cta':
      return <CTASection />
    default:
      return null
  }
}

/* Stats section with data fetching wrapper */
function StatsSectionWrapper() {
  const [statistics, setStatistics] = useState<Statistic[]>([])
  
  useEffect(() => {
    fetch('/api/public/home')
      .then(res => res.json())
      .then(data => setStatistics(data.statistics || []))
      .catch(() => {})
  }, [])

  return <StatsSection statistics={statistics} />
}

export default function HomePage() {
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([])
  const [sections, setSections] = useState<HomeSection[]>([])
  const [loading, setLoading] = useState(true)
  const { t } = useTranslation()

  useEffect(() => {
    Promise.all([
      fetch('/api/public/home').then(r => r.json()),
      fetch('/api/public/home-sections').then(r => r.json()),
    ])
      .then(([homeData, sectionsData]) => {
        setHeroSlides(homeData.heroSlides || [])
        setSections(sectionsData.sections || [])
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  // Sort sections by order
  const sortedSections = useMemo(() => 
    [...sections].sort((a, b) => a.order - b.order),
    [sections]
  )

  // Check if hero section is active
  const heroSection = sortedSections.find(s => s.type === 'hero')
  const otherSections = sortedSections.filter(s => s.type !== 'hero')

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center shadow-lg shadow-emerald-800/30">
            <span className="text-white font-bold text-2xl">A</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-2 h-2 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-2 h-2 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm">{t('loading')}</p>
        </motion.div>
      </div>
    )
  }

  return (
    <>
      {/* Hero Section - always first if active */}
      {heroSection?.isActive !== false && (
        <HeroSection slides={heroSlides} />
      )}

      {/* Dynamic sections based on admin configuration */}
      {otherSections.map((section, index) => {
        if (!section.isActive) return null

        return (
          <SectionRenderer key={section.id} type={section.type} />
        )
      })}

      {/* Newsletter section - always shown at bottom before footer */}
      <NewsletterSection />
    </>
  )
}

/* Newsletter section with modern design */
function NewsletterSection() {
  const { t } = useTranslation()
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    
    setSubmitting(true)
    try {
      const res = await fetch('/api/public/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (res.ok) {
        setSubmitted(true)
        setEmail('')
      }
    } catch {}
    setSubmitting(false)
  }

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="fadeUp">
          <div className="relative rounded-3xl overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-800 to-emerald-900 dark:from-emerald-900 dark:to-gray-900" />
            <div className="absolute inset-0" style={{
              background: 'radial-gradient(at 30% 50%, rgba(217,119,6,0.15) 0%, transparent 50%)',
            }} />
            
            <div className="relative z-10 px-8 py-14 md:px-16 md:py-20 flex flex-col md:flex-row items-center gap-10">
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  {t('newsletterTitle')}
                </h2>
                <p className="text-emerald-200/70 text-sm sm:text-base max-w-md">
                  {t('newsletterDescription')}
                </p>
              </div>

              <div className="w-full md:w-auto md:min-w-[400px]">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white/10 backdrop-blur-sm rounded-xl px-6 py-5 border border-white/20 text-center"
                  >
                    <div className="text-amber-400 text-3xl mb-2">✓</div>
                    <p className="text-white font-medium">{t('newsletterSuccess')}</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex gap-3">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t('enterEmail')}
                      required
                      className="flex-1 px-5 py-3.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all text-sm"
                    />
                    <motion.button
                      type="submit"
                      disabled={submitting}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-6 py-3.5 bg-gradient-to-r from-amber-500 to-amber-400 text-gray-900 font-semibold rounded-xl hover:from-amber-400 hover:to-amber-300 transition-all shadow-lg shadow-amber-500/20 disabled:opacity-50 text-sm whitespace-nowrap"
                    >
                      {submitting ? '...' : t('subscribe')}
                    </motion.button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
