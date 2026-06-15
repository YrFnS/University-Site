'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Newspaper, Calendar, BookOpen, UserCheck, Clock } from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import type { DashboardData } from './types'
import { SkeletonCard, SkeletonWidget } from './DashboardSkeletons'
import { StatCards } from './StatCards'
import { ContentOverview } from './ContentOverview'
import { RecentNews } from './RecentNews'
import { UpcomingEvents } from './UpcomingEvents'
import { DashboardCharts } from './DashboardCharts'
import { RecentActivity } from './RecentActivity'
import { useSettings } from '@/hooks/useSettings'

export function AdminDashboardHome() {
  const [data, setData] = useState<DashboardData | null>(null)
  const setIsFormOpen = useAppStore((s) => s.setIsFormOpen)
  const router = useRouter()
  const { universityNameEN } = useSettings()

  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/admin/dashboard')
      .then(async (res) => {
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}))
          throw new Error(errData.error || `Failed to fetch dashboard data (${res.status})`)
        }
        return res.json()
      })
      .then((jsonData) => {
        if (!jsonData.stats) {
          throw new Error('Invalid dashboard data received')
        }
        setData(jsonData)
      })
      .catch((err) => {
        console.error(err)
        setError(err.message || 'Failed to load dashboard')
      })
  }, [])

  if (error) {
    return (
      <div className="p-4 sm:p-6">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 text-center">
          <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/40 flex items-center justify-center mx-auto mb-4">
            <span className="text-red-600 dark:text-red-400 text-xl">⚠</span>
          </div>
          <h3 className="text-lg font-semibold text-red-800 dark:text-red-300 mb-2">Failed to Load Dashboard</h3>
          <p className="text-red-600 dark:text-red-400 text-sm mb-4">{error}</p>
          <button
            onClick={() => { setError(null); setData(null); window.location.reload() }}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="p-4 sm:p-6 space-y-6">
        <div className="flex items-center gap-4">
          <div className="h-8 w-64 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
          <div className="h-5 w-40 bg-gray-100 dark:bg-gray-700 rounded animate-pulse ml-auto" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <SkeletonWidget />
          <SkeletonWidget />
        </div>
      </div>
    )
  }

  const handleQuickAction = (page: string) => {
    router.push(`/admin/${page}`)
    setTimeout(() => setIsFormOpen(true), 100)
  }

  const quickActions = [
    { label: 'Add News', page: 'news', icon: Newspaper, color: 'bg-rose-50 text-rose-600 hover:bg-rose-100' },
    { label: 'Add Event', page: 'events', icon: Calendar, color: 'bg-violet-50 text-violet-600 hover:bg-violet-100' },
    { label: 'Add Program', page: 'programs', icon: BookOpen, color: 'bg-amber-50 text-amber-600 hover:bg-amber-100' },
    { label: 'Add Staff', page: 'staff', icon: UserCheck, color: 'bg-teal-50 text-teal-600 hover:bg-teal-100' },
  ]

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Welcome back, <span className="text-emerald-700 dark:text-emerald-400">Admin</span> 👋
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Here&apos;s what&apos;s happening at {universityNameEN} today.</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700">
          <Clock className="w-4 h-4 text-emerald-500" />
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {quickActions.map((action, i) => (
          <motion.button
            key={action.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.2 }}
            onClick={() => handleQuickAction(action.page)}
            className={`flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 dark:border-gray-700 transition-all hover:shadow-sm active:scale-[0.98] ${action.color}`}
          >
            <action.icon className="w-4 h-4" />
            <span className="text-sm font-medium">{action.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Stat Cards */}
      <StatCards stats={data.stats} />

      {/* Content Overview + Recent News + Upcoming Events */}
      <div className="grid lg:grid-cols-3 gap-6">
        <ContentOverview stats={data.stats} onNavigate={(page) => router.push(`/admin/${page}`)} />
        <RecentNews news={data.recentNews} onViewAll={() => router.push('/admin/news')} />
        <UpcomingEvents events={data.upcomingEvents} onViewAll={() => router.push('/admin/events')} />
      </div>

      {/* Charts */}
      <DashboardCharts stats={data.stats} />

      {/* Recent Activity & Recent Contacts */}
      <RecentActivity
        news={data.recentNews}
        contacts={data.recentContacts}
        onNavigateContacts={() => router.push('/admin/contact-submissions')}
      />
    </div>
  )
}
