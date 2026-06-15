'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Target, Eye, Heart, GraduationCap, Users, Globe, BookOpen, Award } from 'lucide-react'
import { useTranslation, TranslationKey } from '@/hooks/useTranslation'
import { useSettings, parseLocalizedSetting } from '@/hooks/useSettings'

interface AboutData {
  description: string
  mission: string
  vision: string
}

function useWhyChooseUs() {
  const { t } = useTranslation()
  return [
    {
      icon: GraduationCap,
      title: t('worldClassEducation'),
      description: t('worldClassEducationDesc'),
    },
    {
      icon: Users,
      title: t('expertFaculty'),
      description: t('expertFacultyDesc'),
    },
    {
      icon: Globe,
      title: t('globalNetwork'),
      description: t('globalNetworkDesc'),
    },
    {
      icon: BookOpen,
      title: t('researchExcellence'),
      description: t('researchExcellenceDesc'),
    },
    {
      icon: Award,
      title: t('accreditedPrograms'),
      description: t('accreditedProgramsDesc'),
    },
    {
      icon: Heart,
      title: t('studentSupport'),
      description: t('studentSupportDesc'),
    },
  ]
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export function AboutSection() {
  const { t } = useTranslation()
  const { universityName, settings } = useSettings()
  const whyChooseUs = useWhyChooseUs()

  const data: AboutData = useMemo(() => {
    if (!settings.university_description && !settings.university_mission && !settings.university_vision) {
      return {
        description: `${universityName} is a premier institution of higher learning committed to academic excellence, innovation, and community service. Founded with a vision to transform education, we nurture future leaders through rigorous programs and cutting-edge research.`,
        mission: 'To advance knowledge and transform lives through exceptional education, groundbreaking research, and meaningful community engagement, preparing students to become responsible global citizens.',
        vision: 'To be a globally recognized university renowned for academic excellence, innovative research, and positive societal impact, shaping the future of education.',
      }
    }
    return {
      description: parseLocalizedSetting(settings.university_description, 'en', `${universityName} is a premier institution of higher learning committed to academic excellence, innovation, and community service.`),
      mission: parseLocalizedSetting(settings.university_mission, 'en', 'To advance knowledge and transform lives through exceptional education, groundbreaking research, and meaningful community engagement.'),
      vision: parseLocalizedSetting(settings.university_vision, 'en', 'To be a globally recognized university renowned for academic excellence, innovative research, and positive societal impact.'),
    }
  }, [settings, universityName])

  const loading = !universityName

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-amber-600 dark:text-amber-400 font-semibold text-sm uppercase tracking-wider">{t('aboutUs')}</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2 mb-4">
            {t('discoverOurStory')}
          </h2>
          <div className="w-20 h-1 bg-emerald-700 mx-auto rounded-full" />
        </motion.div>

        {/* University Description */}
        {loading ? (
          <div className="max-w-3xl mx-auto mb-16">
            <div className="h-4 bg-gray-200 rounded animate-pulse mb-3" />
            <div className="h-4 bg-gray-200 rounded animate-pulse mb-3 w-5/6" />
            <div className="h-4 bg-gray-200 rounded animate-pulse w-4/6" />
          </div>
        ) : (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-600 dark:text-gray-300 text-center max-w-3xl mx-auto mb-16 leading-relaxed"
          >
            {data?.description}
          </motion.p>
        )}

        {/* Mission / Vision / Values Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {[
            { icon: Target, title: t('ourMission'), content: data?.mission, color: 'emerald' as const, delay: 0.3 },
            { icon: Eye, title: t('ourVision'), content: data?.vision, color: 'amber' as const, delay: 0.4 },
            { icon: Heart, title: t('ourValues'), content: t('ourValuesContent'), color: 'rose' as const, delay: 0.5 },
          ].map((item) => {
            const colorMap = {
              emerald: {
                bg: 'bg-emerald-50 dark:bg-emerald-900/30',
                icon: 'text-emerald-700 dark:text-emerald-400',
                border: 'border-emerald-200 dark:border-emerald-700/50',
                accent: 'bg-emerald-700 dark:bg-emerald-600',
              },
              amber: {
                bg: 'bg-amber-50 dark:bg-amber-900/30',
                icon: 'text-amber-700 dark:text-amber-400',
                border: 'border-amber-200 dark:border-amber-700/50',
                accent: 'bg-amber-600 dark:bg-amber-500',
              },
              rose: {
                bg: 'bg-rose-50 dark:bg-rose-900/30',
                icon: 'text-rose-700 dark:text-rose-400',
                border: 'border-rose-200 dark:border-rose-700/50',
                accent: 'bg-rose-600 dark:bg-rose-500',
              },
            }
            const colors = colorMap[item.color]
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: item.delay }}
                className={`relative p-6 rounded-2xl ${colors.bg} border ${colors.border} hover:shadow-lg transition-shadow duration-300 overflow-hidden group`}
              >
                <div className={`absolute top-0 left-0 w-1 h-full ${colors.accent}`} />
                <div className={`w-12 h-12 rounded-xl ${colors.accent} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                  {loading ? t('loading') : item.content}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Why Choose Us */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-amber-600 dark:text-amber-400 font-semibold text-sm uppercase tracking-wider">{t('whyChooseUs')}</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-2">
            {t('whatSetsUsApart')}
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible" viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {whyChooseUs.map((item) => (
            <motion.div
              key={item.title}
              variants={itemVariants}
              className="p-6 rounded-xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-emerald-200 dark:hover:border-emerald-600 hover:shadow-md transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center mb-4 group-hover:bg-emerald-700 dark:group-hover:bg-emerald-600 transition-colors duration-300">
                <item.icon className="w-5 h-5 text-emerald-700 dark:text-emerald-400 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{item.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
