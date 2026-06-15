'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin } from 'lucide-react'
import { useTranslation } from '@/hooks/useTranslation'

interface StaffMember {
  id: string
  name: string
  photo: string | null
  position: string
  type: string
  biography: string | null
  email: string | null
  phone: string | null
  faculty?: { name: string } | null
  department?: { name: string } | null
  order: number
  isActive: boolean
}

function StaffSkeleton() {
  return (
    <div className="rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 overflow-hidden">
      <div className="w-full h-48 bg-gray-200 dark:bg-gray-700 animate-pulse" />
      <div className="p-5">
        <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-2 w-3/4" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-3 w-1/2" />
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-1.5 w-2/3" />
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-1/2" />
      </div>
    </div>
  )
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

export function StaffSection() {
  const [staff, setStaff] = useState<StaffMember[]>([])
  const [loading, setLoading] = useState(true)

  const { t } = useTranslation()

  useEffect(() => {
    fetch('/api/public/staff')
      .then((res) => res.json())
      .then((data) => {
        const items = Array.isArray(data) ? data : data.data || []
        setStaff(items)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <section id="staff" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-amber-600 dark:text-amber-400 font-semibold text-sm uppercase tracking-wider">{t('ourTeam')}</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2 mb-4">
            {t('meetOurFacultyStaff')}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('staffDescription')}
          </p>
          <div className="w-20 h-1 bg-emerald-700 mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <StaffSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Staff Grid */}
        {!loading && staff.length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {staff.map((member) => (
              <motion.div
                key={member.id}
                variants={cardVariants}
                whileHover={{ y: -6, boxShadow: '0 12px 32px rgba(0,0,0,0.1)' }}
                className="rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 overflow-hidden transition-shadow duration-300 cursor-pointer group"
              >
                {/* Photo */}
                <div className="relative w-full h-48 bg-gradient-to-br from-emerald-100 to-emerald-50 dark:from-emerald-900/30 dark:to-gray-700 overflow-hidden">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-5xl font-bold text-emerald-300 dark:text-emerald-600">
                        {member.name.charAt(0)}
                      </span>
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-emerald-700 text-white capitalize">
                      {member.type}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-1 group-hover:text-emerald-800 dark:group-hover:text-emerald-400 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-emerald-700 dark:text-emerald-400 text-sm font-medium mb-2">{member.position}</p>

                  {(member.faculty || member.department) && (
                    <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 text-xs mb-3">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">
                        {[member.department?.name, member.faculty?.name].filter(Boolean).join(' · ')}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center gap-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-gray-700 flex items-center justify-center hover:bg-emerald-50 dark:hover:bg-emerald-900/50 hover:text-emerald-700 dark:hover:text-emerald-400 text-gray-400 transition-colors"
                        title={member.email}
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                    )}
                    {member.phone && (
                      <a
                        href={`tel:${member.phone}`}
                        className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-gray-700 flex items-center justify-center hover:bg-emerald-50 dark:hover:bg-emerald-900/50 hover:text-emerald-700 dark:hover:text-emerald-400 text-gray-400 transition-colors"
                        title={member.phone}
                      >
                        <Phone className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Empty State */}
        {!loading && staff.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">{t('noData')}</p>
          </div>
        )}
      </div>
    </section>
  )
}
