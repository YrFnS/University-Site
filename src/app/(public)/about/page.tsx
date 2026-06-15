'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Building2, Target, Eye, Heart, GraduationCap, Users, Globe,
  BookOpen, Award, ArrowRight, Calendar, Sparkles, Crown, UserCheck, Shield
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { useTranslation } from '@/hooks/useTranslation'
import { useSettings } from '@/hooks/useSettings'
import { PageHero } from '@/components/public/PageHero'
import { ScrollReveal, StaggerContainer, StaggerItem, AnimatedCounter } from '@/components/public/ScrollReveal'

interface AboutData {
  description: string
  mission: string
  vision: string
}

const timelineEvents = [
  { year: '2005', en: 'University Founded', ar: 'تأسيس الجامعة', icon: Building2 },
  { year: '2008', en: 'First Graduating Class', ar: 'أول دفعة تخرج', icon: GraduationCap },
  { year: '2012', en: 'Research Center Established', ar: 'تأسيس مركز البحث', icon: BookOpen },
  { year: '2016', en: 'International Accreditation', ar: 'الاعتماد الدولي', icon: Award },
  { year: '2019', en: 'Campus Expansion', ar: 'توسع الحرم الجامعي', icon: Globe },
  { year: '2022', en: '10,000+ Students Milestone', ar: 'تخطي 10,000 طالب', icon: Users },
  { year: '2025', en: 'Global Partnerships Launch', ar: 'إطلاق الشراكات العالمية', icon: Sparkles },
]

const leadershipTeam = [
  { name: 'Dr. Ahmad Al-Rashid', nameAr: 'د. أحمد الراشد', role: 'president', roleAr: 'الرئيس', icon: Crown, gradient: 'from-emerald-600 to-emerald-800' },
  { name: 'Dr. Fatima Al-Hassan', nameAr: 'د. فاطمة الحسن', role: 'vicePresident', roleAr: 'نائب الرئيس', icon: Shield, gradient: 'from-amber-500 to-amber-700' },
  { name: 'Dr. Omar Al-Mansouri', nameAr: 'د. عمر المنصوري', role: 'deanOfStudents', roleAr: 'عميد الطلاب', icon: UserCheck, gradient: 'from-teal-500 to-teal-700' },
]

