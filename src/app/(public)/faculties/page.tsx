'use client'

import { useEffect, useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Building2, ArrowRight, Search, Users, BookOpen, GraduationCap,
  Mail, Phone, Globe, LayoutGrid, List, Filter
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { useTranslation } from '@/hooks/useTranslation'
import { useSettings } from '@/hooks/useSettings'
import { Faculty } from '@/lib/types'
import { PageHero } from '@/components/public/PageHero'
import { ScrollReveal, StaggerContainer, StaggerItem, AnimatedCounter } from '@/components/public/ScrollReveal'

export default function FacultiesPage() {
  const { t, language, isRtl } = useTranslation()
  const lang = useAppStore((s) => s.language)
  const { universityNameEN } = useSettings()

  useEffect(() => {
    document.title = `${t('faculties')} - ${universityNameEN}`
  }, [t, lang, universityNameEN])

  const [faculties, setFaculties] = useState<Faculty[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedType, setSelectedType] = useState<string>('all')

  useEffect(() => {
    fetch('/api/public/faculties')
      .then((res) => res.json())
      .then((data) => setFaculties(data.data || []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  // Extract unique "types" (based on description keywords or just show all)
  const facultyTypes = useMemo(() => {
    const types = new Set<string>()
    faculties.forEach((f) => {
      if (f.departments && f.departments.length > 0) {
        types.add('academic')
      }
    })
    return ['all', ...Array.from(types)]
  }, [faculties])

  const filtered = useMemo(() => {
    let result = faculties
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.description.toLowerCase().includes(q) ||
          (f.deanName && f.deanName.toLowerCase().includes(q))
      )
    }
    return result
  }, [faculties, searchQuery])

  const totalDepts = faculties.reduce((sum, f) => sum + (f.departments?.length || 0), 0)
  const totalPrograms = faculties.reduce((sum, f) => sum + (f.programs?.length || 0), 0)

  // Bento grid layout helper — assign spans based on index for visual variety
  const getBentoSpan = (index: number) => {
    const patterns = [
      'md:col-span-2 md:row-span-2', // large feature
      'md:col-span-1 md:row-span-1', // regular
      'md:col-span-1 md:row-span-1', // regular
      'md:col-span-1 md:row-span-2', // tall
      'md:col-span-2 md:row-span-1', // wide
      'md:col-span-1 md:row-span-1', // regular
    ]
    return patterns[index % patterns.length]
  }

  return (
    <div>
      {/* Hero */}
      <PageHero
        title="faculties"
        subtitle="exploreOurFaculties"
        description="facultiesDescription"
        gradient="teal"
        badge="faculties"
        icon={Building2}
      />

      {/* Stats Overview */}
      <section className="py-12 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-3 gap-6 text-center" staggerDelay={0.1}>
            {[
              { icon: Building2, value: faculties.length, suffix: '', label: t('ourFaculties'), color: 'text-emerald-600 dark:text-emerald-400' },
              { icon: BookOpen, value: totalDepts, suffix: '', label: t('departments'), color: 'text-amber-600 dark:text-amber-400' },
              { icon: GraduationCap, value: totalPrograms, suffix: '', label: t('programsCount'), color: 'text-teal-600 dark:text-teal-400' },
            ].map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="flex flex-col items-center gap-2">
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="py-6 bg-gray-50 dark:bg-gray-900/50 sticky top-16 z-30 backdrop-blur-lg bg-opacity-90 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* Search */}
            <div className="relative flex-1 w-full">
              <Search className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 ${isRtl ? 'right-3' : 'left-3'}`} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('search')}
                className={`w-full ${isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none`}
              />
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2.5 transition-colors ${viewMode === 'grid' ? 'bg-emerald-700 text-white' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2.5 transition-colors ${viewMode === 'list' ? 'bg-emerald-700 text-white' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Faculties Grid */}
      <section className="py-12 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className={viewMode === 'grid' ? 'grid sm:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-200 dark:bg-gray-800 rounded-2xl h-72" />
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16">
              <Building2 className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400 text-lg">{t('noResultsFound')}</p>
            </div>
          ) : viewMode === 'grid' ? (
            /* Bento Grid */
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
              <AnimatePresence mode="popLayout">
                {filtered.map((faculty, index) => {
                  const isLarge = index % 6 === 0
                  const isTall = index % 6 === 3
                  const isWide = index % 6 === 4

                  return (
                    <motion.div
                      key={faculty.id}
                      layout
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className={`${isLarge ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2' : ''} ${isTall ? 'lg:row-span-2' : ''} ${isWide ? 'sm:col-span-2' : ''}`}
                    >
                      <motion.div
                        whileHover={{ y: -6 }}
                        className="group h-full rounded-2xl overflow-hidden bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-emerald-200 dark:hover:border-emerald-600/50 hover:shadow-xl transition-all duration-500 relative"
                      >
                        {/* Image */}
                        <div className={`relative overflow-hidden ${isLarge ? 'h-48 lg:h-64' : isTall ? 'h-40 lg:h-56' : 'h-40'}`}>
                          <img
                            src={faculty.coverImage || '/images/hero-1.png'}
                            alt={faculty.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                          {/* Glassmorphism badge */}
                          <div className="absolute top-3 start-3">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/15 backdrop-blur-md text-white text-xs font-semibold rounded-full border border-white/20">
                              <Building2 className="w-3.5 h-3.5" />
                              {faculty.departments?.length || 0} {t('departments')}
                            </span>
                          </div>

                          {/* Program count badge */}
                          {(faculty.programs?.length || 0) > 0 && (
                            <div className="absolute top-3 end-3">
                              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/20 backdrop-blur-md text-amber-200 text-xs font-semibold rounded-full border border-amber-400/20">
                                <GraduationCap className="w-3.5 h-3.5" />
                                {faculty.programs?.length} {t('programsCount')}
                              </span>
                            </div>
                          )}

                          {/* Faculty name over image */}
                          <div className="absolute bottom-3 start-3 end-3">
                            <h3 className="text-lg font-bold text-white drop-shadow-lg line-clamp-2">
                              {faculty.name}
                            </h3>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-5">
                          <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-4">
                            {faculty.description}
                          </p>

                          {/* Dean Info */}
                          {faculty.deanName && (
                            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50 mb-4">
                              <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center shrink-0">
                                {faculty.deanPhoto ? (
                                  <img src={faculty.deanPhoto} alt={faculty.deanName} className="w-full h-full rounded-full object-cover" />
                                ) : (
                                  <Users className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs text-gray-500 dark:text-gray-400">{t('dean')}</p>
                                <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{faculty.deanName}</p>
                              </div>
                            </div>
                          )}

                          {/* Contact & Link */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              {faculty.contactEmail && (
                                <motion.a
                                  href={`mailto:${faculty.contactEmail}`}
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                                >
                                  <Mail className="w-4 h-4" />
                                </motion.a>
                              )}
                              {faculty.website && (
                                <motion.a
                                  href={faculty.website}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                                >
                                  <Globe className="w-4 h-4" />
                                </motion.a>
                              )}
                            </div>
                            <motion.span
                              whileHover={{ x: isRtl ? -4 : 4 }}
                              className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-semibold text-sm cursor-pointer group-hover:gap-2.5 transition-all"
                            >
                              {t('learnMore')}
                              <ArrowRight className="w-4 h-4" />
                            </motion.span>
                          </div>

                          {/* Departments Preview (only for large cards) */}
                          {(isLarge || isTall) && faculty.departments && faculty.departments.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{t('exploreDepartments')}</p>
                              <div className="flex flex-wrap gap-2">
                                {faculty.departments.slice(0, 4).map((dept) => (
                                  <span
                                    key={dept.id}
                                    className="px-2.5 py-1 text-xs rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-100 dark:border-emerald-800/50"
                                  >
                                    {dept.name}
                                  </span>
                                ))}
                                {faculty.departments.length > 4 && (
                                  <span className="px-2.5 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400">
                                    +{faculty.departments.length - 4}
                                  </span>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>
          ) : (
            /* List View */
            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {filtered.map((faculty, index) => (
                  <motion.div
                    key={faculty.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{ x: isRtl ? -4 : 4 }}
                    className="group flex flex-col sm:flex-row items-stretch bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl overflow-hidden hover:border-emerald-200 dark:hover:border-emerald-600/50 hover:shadow-lg transition-all duration-300"
                  >
                    {/* Image */}
                    <div className="relative w-full sm:w-48 h-40 sm:h-auto shrink-0 overflow-hidden">
                      <img
                        src={faculty.coverImage || '/images/hero-1.png'}
                        alt={faculty.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent sm:bg-gradient-to-r" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-5 flex flex-col justify-center">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-emerald-800 dark:group-hover:text-emerald-400 transition-colors">
                            {faculty.name}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-3">
                            {faculty.description}
                          </p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full text-xs font-medium">
                          <Building2 className="w-3.5 h-3.5" /> {faculty.departments?.length || 0} {t('departments')}
                        </span>
                        {faculty.deanName && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-full text-xs font-medium">
                            <Users className="w-3.5 h-3.5" /> {t('dean')}: {faculty.deanName}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-teal-800 to-emerald-900 dark:from-teal-950 dark:to-emerald-950 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-80 h-80 bg-teal-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal variant="fadeUp">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">{t('readyToApply')}</h2>
            <p className="text-teal-100 mb-8 leading-relaxed">{t('readyToApplyDesc')}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/admissions"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-semibold text-sm transition-colors shadow-lg shadow-amber-500/25"
              >
                {t('applyNow')}
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="/programs"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold text-sm transition-colors border border-white/20 backdrop-blur-sm"
              >
                {t('explorePrograms')}
              </motion.a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
