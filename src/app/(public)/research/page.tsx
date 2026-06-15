'use client'

import { useEffect, useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FlaskConical, BookOpen, ExternalLink, Mail, ChevronDown, ChevronUp,
  Beaker, Users, Globe, Award, ArrowRight, Filter
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { useTranslation } from '@/hooks/useTranslation'
import { useSettings } from '@/hooks/useSettings'
import { PageHero } from '@/components/public/PageHero'
import { ScrollReveal, StaggerContainer, StaggerItem, AnimatedCounter } from '@/components/public/ScrollReveal'
import { ResearchCenter, Publication } from '@/lib/types'

/* ── Skeleton ── */
function ResearchSkeleton() {
  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
      <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-3 w-3/4" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-2 w-full" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-4 w-5/6" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-1/3" />
    </div>
  )
}

/* ── Publication Card ── */
function PublicationCard({ pub }: { pub: Publication }) {
  const { t } = useTranslation()
  const typeColors: Record<string, string> = {
    journal: 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400',
    conference: 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',
    book: 'bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
  }

  return (
    <motion.div
      whileHover={{ x: 4 }}
      className="flex items-start gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all duration-300 group"
    >
      <div className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-amber-900/50 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
        <BookOpen className="w-5 h-5 text-amber-600 dark:text-amber-400" />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1 line-clamp-2 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
          {pub.title}
        </h4>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1.5">{pub.authors}</p>
        <div className="flex flex-wrap items-center gap-2 text-xs text-gray-400 dark:text-gray-500">
          <span className={`px-2 py-0.5 rounded-full font-medium capitalize ${typeColors[pub.type?.toLowerCase()] || 'bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}>
            {pub.type}
          </span>
          {pub.journal && <span>· {pub.journal}</span>}
          <span>· {pub.year}</span>
        </div>
      </div>
      {pub.doi && (
        <a
          href={`https://doi.org/${pub.doi}`}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 w-8 h-8 rounded-lg bg-gray-50 dark:bg-gray-700 flex items-center justify-center hover:bg-emerald-50 dark:hover:bg-emerald-900/50 text-gray-400 dark:text-gray-500 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
        </a>
      )}
    </motion.div>
  )
}

