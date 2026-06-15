'use client'

import { motion } from 'framer-motion'
import { FileText, Search, CheckCircle, GraduationCap, Calendar, Download, ArrowRight, Clock } from 'lucide-react'
import { useTranslation } from '@/hooks/useTranslation'

export function AdmissionsSection() {

  const { t } = useTranslation()

  const steps = [
    {
      icon: FileText,
      title: t('apply'),
      description: t('applyDesc'),
      color: 'emerald',
    },
    {
      icon: Search,
      title: t('review'),
      description: t('reviewDesc'),
      color: 'amber',
    },
    {
      icon: CheckCircle,
      title: t('accept'),
      description: t('acceptDesc'),
      color: 'emerald',
    },
    {
      icon: GraduationCap,
      title: t('enroll'),
      description: t('enrollDesc'),
      color: 'amber',
    },
  ]

  const keyDates = [
    { label: t('applicationOpens'), date: 'September 1, 2025', status: 'upcoming' as const },
    { label: t('earlyDecisionDeadline'), date: 'November 15, 2025', status: 'upcoming' as const },
    { label: t('regularDecisionDeadline'), date: 'January 15, 2026', status: 'upcoming' as const },
    { label: t('acceptanceNotifications'), date: 'March 1, 2026', status: 'upcoming' as const },
    { label: t('enrollmentConfirmation'), date: 'May 1, 2026', status: 'upcoming' as const },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  }

  const stepVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  }

  return (
    <section id="admissions" className="py-20 bg-gradient-to-b from-emerald-50 to-white dark:from-gray-900 dark:to-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-amber-600 dark:text-amber-400 font-semibold text-sm uppercase tracking-wider">{t('admissionsTitle')}</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2 mb-4">
            {t('beginYourJourney')}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('admissionsDescription')}
          </p>
          <div className="w-20 h-1 bg-emerald-700 mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Steps Process */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible" viewport={{ once: true }}
          className="relative mb-20"
        >
          {/* Connecting Line (desktop) */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-200 dark:from-emerald-700/50 via-amber-200 dark:via-amber-700/50 to-emerald-200 dark:to-emerald-700/50 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {steps.map((step, index) => {
              const isAmber = step.color === 'amber'
              return (
                <motion.div
                  key={step.title}
                  variants={stepVariants}
                  className="relative"
                >
                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300 text-center group">
                    {/* Step Number */}
                    <div className="hidden lg:flex absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-emerald-700 text-white text-xs font-bold items-center justify-center">
                      {index + 1}
                    </div>

                    <div className={`w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center ${
                      isAmber ? 'bg-amber-100 dark:bg-amber-900/50 group-hover:bg-amber-600' : 'bg-emerald-100 dark:bg-emerald-900/50 group-hover:bg-emerald-700'
                    } transition-colors duration-300`}>
                      <step.icon className={`w-7 h-7 ${
                        isAmber ? 'text-amber-600 dark:text-amber-400 group-hover:text-white' : 'text-emerald-700 dark:text-emerald-400 group-hover:text-white'
                      } transition-colors duration-300`} />
                    </div>

                    <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-2">{step.title}</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{step.description}</p>

                    {/* Arrow (desktop) */}
                    {index < steps.length - 1 && (
                      <div className="hidden lg:block absolute -right-3 top-12 z-20">
                        <ArrowRight className="w-5 h-5 text-emerald-400 dark:text-emerald-500" />
                      </div>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Key Dates & CTA */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Key Dates */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{t('keyDatesDeadlines')}</h3>
            </div>

            <div className="space-y-4">
              {keyDates.map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{item.label}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{item.date}</p>
                  </div>
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 shrink-0">
                    {t('upcoming')}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="space-y-6"
          >
            {/* Apply Now Card */}
            <div className="bg-emerald-800 dark:bg-emerald-900 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-700 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-emerald-700 rounded-full translate-y-1/2 -translate-x-1/2 opacity-30" />
              <div className="relative">
                <h3 className="text-2xl font-bold mb-3">{t('readyToApply')}</h3>
                <p className="text-emerald-100 text-sm mb-6 leading-relaxed">
                  {t('readyToApplyDesc')}
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-semibold text-sm transition-colors shadow-lg"
                  >
                    {t('applyNow')}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#programs"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold text-sm transition-colors border border-white/20"
                  >
                    {t('explorePrograms')}
                  </a>
                </div>
              </div>
            </div>

            {/* Download Brochure Card */}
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
                  <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-semibold text-sm transition-colors">
                    <Download className="w-4 h-4" />
                    {t('downloadPdf')}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
