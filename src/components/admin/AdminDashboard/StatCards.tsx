'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
  GraduationCap, BookOpen, UserCheck, Newspaper, Calendar,
  MessageSquare, Eye, TrendingUp, TrendingDown,
} from 'lucide-react'
import { AnimatedCounter } from './AnimatedCounter'
import type { DashboardData } from './types'

const statCards = [
  { key: 'faculties', label: 'Faculties', icon: GraduationCap, gradient: 'from-emerald-500 to-emerald-700', bg: 'bg-emerald-50', text: 'text-emerald-700', trend: '+12%', trendUp: true },
  { key: 'programs', label: 'Programs', icon: BookOpen, gradient: 'from-amber-500 to-amber-700', bg: 'bg-amber-50', text: 'text-amber-700', trend: '+8%', trendUp: true },
  { key: 'staff', label: 'Staff', icon: UserCheck, gradient: 'from-teal-500 to-teal-700', bg: 'bg-teal-50', text: 'text-teal-700', trend: '+5%', trendUp: true },
  { key: 'news', label: 'News', icon: Newspaper, gradient: 'from-rose-500 to-rose-700', bg: 'bg-rose-50', text: 'text-rose-700', trend: '+23%', trendUp: true },
  { key: 'events', label: 'Events', icon: Calendar, gradient: 'from-violet-500 to-violet-700', bg: 'bg-violet-50', text: 'text-violet-700', trend: '+15%', trendUp: true },
  { key: 'contactSubmissions', label: 'Messages', icon: MessageSquare, gradient: 'from-sky-500 to-sky-700', bg: 'bg-sky-50', text: 'text-sky-700', trend: '-3%', trendUp: false },
]

export function StatCards({ stats }: { stats: DashboardData['stats'] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {statCards.map((card, i) => {
        const value = stats[card.key as keyof typeof stats] ?? 0
        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
            className="relative bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-all duration-200 overflow-hidden group"
          >
            {/* Gradient accent on left */}
            <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${card.gradient} transition-all duration-200 group-hover:w-1.5`} />
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{card.label}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-0.5">
                  <AnimatedCounter value={value} />
                </p>
              </div>
              <div className={`w-9 h-9 rounded-lg ${card.bg} flex items-center justify-center flex-shrink-0`}>
                <card.icon className={`w-4 h-4 ${card.text}`} />
              </div>
            </div>
            <div className="mt-1.5 flex items-center gap-1">
              {card.trendUp ? (
                <TrendingUp className="w-3 h-3 text-emerald-500" />
              ) : (
                <TrendingDown className="w-3 h-3 text-red-500" />
              )}
              <span className={`text-[11px] font-medium ${card.trendUp ? 'text-emerald-600' : 'text-red-600'}`}>
                {card.trend} from last month
              </span>
            </div>
            {card.key === 'contactSubmissions' && stats.unreadContacts > 0 && (
              <div className="mt-0.5 flex items-center gap-1 text-[11px] text-amber-600">
                <Eye className="w-3 h-3" /> {stats.unreadContacts} unread
              </div>
            )}
          </motion.div>
        )
      })}
    </div>
  )
}
