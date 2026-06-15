'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Award, Clock, DollarSign, ArrowRight } from 'lucide-react'
import { Program } from '@/lib/types'
import { useTranslation } from '@/hooks/useTranslation'

export function ProgramsSection() {
  const [programs, setPrograms] = useState<Program[]>([])
  const [activeFilter, setActiveFilter] = useState('All')
  const { t } = useTranslation()

  useEffect(() => {
    fetch('/api/public/programs')
      .then((res) => res.json())
      .then((data) => setPrograms(data.data || []))
      .catch(console.error)
  }, [])

  const degreeTypes = ['All', ...Array.from(new Set(programs.map((p) => p.degreeType)))]
  const filtered = activeFilter === 'All' ? programs : programs.filter((p) => p.degreeType === activeFilter)

  const degreeColors: Record<string, string> = {
    Bachelor: 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300',
    Master: 'bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300',
    PhD: 'bg-purple-100 dark:bg-purple-900/50 text-purple-800 dark:text-purple-300',
    Diploma: 'bg-cyan-100 dark:bg-cyan-900/50 text-cyan-800 dark:text-cyan-300',
  }

  return (
    <section id="programs" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 text-sm font-semibold rounded-full mb-4">
            {t('academicPrograms')}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('ourAcademicPrograms')}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('programsDescription')}
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {degreeTypes.map((type) => (
            <button
              key={type}
              onClick={() => setActiveFilter(type)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                activeFilter === type
                  ? 'bg-emerald-800 text-white shadow-md'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((program, index) => (
              <motion.div
                key={program.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${degreeColors[program.degreeType] || 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}>
                    {program.degreeType}
                  </span>
                  {program.faculty && (
                    <span className="text-xs text-gray-400 dark:text-gray-500">{program.faculty.name}</span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-emerald-800 dark:group-hover:text-emerald-400 transition-colors">
                  {program.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-4">
                  {program.description}
                </p>
                <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                  {program.duration && (
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {program.duration}
                    </span>
                  )}
                  {program.fees && (
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-3.5 h-3.5" /> {program.fees}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
