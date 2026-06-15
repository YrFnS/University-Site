'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Info, AlertTriangle, AlertCircle, CheckCircle } from 'lucide-react'
import { Announcement } from '@/lib/types'
import { useTranslation } from '@/hooks/useTranslation'

interface AnnouncementBannerProps {
  announcements: Announcement[]
}

const typeConfig: Record<string, { bg: string; text: string; icon: React.ElementType; progressBg: string }> = {
  info: { bg: 'bg-emerald-600', text: 'text-white', icon: Info, progressBg: 'bg-emerald-400' },
  warning: { bg: 'bg-amber-500', text: 'text-white', icon: AlertTriangle, progressBg: 'bg-amber-300' },
  urgent: { bg: 'bg-red-600', text: 'text-white', icon: AlertCircle, progressBg: 'bg-red-400' },
  success: { bg: 'bg-teal-600', text: 'text-white', icon: CheckCircle, progressBg: 'bg-teal-400' },
}

const ROTATION_INTERVAL = 5000

export function AnnouncementBanner({ announcements }: AnnouncementBannerProps) {
  const [dismissed, setDismissed] = useState<Set<string>>(new Set())
  const [currentIndex, setCurrentIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const { t } = useTranslation()

  const active = announcements.filter(a => !dismissed.has(a.id))
  const hasMultiple = active.length > 1

  const dismiss = useCallback((id: string) => {
    setDismissed(prev => new Set(prev).add(id))
    setCurrentIndex(0)
    setProgress(0)
  }, [])

  const nextAnnouncement = useCallback(() => {
    if (active.length <= 1) return
    setCurrentIndex(prev => (prev + 1) % active.length)
    setProgress(0)
  }, [active.length])

  // Auto-rotation
  useEffect(() => {
    if (!hasMultiple) return
    const timer = setInterval(nextAnnouncement, ROTATION_INTERVAL)
    return () => clearInterval(timer)
  }, [hasMultiple, nextAnnouncement])

  // Progress bar
  useEffect(() => {
    if (!hasMultiple) return
    const startTime = Date.now()
    const tick = setInterval(() => {
      const elapsed = Date.now() - startTime
      const p = Math.min((elapsed % ROTATION_INTERVAL) / ROTATION_INTERVAL, 1)
      setProgress(p)
    }, 50)
    return () => clearInterval(tick)
  }, [hasMultiple, currentIndex])

  if (!active.length) return null

  const announcement = active[currentIndex % active.length]
  const config = typeConfig[announcement.type] || typeConfig.info
  const Icon = config.icon

  return (
    <div className={`${config.bg} ${config.text} relative z-50`}>
      {/* Progress bar */}
      {hasMultiple && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-black/10">
          <motion.div
            className={`h-full ${config.progressBg}`}
            style={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        <AnimatePresence mode="wait">
          <motion.div
            key={announcement.id}
            initial={{ opacity: 0, x: 50, filter: 'blur(4px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, x: -50, filter: 'blur(4px)' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2 min-w-0">
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
              </motion.div>
              <div className="min-w-0">
                <span className="font-semibold text-sm">{announcement.title}</span>
                <span className="hidden sm:inline text-sm opacity-90 ml-2">— {announcement.content}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              {/* Counter for multiple */}
              {hasMultiple && (
                <div className="text-xs opacity-70 font-medium bg-white/15 px-2 py-0.5 rounded-full">
                  {currentIndex + 1}/{active.length}
                </div>
              )}
              {/* Close button */}
              <button
                onClick={() => dismiss(announcement.id)}
                className="p-1 rounded-full hover:bg-white/20 transition-colors"
                aria-label={t('dismiss')}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
