'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Beaker, BookOpen, ExternalLink, Mail, ChevronDown, ChevronUp } from 'lucide-react'
import { useTranslation } from '@/hooks/useTranslation'

interface Publication {
  id: string
  title: string
  authors: string
  abstract: string | null
  type: string
  journal: string | null
  year: number
  doi: string | null
}

interface ResearchCenter {
  id: string
  name: string
  slug: string
  description: string
  directorName: string | null
  contactEmail: string | null
  isActive: boolean
  publications: Publication[]
}

function ResearchSkeleton() {
  return (
    <div className="rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
      <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-3 w-3/4" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-2 w-full" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-4 w-5/6" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-1/3" />
    </div>
  )
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export function ResearchSection() {
  const [centers, setCenters] = useState<ResearchCenter[]>([])
  const [loading, setLoading] = useState(true)
  const [expandedCenter, setExpandedCenter] = useState<string | null>(null)

  const { t } = useTranslation()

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

  const toggleExpanded = (id: string) => {
    setExpandedCenter((prev) => (prev === id ? null : id))
  }

  // Collect all publications across centers
  const allPublications = centers.flatMap((c) => c.publications)
  const recentPublications = [...allPublications]
    .sort((a, b) => b.year - a.year)
    .slice(0, 5)

  return (
    <section id="research" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-amber-600 dark:text-amber-400 font-semibold text-sm uppercase tracking-wider">{t('researchCenters')}</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2 mb-4">
            {t('researchCentersPublications')}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('researchDescription')}
          </p>
          <div className="w-20 h-1 bg-emerald-700 mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid md:grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <ResearchSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Research Centers Grid */}
        {!loading && centers.length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible" viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6 mb-16"
          >
            {centers.map((center) => {
              const isExpanded = expandedCenter === center.id
              return (
                <motion.div
                  key={center.id}
                  variants={cardVariants}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 hover:shadow-lg transition-all duration-300 overflow-hidden"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center shrink-0">
                      <Beaker className="w-6 h-6 text-emerald-700 dark:text-emerald-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-1">{center.name}</h3>
                      {center.directorName && (
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {t('director')}: <span className="text-emerald-700 dark:text-emerald-400 font-medium">{center.directorName}</span>
                        </p>
                      )}
                    </div>
                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-emerald-50 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400 shrink-0">
                      {center.publications.length} {center.publications.length === 1 ? t('publication') : t('publications')}
                    </span>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
                    {center.description}
                  </p>

                  <div className="flex items-center gap-3 mb-4">
                    {center.contactEmail && (
                      <a
                        href={`mailto:${center.contactEmail}`}
                        className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        {center.contactEmail}
                      </a>
                    )}
                  </div>

                  {/* Publications toggle */}
                  {center.publications.length > 0 && (
                    <>
                      <button
                        onClick={() => toggleExpanded(center.id)}
                        className="flex items-center gap-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors"
                      >
                        <BookOpen className="w-4 h-4" />
                        {isExpanded ? t('hidePublications') : t('viewPublications')}
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>

                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-3 space-y-2 max-h-64 overflow-y-auto"
                        >
                          {center.publications.map((pub) => (
                            <div
                              key={pub.id}
                              className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 border border-gray-100 dark:border-gray-600"
                            >
                              <p className="text-sm font-medium text-gray-800 dark:text-gray-200 mb-1">{pub.title}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {pub.authors} · {pub.journal || pub.type} · {pub.year}
                              </p>
                              {pub.doi && (
                                <a
                                  href={`https://doi.org/${pub.doi}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 mt-1"
                                >
                                  <ExternalLink className="w-3 h-3" />
                                  {t('doi')}
                                </a>
                              )}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </>
                  )}
                </motion.div>
              )
            })}
          </motion.div>
        )}

        {/* Recent Publications */}
        {!loading && recentPublications.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              {t('recentPublications')}
            </h3>
            <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-6 space-y-4">
              {recentPublications.map((pub) => (
                <div
                  key={pub.id}
                  className="flex items-start gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 hover:shadow-sm transition-shadow"
                >
                  <div className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-amber-900/50 flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1 line-clamp-2">{pub.title}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{pub.authors}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400 font-medium capitalize">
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
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Empty State */}
        {!loading && centers.length === 0 && (
          <div className="text-center py-12">
            <Beaker className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400">{t('noData')}</p>
          </div>
        )}
      </div>
    </section>
  )
}
