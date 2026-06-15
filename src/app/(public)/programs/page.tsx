'use client'

import { useEffect, useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Award, Clock, DollarSign, ArrowRight, Search, BookOpen,
  GraduationCap, Flame, Trophy, ScrollText, Filter
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { useTranslation } from '@/hooks/useTranslation'
import { useSettings } from '@/hooks/useSettings'
import { Program } from '@/lib/types'
import { PageHero } from '@/components/public/PageHero'
import { ScrollReveal, StaggerContainer, StaggerItem, AnimatedCounter } from '@/components/public/ScrollReveal'

const degreeConfig: Record<string, { icon: React.ElementType; gradient: string; bg: string; border: string; text: string }> = {
  Bachelor: {
    icon: GraduationCap,
    gradient: 'from-emerald-500 to-emerald-700',
    bg: 'bg-emerald-50 dark:bg-emerald-900/30',
    border: 'border-emerald-200 dark:border-emerald-700/50',
    text: 'text-emerald-700 dark:text-emerald-300',
  },
  Master: {
    icon: Award,
    gradient: 'from-amber-500 to-amber-700',
    bg: 'bg-amber-50 dark:bg-amber-900/30',
    border: 'border-amber-200 dark:border-amber-700/50',
    text: 'text-amber-700 dark:text-amber-300',
  },
  PhD: {
    icon: Trophy,
    gradient: 'from-purple-500 to-purple-700',
    bg: 'bg-purple-50 dark:bg-purple-900/30',
    border: 'border-purple-200 dark:border-purple-700/50',
    text: 'text-purple-700 dark:text-purple-300',
  },
  Diploma: {
    icon: ScrollText,
    gradient: 'from-cyan-500 to-cyan-700',
    bg: 'bg-cyan-50 dark:bg-cyan-900/30',
    border: 'border-cyan-200 dark:border-cyan-700/50',
    text: 'text-cyan-700 dark:text-cyan-300',
  },
}

const defaultDegreeConfig = {
  icon: BookOpen,
  gradient: 'from-gray-500 to-gray-700',
  bg: 'bg-gray-50 dark:bg-gray-900/30',
  border: 'border-gray-200 dark:border-gray-700/50',
  text: 'text-gray-700 dark:text-gray-300',
}

export default function ProgramsPage() {
  const { t, language, isRtl } = useTranslation()
  const lang = useAppStore((s) => s.language)
  const { universityNameEN } = useSettings()

  useEffect(() => {
    document.title = `${t('programs')} - ${universityNameEN}`
  }, [t, lang, universityNameEN])

  const [programs, setPrograms] = useState<Program[]>([])
  const [loading, setLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetch('/api/public/programs')
      .then((res) => res.json())
      .then((data) => setPrograms(data.data || []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const degreeTypes = useMemo(() => {
    const types = Array.from(new Set(programs.map((p) => p.degreeType)))
    return ['All', ...types]
  }, [programs])

  const filtered = useMemo(() => {
    let result = activeFilter === 'All' ? programs : programs.filter((p) => p.degreeType === activeFilter)
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (p.faculty?.name && p.faculty.name.toLowerCase().includes(q))
      )
    }
    return result
  }, [programs, activeFilter, searchQuery])

  // Count by degree
  const degreeCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    programs.forEach((p) => {
      counts[p.degreeType] = (counts[p.degreeType] || 0) + 1
    })
    return counts
  }, [programs])

  return (
    <div>
      {/* Hero */}
      <PageHero
        title="programs"
        subtitle="ourAcademicPrograms"
        description="programsDescription"
        gradient="amber"
        badge="programs"
        icon={BookOpen}
      />

      {/* Stats Overview */}
      <section className="py-12 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-6" staggerDelay={0.1}>
            {[
              { value: programs.length, label: t('totalPrograms'), color: 'text-amber-600 dark:text-amber-400' },
              { value: degreeCounts['Bachelor'] || 0, label: t('bachelor'), color: 'text-emerald-600 dark:text-emerald-400' },
              { value: degreeCounts['Master'] || 0, label: t('master'), color: 'text-amber-600 dark:text-amber-400' },
              { value: (degreeCounts['PhD'] || 0) + (degreeCounts['Diploma'] || 0), label: t('phd') + ' & ' + t('diploma'), color: 'text-purple-600 dark:text-purple-400' },
            ].map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="text-center p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                  <div className={`text-2xl sm:text-3xl font-bold ${stat.color}`}>
                    <AnimatedCounter value={stat.value} />
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{stat.label}</div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="py-6 bg-gray-50 dark:bg-gray-900/50 sticky top-16 z-30 backdrop-blur-lg bg-opacity-90 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4">
            {/* Search */}
            <div className="relative">
              <Search className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 ${isRtl ? 'right-3' : 'left-3'}`} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('searchPrograms')}
                className={`w-full ${isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all outline-none`}
              />
            </div>

            {/* Degree Tabs */}
            <div className="flex flex-wrap gap-2">
              {degreeTypes.map((type) => {
                const config = degreeConfig[type] || defaultDegreeConfig
                const isActive = activeFilter === type
                const Icon = type === 'All' ? Filter : (degreeConfig[type]?.icon || BookOpen)

                return (
                  <motion.button
                    key={type}
                    onClick={() => setActiveFilter(type)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? type === 'All'
                          ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 shadow-lg'
                          : `bg-gradient-to-r ${config.gradient} text-white shadow-lg`
                        : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {type === 'All' ? t('all') : type}
                    {type !== 'All' && degreeCounts[type] && (
                      <span className={`text-xs px-1.5 py-0.5 rounded-full ${isActive ? 'bg-white/20' : 'bg-gray-100 dark:bg-gray-700'}`}>
                        {degreeCounts[type]}
                      </span>
                    )}
                  </motion.button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-12 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results count */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {t('showingCount')} <span className="font-semibold text-gray-900 dark:text-white">{filtered.length}</span> {t('ofTotal')} <span className="font-semibold text-gray-900 dark:text-white">{programs.length}</span> {t('programs').toLowerCase()}
            </p>
          </div>

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-200 dark:bg-gray-800 rounded-2xl h-56" />
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <BookOpen className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400 text-lg mb-2">{t('noProgramsFound')}</p>
              <button
                onClick={() => { setActiveFilter('All'); setSearchQuery('') }}
                className="text-emerald-600 dark:text-emerald-400 font-medium hover:underline"
              >
                {t('clearFilters')}
              </button>
            </div>
          ) : (
            <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filtered.map((program, index) => {
                  const config = degreeConfig[program.degreeType] || defaultDegreeConfig
                  const Icon = config.icon

                  return (
                    <motion.div
                      key={program.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.3) }}
                    >
                      <motion.div
                        whileHover={{ y: -6, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="h-full rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800/80 overflow-hidden hover:shadow-xl transition-all duration-300 group relative backdrop-blur-sm"
                      >
                        {/* Top gradient accent */}
                        <div className={`h-1.5 bg-gradient-to-r ${config.gradient}`} />

                        <div className="p-6">
                          {/* Degree badge & Faculty */}
                          <div className="flex items-start justify-between mb-4">
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${config.bg} ${config.text} border ${config.border}`}>
                              <Icon className="w-3.5 h-3.5" />
                              {program.degreeType}
                            </span>
                            {program.faculty && (
                              <span className="text-xs text-gray-400 dark:text-gray-500 max-w-[120px] truncate">
                                {program.faculty.name}
                              </span>
                            )}
                          </div>

                          {/* Program Name */}
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-emerald-800 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
                            {program.name}
                          </h3>

                          {/* Description */}
                          <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-4">
                            {program.description}
                          </p>

                          {/* Meta info */}
                          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 dark:text-gray-400 mb-4">
                            {program.duration && (
                              <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                <Clock className="w-3.5 h-3.5" />
                                {program.duration}
                              </span>
                            )}
                            {program.fees && (
                              <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                <DollarSign className="w-3.5 h-3.5" />
                                {program.fees}
                              </span>
                            )}
                          </div>

                          {/* Requirements preview */}
                          {program.requirements && (
                            <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                              <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                                {t('programRequirements')}
                              </p>
                              <p className="text-xs text-gray-600 dark:text-gray-300 line-clamp-2">
                                {program.requirements}
                              </p>
                            </div>
                          )}

                          {/* Hover arrow */}
                          <motion.div
                            className="mt-4 flex items-center justify-end"
                            whileHover={{ x: isRtl ? -4 : 4 }}
                          >
                            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              {t('learnMore')}
                              <ArrowRight className="w-4 h-4" />
                            </span>
                          </motion.div>
                        </div>

                        {/* Hover glow effect */}
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/5 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                      </motion.div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-amber-800 to-amber-950 dark:from-amber-950 dark:to-gray-950 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-64 h-64 bg-amber-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal variant="fadeUp">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">{t('readyToApply')}</h2>
            <p className="text-amber-100 mb-8 leading-relaxed">{t('readyToApplyDesc')}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/admissions"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-sm transition-colors shadow-lg shadow-emerald-600/25"
              >
                {t('applyNow')}
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="/faculties"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold text-sm transition-colors border border-white/20 backdrop-blur-sm"
              >
                {t('exploreOurFaculties')}
              </motion.a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
