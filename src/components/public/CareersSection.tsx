'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Briefcase, MapPin, Clock, Building2, ExternalLink, ChevronDown } from 'lucide-react'
import { Career } from '@/lib/types'
import { useTranslation } from '@/hooks/useTranslation'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

const typeColors: Record<string, string> = {
  'full-time': 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400',
  'part-time': 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',
  'contract': 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
  'internship': 'bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
}

export function CareersSection() {
  const [careers, setCareers] = useState<Career[]>([])
  const [loading, setLoading] = useState(true)
  const [departmentFilter, setDepartmentFilter] = useState<string>('all')
  const [typeFilter, setTypeFilter] = useState<string>('all')

  const { t } = useTranslation()

  useEffect(() => {
    fetch('/api/public/careers')
      .then((res) => res.json())
      .then((data) => {
        const items = Array.isArray(data) ? data : data.data || []
        setCareers(items)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  // Derive filter options from data
  const departments = ['all', ...Array.from(new Set(careers.map((c) => c.department).filter(Boolean)))] as string[]
  const types = ['all', ...Array.from(new Set(careers.map((c) => c.type).filter(Boolean)))] as string[]

  const filteredCareers = careers.filter((c) => {
    if (departmentFilter !== 'all' && c.department !== departmentFilter) return false
    if (typeFilter !== 'all' && c.type !== typeFilter) return false
    return true
  })

  return (
    <section id="careers" className="py-20 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="text-amber-600 dark:text-amber-400 font-semibold text-sm uppercase tracking-wider">{t('careersTitle')}</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2 mb-4">
            {t('joinOurTeam')}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('careersDescription')}
          </p>
          <div className="w-20 h-1 bg-emerald-700 mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Filters */}
        {!loading && careers.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex flex-wrap items-center gap-3 mb-8"
          >
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-gray-400 dark:text-gray-500" />
              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="text-sm border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
              >
                {departments.map((d) => (
                  <option key={d} value={d}>
                    {d === 'all' ? t('allDepartments') : d}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-400 dark:text-gray-500" />
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="text-sm border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
              >
                {types.map((typeItem) => (
                  <option key={typeItem} value={typeItem}>
                    {typeItem === 'all' ? t('allTypes') : typeItem === 'full-time' ? t('fullTime') : typeItem === 'part-time' ? t('partTime') : typeItem === 'contract' ? t('contract') : typeItem === 'internship' ? t('internship') : typeItem.charAt(0).toUpperCase() + typeItem.slice(1).replace('-', ' ')}
                  </option>
                ))}
              </select>
            </div>

            <span className="text-sm text-gray-400 dark:text-gray-500 ml-auto">
              {filteredCareers.length} {t('positions')}{filteredCareers.length !== 1 ? 's' : ''}
            </span>
          </motion.div>
        )}

        {/* Loading Skeleton */}
        {loading && (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="rounded-xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 animate-pulse">
                <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded mb-3 w-1/3" />
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2 w-2/3" />
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
              </div>
            ))}
          </div>
        )}

        {/* Career Listings */}
        {!loading && filteredCareers.length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible" viewport={{ once: true }}
            className="space-y-4"
          >
            {filteredCareers.map((career) => (
              <motion.div
                key={career.id}
                variants={cardVariants}
                whileHover={{ x: 4 }}
                className="rounded-xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 hover:shadow-md transition-all duration-300 group"
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center shrink-0 group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/50 transition-colors">
                    <Briefcase className="w-6 h-6 text-emerald-700 dark:text-emerald-400" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="font-bold text-gray-900 dark:text-white text-lg group-hover:text-emerald-800 dark:group-hover:text-emerald-400 transition-colors">
                        {career.title}
                      </h3>
                      <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full capitalize ${typeColors[career.type] || 'bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}>
                        {career.type.replace('-', ' ')}
                      </span>
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-3 line-clamp-2">
                      {career.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                      {career.department && (
                        <div className="flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5" />
                          {career.department}
                        </div>
                      )}
                      {career.location && (
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" />
                          {career.location}
                        </div>
                      )}
                      {career.deadline && (
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {t('deadline')}: {new Date(career.deadline).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex sm:flex-col gap-2 shrink-0">
                    <button className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                      <ChevronDown className="w-3.5 h-3.5" />
                      {t('viewDetails')}
                    </button>
                    {career.applicationUrl ? (
                      <a
                        href={career.applicationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        {t('applyNowBtn')}
                      </a>
                    ) : (
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 transition-colors"
                      >
                        {t('applyNowBtn')}
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Empty State */}
        {!loading && careers.length === 0 && (
          <div className="text-center py-12">
            <Briefcase className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400">{t('noOpenPositions')}</p>
          </div>
        )}

        {/* No Filter Results */}
        {!loading && careers.length > 0 && filteredCareers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">{t('noFilterResults')}</p>
            <button
              onClick={() => { setDepartmentFilter('all'); setTypeFilter('all') }}
              className="mt-3 text-emerald-700 dark:text-emerald-400 font-medium text-sm hover:underline"
            >
              {t('clearFilters')}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
