'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, Users, BookOpen, FileText } from 'lucide-react'
import { Statistic } from '@/lib/types'
import { useTranslation } from '@/hooks/useTranslation'

interface StatsSectionProps {
  statistics: Statistic[]
}

const iconMap: Record<string, React.ElementType> = {
  GraduationCap,
  Users,
  BookOpen,
  FileText,
}

function AnimatedCounter({ value, duration = 2 }: { value: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  const numericPart = parseInt(value.replace(/[^0-9]/g, ''))
  const suffix = value.replace(/[0-9,]/g, '')

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const end = numericPart
    if (end === 0) return

    const increment = end / (duration * 60)
    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 1000 / 60)

    return () => clearInterval(timer)
  }, [isInView, numericPart, duration])

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  )
}

export function StatsSection({ statistics }: StatsSectionProps) {
  const { t } = useTranslation()

  return (
    <section className="relative py-20 bg-emerald-800 dark:bg-gray-900">
      <div className="absolute inset-0 bg-[url('/images/hero-1.png')] bg-cover bg-center opacity-10" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {statistics.map((stat, index) => {
            const Icon = iconMap[stat.icon || 'GraduationCap'] || GraduationCap
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 dark:bg-white/5 backdrop-blur-sm mb-4"
                >
                  <Icon className="w-8 h-8 text-amber-400" />
                </motion.div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  <AnimatedCounter value={stat.value} />
                </div>
                <p className="text-emerald-200 dark:text-emerald-300 font-medium">{stat.label}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
