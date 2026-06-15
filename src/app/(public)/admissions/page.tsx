'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileText, Search, CheckCircle, GraduationCap, Calendar, Download,
  ArrowRight, Clock, BookOpen, Shield, Languages, PenTool,
  Users, Sparkles, Send, CheckCheck, ChevronRight, UserPlus
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { useTranslation } from '@/hooks/useTranslation'
import { useSettings } from '@/hooks/useSettings'
import { PageHero } from '@/components/public/PageHero'
import { ScrollReveal, StaggerContainer, StaggerItem, AnimatedCounter } from '@/components/public/ScrollReveal'

export default function AdmissionsPage() {
  const { t, language, isRtl } = useTranslation()
  const lang = useAppStore((s) => s.language)
  const { universityNameEN } = useSettings()

  useEffect(() => {
    document.title = `${t('admissions')} - ${universityNameEN}`
  }, [t, lang, universityNameEN])

  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    program: '',
    faculty: '',
    message: '',
  })

  const steps = [
    { icon: FileText, title: t('apply'), description: t('applyDesc'), gradient: 'from-emerald-500 to-emerald-700' },
    { icon: Search, title: t('review'), description: t('reviewDesc'), gradient: 'from-amber-500 to-amber-700' },
    { icon: CheckCircle, title: t('accept'), description: t('acceptDesc'), gradient: 'from-teal-500 to-teal-700' },
    { icon: GraduationCap, title: t('enroll'), description: t('enrollDesc'), gradient: 'from-emerald-600 to-teal-600' },
  ]

  const requirements = [
    { icon: BookOpen, title: t('highSchoolDiploma'), description: t('highSchoolDiplomaDesc'), color: 'emerald' },
    { icon: Languages, title: t('languageProficiency'), description: t('languageProficiencyDesc'), color: 'amber' },
    { icon: Shield, title: t('entranceExam'), description: t('entranceExamDesc'), color: 'teal' },
    { icon: PenTool, title: t('personalStatement'), description: t('personalStatementDesc'), color: 'purple' },
    { icon: Users, title: t('recommendationLetters'), description: t('recommendationLettersDesc'), color: 'rose' },
  ]

  const keyDates = [
    { label: t('applicationOpens'), date: 'September 1, 2025', icon: Calendar, status: 'active' },
    { label: t('earlyDecisionDeadline'), date: 'November 15, 2025', icon: Clock, status: 'upcoming' },
    { label: t('regularDecisionDeadline'), date: 'January 15, 2026', icon: Clock, status: 'upcoming' },
    { label: t('acceptanceNotifications'), date: 'March 1, 2026', icon: CheckCircle, status: 'upcoming' },
    { label: t('enrollmentConfirmation'), date: 'May 1, 2026', icon: GraduationCap, status: 'upcoming' },
    { label: t('orientationWeek'), date: 'August 15, 2026', icon: Users, status: 'upcoming' },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormSubmitted(true)
    setTimeout(() => setFormSubmitted(false), 5000)
  }

  const colorMap: Record<string, { bg: string; icon: string; border: string; accent: string }> = {
    emerald: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/40',
      icon: 'text-emerald-600 dark:text-emerald-400',
      border: 'border-emerald-200 dark:border-emerald-800/50',
      accent: 'bg-emerald-600',
    },
    amber: {
      bg: 'bg-amber-50 dark:bg-amber-950/40',
      icon: 'text-amber-600 dark:text-amber-400',
      border: 'border-amber-200 dark:border-amber-800/50',
      accent: 'bg-amber-600',
    },
    teal: {
      bg: 'bg-teal-50 dark:bg-teal-950/40',
      icon: 'text-teal-600 dark:text-teal-400',
      border: 'border-teal-200 dark:border-teal-800/50',
      accent: 'bg-teal-600',
    },
    purple: {
      bg: 'bg-purple-50 dark:bg-purple-950/40',
      icon: 'text-purple-600 dark:text-purple-400',
      border: 'border-purple-200 dark:border-purple-800/50',
      accent: 'bg-purple-600',
    },
    rose: {
      bg: 'bg-rose-50 dark:bg-rose-950/40',
      icon: 'text-rose-600 dark:text-rose-400',
      border: 'border-rose-200 dark:border-rose-800/50',
      accent: 'bg-rose-600',
    },
  }

  return (
    <div>
      {/* Hero */}
      <PageHero
        title="admissions"
        subtitle="beginYourJourney"
        description="admissionsDescription"
        gradient="mixed"
        badge="admissions"
        icon={GraduationCap}
      />

      {/* Admission Process Steps */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fadeUp">
            <div className="text-center mb-16">
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm uppercase tracking-wider">
                {t('admissionProcess')}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2 mb-2">
                {t('admissionSteps')}
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 via-amber-500 to-emerald-500 mx-auto rounded-full" />
            </div>
          </ScrollReveal>

          {/* Animated Timeline */}
          <div className="relative">
            {/* Connecting Line */}
            <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-200 via-amber-200 to-emerald-200 dark:from-emerald-800/50 dark:via-amber-800/50 dark:to-emerald-800/50 z-0" />

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10" staggerDelay={0.15}>
              {steps.map((step, index) => (
                <StaggerItem key={step.title}>
                  <motion.div
                    whileHover={{ y: -8, scale: 1.03 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="relative"
                  >
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300 text-center group overflow-hidden">
                      {/* Step number badge */}
                      <div className="hidden lg:flex absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-gradient-to-r from-emerald-600 to-amber-600 text-white text-xs font-bold items-center justify-center shadow-lg z-20">
                        {index + 1}
                      </div>

                      {/* Background gradient on hover */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl`} />

                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className={`w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-gradient-to-br ${step.gradient} shadow-lg`}
                      >
                        <step.icon className="w-7 h-7 text-white" />
                      </motion.div>

                      {/* Mobile step number */}
                      <div className="lg:hidden mb-2">
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                          {index + 1}
                        </span>
                      </div>

                      <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-2">{step.title}</h3>
                      <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{step.description}</p>

                      {/* Arrow connector (desktop) */}
                      {index < steps.length - 1 && (
                        <div className="hidden lg:block absolute -right-3 top-14 z-20">
                          <ChevronRight className="w-5 h-5 text-emerald-400 dark:text-emerald-500" />
                        </div>
                      )}
                    </div>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fadeUp">
            <div className="text-center mb-16">
              <span className="text-amber-600 dark:text-amber-400 font-semibold text-sm uppercase tracking-wider">
                {t('admissionRequirements')}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2 mb-2">
                {t('admissionRequirements')}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
                {t('requirementsDescription')}
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
            {requirements.map((req) => {
              const colors = colorMap[req.color] || colorMap.emerald
              return (
                <StaggerItem key={req.title}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    className={`p-6 rounded-2xl ${colors.bg} border ${colors.border} hover:shadow-lg transition-all duration-300 group relative overflow-hidden h-full`}
                  >
                    {/* Decorative gradient */}
                    <div className="absolute top-0 end-0 w-20 h-20 bg-gradient-to-br from-current opacity-5 rounded-full -translate-y-1/2 translate-x-1/2" />

                    <div className={`w-12 h-12 rounded-xl ${colors.accent} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                      <req.icon className="w-6 h-6 text-white" />
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{req.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{req.description}</p>
                  </motion.div>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left: Info */}
            <ScrollReveal variant="fadeRight">
              <div>
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm uppercase tracking-wider">
                  {t('applicationForm')}
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2 mb-4">
                  {t('applicationForm')}
                </h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                  {t('applicationFormDesc')}
                </p>

                {/* Quick action cards */}
                <div className="space-y-4">
                  {[
                    { icon: UserPlus, label: t('startApplication'), gradient: 'from-emerald-500 to-emerald-700' },
                    { icon: ArrowRight, label: t('continueApplication'), gradient: 'from-amber-500 to-amber-700' },
                    { icon: Search, label: t('trackApplication'), gradient: 'from-teal-500 to-teal-700' },
                  ].map((action) => (
                    <motion.button
                      key={action.label}
                      whileHover={{ x: isRtl ? -4 : 4 }}
                      className="w-full flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-emerald-200 dark:hover:border-emerald-600/50 hover:shadow-md transition-all duration-300 text-start group"
                    >
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${action.gradient} flex items-center justify-center shrink-0`}>
                        <action.icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                        {action.label}
                      </span>
                      <ChevronRight className={`w-4 h-4 text-gray-400 ms-auto group-hover:text-emerald-500 transition-colors`} />
                    </motion.button>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Right: Form */}
            <ScrollReveal variant="fadeLeft">
              <div className="relative">
                {/* Gradient border card */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 via-amber-500 to-emerald-500 rounded-2xl blur-sm opacity-20" />

                <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 border border-gray-100 dark:border-gray-700 shadow-lg">
                  <AnimatePresence mode="wait">
                    {formSubmitted ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="text-center py-8"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.1 }}
                          className="w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center"
                        >
                          <CheckCheck className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
                        </motion.div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                          {t('applicationSubmitted')}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                          {t('applicationSubmittedDesc')}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSubmit}
                        className="space-y-4"
                      >
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                              {t('firstName')} *
                            </label>
                            <input
                              type="text"
                              required
                              value={formData.firstName}
                              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
                              placeholder={t('firstName')}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                              {t('lastName')} *
                            </label>
                            <input
                              type="text"
                              required
                              value={formData.lastName}
                              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
                              placeholder={t('lastName')}
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                            {t('yourEmail')} *
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
                            placeholder={t('yourEmail')}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                            {t('selectFaculty')}
                          </label>
                          <select
                            value={formData.faculty}
                            onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
                          >
                            <option value="">{t('selectFaculty')}</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                            {t('selectProgram')}
                          </label>
                          <select
                            value={formData.program}
                            onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
                          >
                            <option value="">{t('selectProgram')}</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                            {t('message')}
                          </label>
                          <textarea
                            rows={3}
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none resize-none"
                            placeholder={t('message')}
                          />
                        </div>

                        <motion.button
                          type="submit"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-800 hover:to-emerald-900 text-white rounded-xl font-semibold text-sm transition-all shadow-lg shadow-emerald-700/25"
                        >
                          <Send className="w-4 h-4" />
                          {t('submitApplication')}
                        </motion.button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Important Dates */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fadeUp">
            <div className="text-center mb-16">
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm uppercase tracking-wider">
                {t('importantDates')}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2 mb-2">
                {t('keyDatesDeadlines')}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
                {t('datesDescription')}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Timeline */}
            <ScrollReveal variant="fadeRight">
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{t('keyDatesDeadlines')}</h3>
                </div>

                <div className="space-y-1">
                  {keyDates.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="relative flex items-center gap-4 p-3 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors group"
                    >
                      {/* Timeline dot */}
                      <div className="relative shrink-0">
                        <div className={`w-3 h-3 rounded-full ${i === 0 ? 'bg-emerald-500' : 'bg-gray-300 dark:bg-gray-600'}`} />
                        {i === 0 && (
                          <motion.div
                            className="absolute inset-0 rounded-full bg-emerald-400"
                            animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          />
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{item.label}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{item.date}</p>
                      </div>

                      {/* Status badge */}
                      <span className={`px-2.5 py-1 text-xs font-medium rounded-full shrink-0 ${
                        i === 0
                          ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
                          : 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300'
                      }`}>
                        {i === 0 ? t('active') || 'Active' : t('upcoming')}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* CTA Cards */}
            <ScrollReveal variant="fadeLeft">
              <div className="space-y-6">
                {/* Apply Now Card */}
                <div className="bg-gradient-to-br from-emerald-800 via-emerald-900 to-emerald-950 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-700/30 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-500/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />

                  <div className="relative">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      className="w-12 h-12 mb-4 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20"
                    >
                      <Sparkles className="w-6 h-6 text-amber-400" />
                    </motion.div>

                    <h3 className="text-2xl font-bold mb-3">{t('readyToApply')}</h3>
                    <p className="text-emerald-100 text-sm mb-6 leading-relaxed">
                      {t('readyToApplyDesc')}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <motion.a
                        href="#"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-semibold text-sm transition-colors shadow-lg shadow-amber-500/25"
                      >
                        {t('applyNow')}
                        <ArrowRight className="w-4 h-4" />
                      </motion.a>
                      <motion.a
                        href="/programs"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold text-sm transition-colors border border-white/20 backdrop-blur-sm"
                      >
                        {t('explorePrograms')}
                      </motion.a>
                    </div>
                  </div>
                </div>

                {/* Download Prospectus */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-900/50 flex items-center justify-center shrink-0">
                      <Download className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-2">{t('downloadProspectus')}</h3>
                      <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 leading-relaxed">
                        {t('downloadProspectusDesc')}
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-semibold text-sm transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        {t('downloadPdf')}
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-gradient-to-r from-emerald-800 to-amber-900 dark:from-emerald-950 dark:to-amber-950 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/3 w-64 h-64 bg-emerald-600/15 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/3 w-48 h-48 bg-amber-500/15 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal variant="scale">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">{t('joinOurCommunity')}</h2>
            <p className="text-emerald-100 mb-8 leading-relaxed">{t('joinOurCommunityDesc')}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-semibold text-sm transition-colors shadow-lg shadow-amber-500/25"
              >
                {t('applyNow')}
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold text-sm transition-colors border border-white/20 backdrop-blur-sm"
              >
                {t('contactUs')}
              </motion.a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
