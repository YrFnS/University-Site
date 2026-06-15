'use client'

import { useEffect, useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Briefcase, MapPin, Clock, Building2, ExternalLink,
  Search, X, Filter, DollarSign, TrendingUp, Heart, Users,
  ChevronRight, CheckCircle2
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { useTranslation } from '@/hooks/useTranslation'
import { useSettings } from '@/hooks/useSettings'
import { PageHero } from '@/components/public/PageHero'
import { ScrollReveal, StaggerContainer, StaggerItem, AnimatedCounter } from '@/components/public/ScrollReveal'
import { Career } from '@/lib/types'

/* ── Deadline Countdown ── */
function DeadlineCountdown({ deadline }: { deadline: string }) {
  const { t } = useTranslation()
  const [timeLeft, setTimeLeft] = useState<{ days: number; expired: boolean }>({ days: 0, expired: false })

  useEffect(() => {
    const calculate = () => {
      const diff = new Date(deadline).getTime() - Date.now()
      if (diff <= 0) {
        setTimeLeft({ days: 0, expired: true })
      } else {
        setTimeLeft({ days: Math.ceil(diff / (1000 * 60 * 60 * 24)), expired: false })
      }
    }
    calculate()
    const interval = setInterval(calculate, 60000)
    return () => clearInterval(interval)
  }, [deadline])

  if (timeLeft.expired) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400">
        <Clock className="w-3 h-3" />
        {t('expired')}
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400">
      <Clock className="w-3 h-3" />
      {timeLeft.days} {t('daysRemaining')}
    </span>
  )
}

/* ── Type color mapping ── */
const typeColors: Record<string, { bg: string; text: string; border: string }> = {
  'full-time': { bg: 'bg-emerald-50 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-400', border: 'border-emerald-200 dark:border-emerald-800' },
  'part-time': { bg: 'bg-amber-50 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-400', border: 'border-amber-200 dark:border-amber-800' },
  'contract': { bg: 'bg-sky-50 dark:bg-sky-900/30', text: 'text-sky-700 dark:text-sky-400', border: 'border-sky-200 dark:border-sky-800' },
  'internship': { bg: 'bg-purple-50 dark:bg-purple-900/30', text: 'text-purple-700 dark:text-purple-400', border: 'border-purple-200 dark:border-purple-800' },
}

