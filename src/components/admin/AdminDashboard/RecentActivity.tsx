'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Activity, MessageSquare, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { DashboardData } from './types'

export function RecentActivity({ news, contacts, onNavigateContacts }: {
  news: DashboardData['recentNews']
  contacts: DashboardData['recentContacts']
  onNavigateContacts: () => void
}) {
  const recentActivity = [
    ...news.map(n => ({
      id: n.id,
      type: 'news' as const,
      title: n.title,
      detail: n.isPublished ? 'Published' : 'Draft',
      time: n.createdAt,
      isRead: true,
    })),
    ...contacts.map(c => ({
      id: c.id,
      type: 'contact' as const,
      title: c.name,
      detail: c.subject || c.email,
      time: c.createdAt,
      isRead: c.isRead,
    })),
  ].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()).slice(0, 8)

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.3 }}
        className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm hover:shadow-md transition-shadow"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-600" />
            Recent Activity
          </h3>
        </div>
        <div className="space-y-1 max-h-80 overflow-y-auto">
          {recentActivity.map((item) => (
            <div key={item.id + item.type} className="flex items-center gap-3 py-2 px-2 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 rounded-lg transition-colors">
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                item.type === 'news'
                  ? 'bg-emerald-500'
                  : item.isRead
                    ? 'bg-gray-300'
                    : 'bg-amber-500'
              }`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{item.title}</p>
                <p className="text-xs text-gray-500 truncate">{item.detail}</p>
              </div>
              <div className="flex-shrink-0">
                {item.type === 'news' ? (
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-medium">News</span>
                ) : !item.isRead ? (
                  <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">New</span>
                ) : (
                  <span className="text-[10px] bg-gray-50 text-gray-500 px-2 py-0.5 rounded-full font-medium">Read</span>
                )}
              </div>
            </div>
          ))}
          {recentActivity.length === 0 && (
            <p className="text-sm text-gray-500 text-center py-4">No recent activity</p>
          )}
        </div>
      </motion.div>

      {/* Recent Contacts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.3 }}
        className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm hover:shadow-md transition-shadow"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-amber-600" />
            Recent Contact Messages
          </h3>
          <Button
            variant="ghost"
            size="sm"
            className="text-emerald-600 hover:text-emerald-700 text-xs h-7"
            onClick={onNavigateContacts}
          >
            View All <ArrowRight className="w-3 h-3 ml-1" />
          </Button>
        </div>
        <div className="space-y-1 max-h-80 overflow-y-auto">
          {contacts?.map((contact) => (
            <div key={contact.id} className="flex items-center gap-3 py-2 px-2 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 rounded-lg transition-colors">
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${contact.isRead ? 'bg-gray-300' : 'bg-amber-500'}`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{contact.name}</p>
                <p className="text-xs text-gray-500 truncate">{contact.subject || contact.email}</p>
              </div>
              {!contact.isRead && (
                <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">New</span>
              )}
            </div>
          )) || <p className="text-sm text-gray-500 text-center py-4">No recent contacts</p>}
        </div>
      </motion.div>
    </div>
  )
}