/* ── Main Page ── */
export default function ResearchPage() {
  const { t } = useTranslation()
  const language = useAppStore((s) => s.language)
  const { universityNameEN } = useSettings()
  const [centers, setCenters] = useState<ResearchCenter[]>([])
  const [loading, setLoading] = useState(true)
  const [expandedCenter, setExpandedCenter] = useState<string | null>(null)
  const [pubFilter, setPubFilter] = useState('all')

  useEffect(() => {
    document.title = `${t('research')} - ${universityNameEN}`
  }, [t, language, universityNameEN])

  useEffect(() => {
    fetch('/api/public/research')
      .then((res) => res.json())
      .then((data) => {
        const items = Array.isArray(data) ? data : data.data || []
        setCenters(items)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  // All publications with filter
  const allPublications = useMemo(() => {
    const pubs = centers.flatMap((c) => c.publications || [])
    if (pubFilter === 'all') return pubs.sort((a, b) => b.year - a.year)
    return pubs.filter((p) => p.type?.toLowerCase() === pubFilter).sort((a, b) => b.year - a.year)
  }, [centers, pubFilter])

  const pubTypes = useMemo(() => {
    const types = Array.from(new Set(centers.flatMap((c) => c.publications?.map((p) => p.type?.toLowerCase()).filter(Boolean) || [])))
    return ['all', ...types]
  }, [centers])

  const totalPubs = centers.reduce((sum, c) => sum + (c.publications?.length || 0), 0)

  return (
    <div>
      {/* Hero */}
      <PageHero
        title="researchCentersPublications"
        subtitle="exploreResearch"
        description="researchDescription"
        gradient="teal"
        badge="research"
        icon={FlaskConical}
      />

      {/* Research Metrics */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fadeUp">
            <div className="text-center mb-10">
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm uppercase tracking-wider">{t('researchMetrics')}</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
                {t('researchMetrics')}
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: centers.length, label: t('totalCenters'), icon: Beaker, color: 'from-emerald-500 to-teal-600' },
                { value: totalPubs, label: t('totalPublications'), icon: BookOpen, color: 'from-amber-500 to-orange-600' },
                { value: 42, label: t('activeProjects'), icon: FlaskConical, color: 'from-teal-500 to-emerald-600' },
                { value: 18, label: t('internationalCollabs'), icon: Globe, color: 'from-rose-500 to-pink-600' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-6 text-center group hover:shadow-lg transition-all duration-300"
                >
                  {/* Gradient mesh background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                  <div className="relative">
                    <stat.icon className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                    <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-1">
                      <AnimatedCounter value={stat.value} />
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Research Centers */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fadeUp" className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center">
                <Beaker className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
              </div>
              {t('researchCenters')}
            </h2>
          </ScrollReveal>

          {/* Loading */}
          {loading && (
            <div className="grid md:grid-cols-2 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <ResearchSkeleton key={i} />
              ))}
            </div>
          )}

          {/* Centers Grid */}
          {!loading && centers.length > 0 && (
            <StaggerContainer className="grid md:grid-cols-2 gap-6" staggerDelay={0.08}>
              {centers.map((center) => {
                const isExpanded = expandedCenter === center.id
                return (
                  <StaggerItem key={center.id}>
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 hover:shadow-xl transition-all duration-300 overflow-hidden group"
                    >
                      {/* Header */}
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/50 dark:to-emerald-900/50 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                          <Beaker className="w-6 h-6 text-teal-700 dark:text-teal-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-1 group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
                            {center.name}
                          </h3>
                          {center.directorName && (
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {t('director')}: <span className="text-emerald-700 dark:text-emerald-400 font-medium">{center.directorName}</span>
                            </p>
                          )}
                        </div>
                        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-emerald-50 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400 shrink-0">
                          {center.publications?.length || 0} {center.publications?.length === 1 ? t('publication') : t('publications')}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4 line-clamp-3">
                        {center.description}
                      </p>

                      {/* Contact */}
                      {center.contactEmail && (
                        <a
                          href={`mailto:${center.contactEmail}`}
                          className="inline-flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors mb-4"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          {center.contactEmail}
                        </a>
                      )}

                      {/* Publications toggle */}
                      {(center.publications?.length || 0) > 0 && (
                        <>
                          <button
                            onClick={() => setExpandedCenter(isExpanded ? null : center.id)}
                            className="flex items-center gap-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors"
                          >
                            <BookOpen className="w-4 h-4" />
                            {isExpanded ? t('hidePublications') : t('viewPublications')}
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </button>

                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                                className="mt-4 space-y-2 max-h-64 overflow-y-auto custom-scrollbar"
                              >
                                {center.publications?.map((pub) => (
                                  <PublicationCard key={pub.id} pub={pub} />
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      )}
                    </motion.div>
                  </StaggerItem>
                )
              })}
            </StaggerContainer>
          )}

          {/* Empty */}
          {!loading && centers.length === 0 && (
            <div className="text-center py-16">
              <Beaker className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400 text-lg">{t('noData')}</p>
            </div>
          )}
        </div>
      </section>

      {/* Recent Publications */}
      {!loading && allPublications.length > 0 && (
        <section className="py-16 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal variant="fadeUp">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  {t('recentPublications')}
                </h2>
                {/* Filter by type */}
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-gray-400" />
                  <select
                    value={pubFilter}
                    onChange={(e) => setPubFilter(e.target.value)}
                    className="text-sm border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  >
                    {pubTypes.map((type) => (
                      <option key={type} value={type}>
                        {type === 'all' ? t('all') : type === 'journal' ? t('journal') : type === 'conference' ? t('conference') : type === 'book' ? t('book') : type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-6 space-y-3">
                {allPublications.slice(0, 8).map((pub) => (
                  <PublicationCard key={pub.id} pub={pub} />
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* Collaboration CTA */}
      <section className="py-20 relative overflow-hidden">
        {/* Gradient mesh background */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-900 via-emerald-900 to-gray-950" />
        <div className="absolute inset-0" style={{
          background: [
            'radial-gradient(at 20% 80%, rgba(20,184,166,0.4) 0%, transparent 50%)',
            'radial-gradient(at 80% 20%, rgba(217,119,6,0.3) 0%, transparent 50%)',
            'radial-gradient(at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 50%)',
          ].join(', '),
        }} />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal variant="scale">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-sm text-white text-sm font-semibold rounded-full mb-6 border border-white/10"
            >
              <Globe className="w-4 h-4" />
              {t('collaborationTitle')}
            </motion.div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
              {t('collaborationTitle')}
            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
              {t('collaborationDesc')}
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold rounded-xl shadow-lg shadow-amber-500/20 hover:shadow-xl hover:shadow-amber-500/30 transition-all"
            >
              {t('getInTouch')}
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
