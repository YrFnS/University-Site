'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Newspaper, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { DashboardData } from './types'

export function RecentNews({ news, onViewAll }: { news: DashboardData['recentNews']; onViewAll: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.3 }}
    >
      <Card className="h-full border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <Newspaper className="w-4 h-4 text-rose-600 dark:text-rose-400" />
              Recent News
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
            {news.slice(0, 5).map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 py-2 border-b border-gray-50 dark:border-gray-700 last:border-0 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 rounded-lg px-1.5 transition-colors"
              >
                <div className="w-2 h-2 rounded-full bg-rose-400 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{item.title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    {item.category && (
                      <Badge variant="outline" className="text-[10px] h-4 px-1.5 border-emerald-200 text-emerald-700">
                        {item.category.name}
                      </Badge>
                    )}
                    <span className="text-[11px] text-gray-400 dark:text-gray-500">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full flex-shrink-0 ${
                  item.isPublished
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-gray-100 text-gray-500'
                }`}>
                  {item.isPublished ? 'Live' : 'Draft'}
                </span>
              </motion.div>
            ))}
            {news.length === 0 && (
              <p className="text-sm text-gray-400 text-center py-6">No news articles yet</p>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
