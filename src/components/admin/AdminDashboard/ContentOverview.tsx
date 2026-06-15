'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
  Newspaper, Calendar, Megaphone, FlaskConical, Briefcase,
  FileText, Layers, BookOpen,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { DashboardData } from './types'

export function ContentOverview({ stats, onNavigate }: { stats: DashboardData['stats']; onNavigate: (page: string) => void }) {
  const contentOverview = [
    { label: 'Pages', count: stats.pages, icon: FileText, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'News', count: stats.allNews, icon: Newspaper, color: 'text-rose-600', bg: 'bg-rose-50' },
    { label: 'Events', count: stats.allEvents, icon: Calendar, color: 'text-violet-600', bg: 'bg-violet-50' },
    { label: 'Announcements', count: stats.announcements, icon: Megaphone, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Research', count: stats.research, icon: FlaskConical, color: 'text-teal-600', bg: 'bg-teal-50' },
    { label: 'Careers', count: stats.careers, icon: Briefcase, color: 'text-sky-600', bg: 'bg-sky-50' },
    { label: 'Forms', count: stats.forms, icon: Layers, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Publications', count: stats.publications, icon: BookOpen, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.3 }}
    >
      <Card className="h-full border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            Content Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="grid grid-cols-2 gap-2">
            {contentOverview.map((item) => (
              <motion.button
                key={item.label}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  const pageMap: Record<string, string> = {
                    Pages: 'pages',
                    News: 'news',
                    Events: 'events',
                    Announcements: 'announcements',
                    Research: 'research',
                    Careers: 'careers',
                    Forms: 'forms',
                    Publications: 'research',
                  }
                  onNavigate(pageMap[item.label] || 'dashboard')
                }}
                className={`flex items-center gap-2.5 p-2.5 rounded-lg ${item.bg} transition-all hover:shadow-sm`}
              >
                <item.icon className={`w-4 h-4 ${item.color}`} />
                <div className="text-left">
                  <p className="text-lg font-bold text-gray-900 dark:text-white leading-tight">{item.count}</p>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400">{item.label}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