/* ── Main Page ── */
export default function CareersPage() {
  const { t } = useTranslation()
  const language = useAppStore((s) => s.language)
  const { universityNameEN } = useSettings()
  const [careers, setCareers] = useState<Career[]>([])
  const [loading, setLoading] = useState(true)
  const [typeFilter, setTypeFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    document.title = `${t('careers')} - ${universityNameEN}`
  }, [t, language, universityNameEN])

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

  const types = useMemo(() => ['all', ...Array.from(new Set(careers.map((c) => c.type).filter(Boolean)))], [careers])
  const departments = useMemo(() => Array.from(new Set(careers.map((c) => c.department).filter(Boolean) as string[])), [careers])

  const filteredCareers = useMemo(() => {
    return careers.filter((c) => {
      if (typeFilter !== 'all' && c.type !== typeFilter) return false
      if (searchQuery) {
        const q = searchQuery.toLowerCase()
        const match = c.title?.toLowerCase().includes(q) ||
          c.description?.toLowerCase().includes(q) ||
          c.department?.toLowerCase().includes(q) ||
          c.location?.toLowerCase().includes(q)
        if (!match) return false
      }
      return true
    })
  }, [careers, typeFilter, searchQuery])

  const clearFilters = () => {
    setTypeFilter('all')
    setSearchQuery('')
  }

  const benefits = [
    { icon: DollarSign, title: t('competitiveSalary'), desc: t('competitiveSalaryDesc'), color: 'from-emerald-500 to-teal-600' },
    { icon: TrendingUp, title: t('professionalGrowth'), desc: t('professionalGrowthDesc'), color: 'from-amber-500 to-orange-600' },
    { icon: Heart, title: t('workLifeBalance'), desc: t('workLifeBalanceDesc'), color: 'from-rose-500 to-pink-600' },
    { icon: Users, title: t('collaborativeEnv'), desc: t('collaborativeEnvDesc'), color: 'from-sky-500 to-blue-600' },
  ]

  const processSteps = [
    { step: '01', title: t('step1Title'), desc: t('step1Desc') },
    { step: '02', title: t('step2Title'), desc: t('step2Desc') },
    { step: '03', title: t('step3Title'), desc: t('step3Desc') },
    { step: '04', title: t('step4Title'), desc: t('step4Desc') },
  ]

  const translateType = (type: string) => {
    if (type === 'full-time') return t('fullTime')
    if (type === 'part-time') return t('partTime')
    if (type === 'contract') return t('contract')
    if (type === 'internship') return t('internship')
    return type
  }

  return (
    <div>
      {/* Hero */}
      <PageHero
        title="joinOurTeam"
        subtitle="careersTitle"
        description="careersDescription"
        gradient="amber"
        badge="careers"
        icon={Briefcase}
      />

      {/* Why Work With Us */}
      <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fadeUp" className="text-center mb-12">
            <span className="text-amber-600 dark:text-amber-400 font-semibold text-sm uppercase tracking-wider">{t('whyWorkWithUs')}</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              {t('whyWorkWithUs')}
            </h2>
          </ScrollReveal>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.08}>
            {benefits.map((benefit, i) => (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-6 group hover:shadow-xl transition-all duration-300 h-full"
                >
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                  <div className="relative">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${benefit.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <benefit.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-2 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                      {benefit.desc}
                    </p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-16 md:py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fadeUp" className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
              {t('joinOurTeam')}
            </h2>
          </ScrollReveal>

          {/* Search & Filters */}
          <ScrollReveal variant="fadeUp" delay={0.1} className="mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4 shadow-sm">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute top-1/2 -translate-y-1/2 left-4 rtl:right-4 rtl:left-auto w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`${t('search')}...`}
                    className="w-full pl-11 rtl:pr-11 rtl:pl-4 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all duration-300"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="absolute top-1/2 -translate-y-1/2 right-3 rtl:left-3 rtl:right-auto text-gray-400 hover:text-gray-600">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="sm:hidden flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  <Filter className="w-4 h-4" />
                  {t('filter')}
                </button>

                <div className={`${showFilters ? 'flex' : 'hidden'} sm:flex gap-3`}>
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="text-sm border border-gray-200 dark:border-gray-600 rounded-xl px-3 py-2.5 bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all capitalize"
                  >
                    {types.map((typeItem) => (
                      <option key={typeItem} value={typeItem}>
                        {typeItem === 'all' ? t('allTypes') : translateType(typeItem)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {(typeFilter !== 'all' || searchQuery) && (
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {filteredCareers.length} {t('positions')}{filteredCareers.length !== 1 ? 's' : ''}
                  </span>
                  <button onClick={clearFilters} className="text-sm text-amber-700 dark:text-amber-400 font-medium hover:underline">
                    {t('clearFilters')}
                  </button>
                </div>
              )}
            </div>
          </ScrollReveal>

          {/* Loading Skeleton */}
          {loading && (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 animate-pulse">
                  <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded mb-3 w-1/3" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2 w-2/3" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
                </div>
              ))}
            </div>
          )}

          {/* Career Listings */}
          {!loading && filteredCareers.length > 0 && (
            <StaggerContainer className="space-y-4" staggerDelay={0.06}>
              {filteredCareers.map((career) => {
                const colors = typeColors[career.type] || { bg: 'bg-gray-50 dark:bg-gray-700', text: 'text-gray-700 dark:text-gray-300', border: 'border-gray-200 dark:border-gray-600' }
                return (
                  <StaggerItem key={career.id}>
                    <motion.div
                      whileHover={{ x: 4 }}
                      className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 hover:shadow-lg transition-all duration-300 group"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                        {/* Icon */}
                        <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center shrink-0 group-hover:bg-amber-100 dark:group-hover:bg-amber-900/50 transition-colors">
                          <Briefcase className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <h3 className="font-bold text-gray-900 dark:text-white text-lg group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                              {career.title}
                            </h3>
                            <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full capitalize ${colors.bg} ${colors.text}`}>
                              {translateType(career.type)}
                            </span>
                            {career.deadline && <DeadlineCountdown deadline={career.deadline} />}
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
                          {career.applicationUrl ? (
                            <a
                              href={career.applicationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 text-white hover:from-amber-500 hover:to-amber-400 transition-all shadow-lg shadow-amber-500/20 hover:shadow-xl hover:-translate-y-0.5"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              {t('applyNowBtn')}
                            </a>
                          ) : (
                            <a
                              href="/contact"
                              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 text-white hover:from-amber-500 hover:to-amber-400 transition-all shadow-lg shadow-amber-500/20"
                            >
                              {t('applyNowBtn')}
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </StaggerItem>
                )
              })}
            </StaggerContainer>
          )}

          {/* Empty States */}
          {!loading && careers.length === 0 && (
            <div className="text-center py-16">
              <Briefcase className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400 text-lg">{t('noOpenPositions')}</p>
            </div>
          )}

          {!loading && careers.length > 0 && filteredCareers.length === 0 && (
            <div className="text-center py-16">
              <Search className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400 text-lg mb-3">{t('noFilterResults')}</p>
              <button onClick={clearFilters} className="text-amber-700 dark:text-amber-400 font-medium hover:underline">
                {t('clearFilters')}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Application Process */}
      <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fadeUp" className="text-center mb-14">
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm uppercase tracking-wider">{t('applicationProcess')}</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              {t('applicationProcess')}
            </h2>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative"
              >
                {/* Connector line */}
                {i < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-0.5 bg-gradient-to-r from-emerald-300 to-amber-300 dark:from-emerald-700 dark:to-amber-700" />
                )}
                <div className="relative bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 text-center hover:shadow-lg transition-all duration-300 group">
                  {/* Step number */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-100 to-amber-100 dark:from-emerald-900/50 dark:to-amber-900/50 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
                    <span className="text-2xl font-bold bg-gradient-to-r from-emerald-700 to-amber-600 bg-clip-text text-transparent">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-2">{step.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-br from-amber-900 via-amber-800 to-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: careers.length, label: t('positions'), icon: Briefcase },
              { value: departments.length, label: t('allDepartments'), icon: Building2 },
              { value: 95, label: t('professionalGrowth'), icon: TrendingUp },
              { value: 500, label: t('facultyMembers'), icon: Users },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 text-amber-400 mx-auto mb-3" />
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                  <AnimatedCounter value={stat.value} suffix="+" />
                </div>
                <p className="text-amber-200/70 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
