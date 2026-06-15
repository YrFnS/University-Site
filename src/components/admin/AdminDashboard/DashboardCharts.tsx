'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { BarChart3, Activity } from 'lucide-react'
import { PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import type { DashboardData } from './types'

const COLORS = ['#047857', '#d97706', '#0891b2', '#dc2626', '#7c3aed']

export function DashboardCharts({ stats }: { stats: DashboardData['stats'] }) {
  const contentData = [
    { name: 'News', value: stats.news },
    { name: 'Events', value: stats.events },
    { name: 'Testimonials', value: stats.testimonials },
    { name: 'Partners', value: stats.partners },
  ]

  const activityData = [
    { month: 'Jan', articles: 12, events: 4 },
    { month: 'Feb', articles: 8, events: 6 },
    { month: 'Mar', articles: 15, events: 3 },
    { month: 'Apr', articles: 10, events: 8 },
    { month: 'May', articles: 18, events: 5 },
    { month: 'Jun', articles: 14, events: 7 },
  ]

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Pie Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.3 }}
        className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm hover:shadow-md transition-shadow"
      >
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-emerald-600" />
          Content by Type
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <defs>
              {COLORS.map((color, index) => (
                <radialGradient key={index} id={`pieGradient${index}`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={color} stopOpacity={0.8} />
                  <stop offset="100%" stopColor={color} stopOpacity={1} />
                </radialGradient>
              ))}
            </defs>
            <Pie data={contentData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value" strokeWidth={0}>
              {contentData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={`url(#pieGradient${index})`} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid #e5e7eb',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                fontSize: '12px',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex flex-wrap justify-center gap-4 mt-2">
          {contentData.map((item, i) => (
            <div key={item.name} className="flex items-center gap-1.5 text-xs text-gray-600">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
              {item.name}: {item.value}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Area Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.3 }}
        className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm hover:shadow-md transition-shadow"
      >
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Activity className="w-4 h-4 text-amber-600" />
          Monthly Activity
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={activityData}>
            <defs>
              <linearGradient id="articleGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#047857" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#047857" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="eventGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d97706" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#d97706" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid #e5e7eb',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                fontSize: '12px',
              }}
            />
            <Area type="monotone" dataKey="articles" stroke="#047857" strokeWidth={2} fill="url(#articleGradient)" name="Articles" />
            <Area type="monotone" dataKey="events" stroke="#d97706" strokeWidth={2} fill="url(#eventGradient)" name="Events" />
          </AreaChart>
        </ResponsiveContainer>
        <div className="flex justify-center gap-6 mt-2">
          <div className="flex items-center gap-1.5 text-xs text-gray-600">
            <div className="w-3 h-3 rounded bg-emerald-700" /> Articles
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-600">
            <div className="w-3 h-3 rounded bg-amber-600" /> Events
          </div>
        </div>
      </motion.div>
    </div>
  )
}
