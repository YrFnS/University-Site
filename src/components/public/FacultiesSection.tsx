'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Building2 } from 'lucide-react'
import { Faculty } from '@/lib/types'
import { useTranslation } from '@/hooks/useTranslation'

export function FacultiesSection() {
  const [faculties, setFaculties] = useState<Faculty[]>([])
  const { t } = useTranslation()

  useEffect(() => {
    fetch('/api/public/faculties')
      .then((res) => res.json())
      .then((data) => setFaculties(data.data || []))
      .catch(console.error)
  }, [])

  return (
    <section id="faculties" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 text-sm font-semibold rounded-full mb-4">
            {t('ourFaculties')}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('exploreOurFaculties')}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('facultiesDescription')}
          </p>
        </motion.div>

        {/* Faculty Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {faculties.map((faculty, index) => (
            <motion.div
              key={faculty.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md dark:shadow-gray-900/30 hover:shadow-xl transition-shadow"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={faculty.coverImage || '/images/hero-1.png'}
                  alt={faculty.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-600 text-white text-xs font-semibold rounded-full">
                    <Building2 className="w-3.5 h-3.5" />
                    {faculty.departments?.length || 0} {t('departments')}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-emerald-800 dark:group-hover:text-emerald-400 transition-colors">
                  {faculty.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-4">
                  {faculty.description}
                </p>
                {faculty.deanName && (
                  <p className="text-sm text-emerald-700 dark:text-emerald-400 font-medium mb-4">
                    {t('dean')}: {faculty.deanName}
                  </p>
                )}
                <a
                  href="#programs"
                  className="inline-flex items-center gap-2 text-emerald-800 dark:text-emerald-400 font-semibold text-sm hover:gap-3 transition-all"
                >
                  {t('learnMore')} <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
