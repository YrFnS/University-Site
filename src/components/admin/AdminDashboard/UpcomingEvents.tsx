'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { DashboardData } from './types'

export function UpcomingEvents({ events, onViewAll }: { events: DashboardData['upcomingEvents']; onViewAll: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.3 }}
    >
      <Card className="h-full border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <Calendar className="w-4 h-4 text-violet-600 dark:text-violet-400" />
              Upcoming Events
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              className="text-emerald-600 hover:text-emerald-700 text-xs h-7"
              onClick={onViewAll}
            >
              View All <ArrowRight className="w-3 h-3 ml-1" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-2.5 max-h-[260px] overflow-y-auto">
            {events && events.length > 0 ? events.map((event, i) => {
              const eventDate = new Date(event.startDate)
              const daysUntil = Math.ceil((eventDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-3 py-2 border-b border-gray-50 dark:border-gray-700 last:border-0 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 rounded-lg px-1.5 transition-colors"
                >
                  <div className="flex flex-col items-center bg-violet-50 rounded-lg p-1.5 min-w-[40px] flex-shrink-0">
                    <span className="text-[10px] font-medium text-violet-600 uppercase leading-tight">
                      {eventDate.toLocaleDateString('en-US', { month: 'short' })}
                    </span>
                    <span className="text-sm font-bold text-violet-800 leading-tight">
                      {eventDate.getDate()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{event.title}</p>
                    <span className="text-[11px] text-gray-400 dark:text-gray-500">
                      {daysUntil === 0 ? 'Today' : daysUntil === 1 ? 'Tomorrow' : `${daysUntil} days away`}
                    </span>
                  </div>
                  {event.isFeatured && (
                    <span className="text-amber-500 text-xs flex-shrink-0">⭐</span>
                  )}
                </motion.div>
              )
            }) : (
              <p className="text-sm text-gray-400 text-center py-6">No upcoming events</p>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
