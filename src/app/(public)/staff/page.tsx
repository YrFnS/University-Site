'use client'

import { useEffect, useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, Search, Mail, Phone, MapPin, X, Filter } from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { useTranslation } from '@/hooks/useTranslation'
import { useSettings } from '@/hooks/useSettings'
import { PageHero } from '@/components/public/PageHero'
import { ScrollReveal, StaggerContainer, StaggerItem, AnimatedCounter } from '@/components/public/ScrollReveal'
import { StaffMember } from '@/lib/types'

/* ── Skeleton ── */
function StaffSkeleton() {
  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 overflow-hidden">
      <div className="w-full h-56 bg-gray-200 dark:bg-gray-700 animate-pulse" />
      <div className="p-5 space-y-3">
        <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-3/4" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-1/2" />
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-2/3" />
      </div>
    </div>
  )
}

/* ── Flip Card ── */
function StaffCard({ member }: { member: StaffMember & { faculty?: { name: string } | null; department?: { name: string } | null } }) {
  const { t } = useTranslation()
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <motion.div
      className="group relative h-72 cursor-pointer"
      style={{ perspective: 1000 }}
      onHoverStart={() => setIsFlipped(true)}
      onHoverEnd={() => setIsFlipped(false)}
      onClick={() => setIsFlipped((p) => !p)}
    >
      <AnimatePresence mode="wait">
        {!isFlipped ? (
          /* ── Front Face ── */
          <motion.div
            key="front"
            initial={{ rotateY: 0 }}
            exit={{ rotateY: -90, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300"
          >
            {/* Photo area */}
            <div className="relative h-40 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/30 dark:to-gray-700 overflow-hidden">
              {member.photo ? (
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-6xl font-bold text-emerald-300 dark:text-emerald-600">
                    {member.name.charAt(0)}
                  </span>
                </div>
              )}
              {/* Type badge */}
              <div className="absolute top-3 right-3">
                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-emerald-700/90 text-white backdrop-blur-sm capitalize">
                  {member.type}
                </span>
              </div>
              {/* Gradient overlay */}
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white dark:from-gray-800 to-transparent" />
            </div>

            {/* Info */}
            <div className="px-5 pb-5 -mt-4 relative">
              <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-0.5 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                {member.name}
              </h3>
              <p className="text-emerald-700 dark:text-emerald-400 text-sm font-medium mb-2">
                {member.position}
              </p>
              {(member.faculty || member.department) && (
                <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 text-xs">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">
                    {[member.department?.name, member.faculty?.name].filter(Boolean).join(' · ')}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          /* ── Back Face ── */
          <motion.div
            key="back"
            initial={{ rotateY: 90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: 90, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-emerald-50 to-white dark:from-emerald-950 dark:to-gray-800 overflow-hidden shadow-lg p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                {member.photo ? (
                  <img src={member.photo} alt={member.name} className="w-12 h-12 rounded-full object-cover border-2 border-emerald-300 dark:border-emerald-600" />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-emerald-200 dark:bg-emerald-800 flex items-center justify-center text-emerald-700 dark:text-emerald-300 font-bold text-lg">
                    {member.name.charAt(0)}
                  </div>
                )}
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-base">{member.name}</h3>
                  <p className="text-emerald-700 dark:text-emerald-400 text-xs font-medium">{member.position}</p>
                </div>
              </div>

              {member.biography && (
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-3 mb-4">
                  {member.biography}
                </p>
              )}
            </div>

            <div className="space-y-2 pt-4 border-t border-emerald-200 dark:border-emerald-800">
              {member.email && (
                <a href={`mailto:${member.email}`} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">
                  <Mail className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="truncate">{member.email}</span>
                </a>
              )}
              {member.phone && (
                <a href={`tel:${member.phone}`} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">
                  <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  {member.phone}
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ── Main Page ── */
export default function StaffPage() {
  const { t, isRtl } = useTranslation()
  const language = useAppStore((s) => s.language)
  const { universityNameEN } = useSettings()
  const [staff, setStaff] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [facultyFilter, setFacultyFilter] = useState('all')
  const [departmentFilter, setDepartmentFilter] = useState('all')
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    document.title = `${t('staff')} - ${universityNameEN}`
  }, [t, language, universityNameEN])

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

  // Derive filter options
  const types = useMemo(() => ['all', ...Array.from(new Set(staff.map((s) => s.type).filter(Boolean)))], [staff])
  const faculties = useMemo(() => ['all', ...Array.from(new Set(staff.map((s) => s.faculty?.name).filter(Boolean) as string[]))], [staff])
  const departments = useMemo(() => ['all', ...Array.from(new Set(staff.map((s) => s.department?.name).filter(Boolean) as string[]))], [staff])

  // Filtered staff
  const filteredStaff = useMemo(() => {
    return staff.filter((member) => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase()
        const matchesSearch =
          member.name?.toLowerCase().includes(q) ||
          member.position?.toLowerCase().includes(q) ||
          member.email?.toLowerCase().includes(q)
        if (!matchesSearch) return false
      }
      if (typeFilter !== 'all' && member.type !== typeFilter) return false
      if (facultyFilter !== 'all' && member.faculty?.name !== facultyFilter) return false
      if (departmentFilter !== 'all' && member.department?.name !== departmentFilter) return false
      return true
    })
  }, [staff, searchQuery, typeFilter, facultyFilter, departmentFilter])

  const clearFilters = () => {
    setSearchQuery('')
    setTypeFilter('all')
    setFacultyFilter('all')
    setDepartmentFilter('all')
  }

  const hasActiveFilters = searchQuery || typeFilter !== 'all' || facultyFilter !== 'all' || departmentFilter !== 'all'

  return (
    <div>
      {/* Hero */}
      <PageHero
        title="meetOurFacultyStaff"
        subtitle="ourTeam"
        description="staffDescription"
        gradient="slate"
        badge="staff"
        icon={Users}
      />

      {/* Main Content */}
      <section className="py-16 md:py-20 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search & Filter Bar */}
          <ScrollReveal variant="fadeUp" className="mb-10">
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4 shadow-sm">
              <div className="flex flex-col sm:flex-row gap-3">
                {/* Search */}
                <div className="relative flex-1">
                  <Search className="absolute top-1/2 -translate-y-1/2 left-4 rtl:right-4 rtl:left-auto w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t('searchStaff')}
                    className="w-full pl-11 rtl:pr-11 rtl:pl-4 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all duration-300"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="absolute top-1/2 -translate-y-1/2 right-3 rtl:left-3 rtl:right-auto text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Filter Toggle (Mobile) */}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="sm:hidden flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <Filter className="w-4 h-4" />
                  {t('filter')}
                </button>

                {/* Filter Selects (Desktop always, mobile toggled) */}
                <div className={`${showFilters ? 'flex' : 'hidden'} sm:flex flex-col sm:flex-row gap-3`}>
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="text-sm border border-gray-200 dark:border-gray-600 rounded-xl px-3 py-2.5 bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all duration-300 capitalize"
                  >
                    {types.map((type) => (
                      <option key={type} value={type}>
                        {type === 'all' ? t('allTypes') : type}
                      </option>
                    ))}
                  </select>

                  {faculties.length > 2 && (
                    <select
                      value={facultyFilter}
                      onChange={(e) => setFacultyFilter(e.target.value)}
                      className="text-sm border border-gray-200 dark:border-gray-600 rounded-xl px-3 py-2.5 bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all duration-300"
                    >
                      {faculties.map((f) => (
                        <option key={f} value={f}>
                          {f === 'all' ? t('allFaculties') : f}
                        </option>
                      ))}
                    </select>
                  )}

                  {departments.length > 2 && (
                    <select
                      value={departmentFilter}
                      onChange={(e) => setDepartmentFilter(e.target.value)}
                      className="text-sm border border-gray-200 dark:border-gray-600 rounded-xl px-3 py-2.5 bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all duration-300"
                    >
                      {departments.map((d) => (
                        <option key={d} value={d}>
                          {d === 'all' ? t('allDepartments') : d}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </div>

              {/* Active Filters + Count */}
              {hasActiveFilters && (
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {filteredStaff.length} {t('showingResults')}
                  </span>
                  <button onClick={clearFilters} className="text-sm text-emerald-700 dark:text-emerald-400 font-medium hover:underline">
                    {t('clearFilters')}
                  </button>
                </div>
              )}
            </div>
          </ScrollReveal>

          {/* Loading Skeleton */}
          {loading && (
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <StaffSkeleton key={i} />
              ))}
            </div>
          )}

          {/* Staff Grid - Masonry style */}
          {!loading && filteredStaff.length > 0 && (
            <StaggerContainer className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6" staggerDelay={0.06}>
              {filteredStaff.map((member) => (
                <StaggerItem key={member.id} className="break-inside-avoid">
                  <StaffCard member={member} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          )}

          {/* Empty States */}
          {!loading && staff.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <Users className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400 text-lg">{t('noData')}</p>
            </motion.div>
          )}

          {!loading && staff.length > 0 && filteredStaff.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <Search className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400 text-lg mb-3">{t('noResultsFound')}</p>
              <button onClick={clearFilters} className="text-emerald-700 dark:text-emerald-400 font-medium hover:underline">
                {t('clearFilters')}
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-br from-emerald-900 to-emerald-950 dark:from-gray-900 dark:to-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fadeUp">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: staff.length, label: t('ourTeam'), icon: Users },
                { value: types.length - 1, label: t('allTypes'), icon: Filter },
                { value: faculties.length - 1, label: t('allFaculties'), icon: MapPin },
                { value: departments.length - 1, label: t('allDepartments'), icon: Users },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <stat.icon className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                    <AnimatedCounter value={stat.value} />
                  </div>
                  <p className="text-emerald-200/70 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