export default function AboutPage() {
  const { t, language, isRtl } = useTranslation()
  const lang = useAppStore((s) => s.language)
  const { universityNameEN } = useSettings()

  useEffect(() => {
    document.title = `${t('about')} - ${universityNameEN}`
  }, [t, lang, universityNameEN])

  const [data, setData] = useState<AboutData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/public/settings')
      .then((res) => res.json())
      .then((settings) => {
        const parseJson = (val: string | undefined, fallback: string) => {
          if (!val) return fallback
          try {
            const parsed = JSON.parse(val)
            return parsed[language] || parsed.en || fallback
          } catch {
            return val || fallback
          }
        }
        setData({
          description: parseJson(settings.university_description, `${universityNameEN} is a premier institution of higher learning committed to academic excellence, innovation, and community service. Founded with a vision to transform education, we nurture future leaders through rigorous programs and cutting-edge research.`),
          mission: parseJson(settings.university_mission, 'To advance knowledge and transform lives through exceptional education, groundbreaking research, and meaningful community engagement, preparing students to become responsible global citizens.'),
          vision: parseJson(settings.university_vision, 'To be a globally recognized university renowned for academic excellence, innovative research, and positive societal impact, shaping the future of education.'),
        })
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [language])

  const whyChooseUs = [
    { icon: GraduationCap, title: t('worldClassEducation'), description: t('worldClassEducationDesc') },
    { icon: Users, title: t('expertFaculty'), description: t('expertFacultyDesc') },
    { icon: Globe, title: t('globalNetwork'), description: t('globalNetworkDesc') },
    { icon: BookOpen, title: t('researchExcellence'), description: t('researchExcellenceDesc') },
    { icon: Award, title: t('accreditedPrograms'), description: t('accreditedProgramsDesc') },
    { icon: Heart, title: t('studentSupport'), description: t('studentSupportDesc') },
  ]

  return (
    <div>
      {/* Hero */}
      <PageHero
        title="about"
        subtitle="discoverOurStory"
        description="aboutUs"
        gradient="emerald"
        badge="aboutUs"
        icon={Building2}
      />

      {/* University Description */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fadeUp">
            <div className="max-w-3xl mx-auto text-center">
              {loading ? (
                <div className="space-y-3">
                  <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse w-5/6 mx-auto" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse w-4/6 mx-auto" />
                </div>
              ) : (
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                  {data?.description}
                </p>
              )}
            </div>
          </ScrollReveal>

          {/* Mission / Vision / Values */}
          <StaggerContainer className="grid md:grid-cols-3 gap-6 mt-16" staggerDelay={0.15}>
            {[
              { icon: Target, title: t('ourMission'), content: data?.mission, colors: 'from-emerald-500 to-emerald-700', bg: 'bg-emerald-50 dark:bg-emerald-950/40', border: 'border-emerald-200 dark:border-emerald-800/50', accent: 'bg-emerald-600' },
              { icon: Eye, title: t('ourVision'), content: data?.vision, colors: 'from-amber-500 to-amber-700', bg: 'bg-amber-50 dark:bg-amber-950/40', border: 'border-amber-200 dark:border-amber-800/50', accent: 'bg-amber-600' },
              { icon: Heart, title: t('ourValues'), content: t('ourValuesContent'), colors: 'from-rose-500 to-rose-700', bg: 'bg-rose-50 dark:bg-rose-950/40', border: 'border-rose-200 dark:border-rose-800/50', accent: 'bg-rose-600' },
            ].map((item) => (
              <StaggerItem key={item.title}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className={`relative p-6 rounded-2xl ${item.bg} border ${item.border} overflow-hidden group h-full`}
                >
                  {/* Gradient mesh overlay */}
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${item.colors} opacity-10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:opacity-20 transition-opacity duration-500`} />

                  <div className={`w-12 h-12 rounded-xl ${item.accent} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{item.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                    {loading ? t('loading') : item.content}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fadeUp">
            <div className="text-center mb-12">
              <span className="text-amber-600 dark:text-amber-400 font-semibold text-sm uppercase tracking-wider">{t('whyChooseUs')}</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-2">
                {t('whatSetsUsApart')}
              </h2>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
            {whyChooseUs.map((item) => (
              <StaggerItem key={item.title}>
                <motion.div
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  className="p-6 rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-800/80 hover:border-emerald-200 dark:hover:border-emerald-600/50 hover:shadow-lg transition-all duration-300 group backdrop-blur-sm"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center mb-4 group-hover:bg-emerald-700 dark:group-hover:bg-emerald-600 transition-colors duration-300">
                    <item.icon className="w-5 h-5 text-emerald-700 dark:text-emerald-400 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-20 bg-white dark:bg-gray-950 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fadeUp">
            <div className="text-center mb-16">
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm uppercase tracking-wider">{t('ourHistory')}</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
                {t('ourJourneyThroughTime')}
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 to-amber-500 mx-auto rounded-full mt-4" />
            </div>
          </ScrollReveal>

          {/* Timeline */}
          <div className="relative">
            {/* Central line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-300 via-amber-300 to-emerald-300 dark:from-emerald-700 dark:via-amber-700 dark:to-emerald-700 md:-translate-x-px" />

            <StaggerContainer className="space-y-8 md:space-y-12" staggerDelay={0.12}>
              {timelineEvents.map((event, index) => {
                const Icon = event.icon
                const isLeft = index % 2 === 0
                return (
                  <StaggerItem key={event.year}>
                    <div className={`relative flex items-center ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}>
                      {/* Content */}
                      <div className={`flex-1 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'} pl-12 md:pl-0`}>
                        <motion.div
                          whileHover={{ scale: 1.03 }}
                          className="inline-block p-5 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow duration-300"
                        >
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                              {event.year}
                            </span>
                            <Icon className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                          </div>
                          <p className="text-gray-700 dark:text-gray-300 font-medium">
                            {language === 'ar' ? event.ar : event.en}
                          </p>
                        </motion.div>
                      </div>

                      {/* Center dot */}
                      <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-emerald-500 border-4 border-white dark:border-gray-950 -translate-x-1/2 z-10 shadow-md">
                        <motion.div
                          className="absolute inset-0 rounded-full bg-emerald-400"
                          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </div>

                      {/* Spacer for opposite side */}
                      <div className="flex-1 hidden md:block" />
                    </div>
                  </StaggerItem>
                )
              })}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fadeUp">
            <div className="text-center mb-16">
              <span className="text-amber-600 dark:text-amber-400 font-semibold text-sm uppercase tracking-wider">{t('ourLeadership')}</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2 mb-2">
                {t('ourLeadership')}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
                {t('leadershipDescription')}
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.15}>
            {leadershipTeam.map((leader) => (
              <StaggerItem key={leader.name}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="relative group"
                >
                  <div className="rounded-2xl overflow-hidden bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-shadow duration-500">
                    {/* Top gradient */}
                    <div className={`h-2 bg-gradient-to-r ${leader.gradient}`} />

                    <div className="p-8 text-center">
                      {/* Avatar */}
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className={`w-24 h-24 mx-auto rounded-full bg-gradient-to-br ${leader.gradient} flex items-center justify-center mb-6 shadow-lg`}
                      >
                        <leader.icon className="w-10 h-10 text-white" />
                      </motion.div>

                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                        {language === 'ar' ? leader.nameAr : leader.name}
                      </h3>
                      <p className="text-emerald-700 dark:text-emerald-400 font-medium mb-4">
                        {language === 'ar' ? leader.roleAr : t(leader.role as any)}
                      </p>

                      {/* Decorative line */}
                      <div className="w-12 h-0.5 bg-gradient-to-r from-emerald-500 to-amber-500 mx-auto rounded-full" />
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-16 bg-emerald-900 dark:bg-emerald-950 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-emerald-700/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center" staggerDelay={0.1}>
            {[
              { value: 10000, suffix: '+', label: t('students') },
              { value: 500, suffix: '+', label: t('facultyMembers') },
              { value: 200, suffix: '+', label: t('programsStat') },
              { value: 20, suffix: '+', label: t('researchPapers') },
            ].map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="text-3xl sm:text-4xl font-bold text-white mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-emerald-200 text-sm font-medium">{stat.label}</div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="scale">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-800 via-emerald-900 to-emerald-950 p-8 sm:p-12 md:p-16">
              {/* Gradient mesh */}
              <div className="absolute inset-0">
                <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-600/20 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
              </div>

              <div className="relative z-10 text-center max-w-2xl mx-auto">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20"
                >
                  <Sparkles className="w-8 h-8 text-amber-400" />
                </motion.div>

                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  {t('joinOurCommunity')}
                </h2>
                <p className="text-emerald-100 mb-8 leading-relaxed">
                  {t('joinOurCommunityDesc')}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.a
                    href="/admissions"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-semibold text-sm transition-colors shadow-lg shadow-amber-500/25"
                  >
                    {t('exploreAdmissions')}
                    <ArrowRight className="w-4 h-4" />
                  </motion.a>
                  <motion.a
                    href="/programs"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold text-sm transition-colors border border-white/20 backdrop-blur-sm"
                  >
                    {t('viewPrograms')}
                  </motion.a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
