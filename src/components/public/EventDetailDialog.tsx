'use client'

import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X, Share2, Copy, Calendar, MapPin, Clock, Users,
  ExternalLink, CalendarPlus, Timer, Tag
} from 'lucide-react'
import { format } from 'date-fns'
import { Event } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog'
import { useTranslation } from '@/hooks/useTranslation'
import { toast } from 'sonner'

type EventType = 'Conference' | 'Workshop' | 'Ceremony' | 'Fair' | 'Other'

const eventTypeConfig: Record<EventType, { bg: string; text: string; icon: string }> = {
  Conference: { bg: 'bg-purple-100', text: 'text-purple-800', icon: '🎙️' },
  Workshop: { bg: 'bg-emerald-100', text: 'text-emerald-800', icon: '🔧' },
  Ceremony: { bg: 'bg-amber-100', text: 'text-amber-800', icon: '🎓' },
  Fair: { bg: 'bg-sky-100', text: 'text-sky-800', icon: '🎪' },
  Other: { bg: 'bg-gray-100', text: 'text-gray-800', icon: '📅' },
}

function guessEventType(event: Event): EventType {
  const t = event.title.toLowerCase()
  const d = event.description.toLowerCase()
  if (t.includes('conference') || d.includes('conference')) return 'Conference'
  if (t.includes('workshop') || d.includes('workshop')) return 'Workshop'
  if (t.includes('ceremony') || t.includes('graduation') || d.includes('ceremony')) return 'Ceremony'
  if (t.includes('fair') || t.includes('exhibition') || d.includes('fair')) return 'Fair'
  return 'Other'
}

function DetailCountdownTimer({ targetDate }: { targetDate: Date }) {
  const { t } = useTranslation()
  const calculateTimeLeft = useCallback(() => {
    const diff = targetDate.getTime() - Date.now()
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    }
  }, [targetDate])

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft)

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000)
    return () => clearInterval(timer)
  }, [calculateTimeLeft])

  return (
    <div className="flex gap-3">
      {[
        { label: t('daysLabel'), value: timeLeft.days },
        { label: t('hoursLabel'), value: timeLeft.hours },
        { label: t('minutesLabel'), value: timeLeft.minutes },
        { label: t('secondsLabel'), value: timeLeft.seconds },
      ].map((unit) => (
        <div key={unit.label} className="text-center">
          <div className="bg-emerald-700 text-white text-xl font-bold rounded-lg w-14 h-14 flex items-center justify-center shadow-lg shadow-emerald-700/30">
            {String(unit.value).padStart(2, '0')}
          </div>
          <div className="text-emerald-600 text-xs mt-1 font-semibold">{unit.label}</div>
        </div>
      ))}
    </div>
  )
}

interface EventDetailDialogProps {
  event: Event | null
  open: boolean
  onOpenChange: (open: boolean) => void
  allEvents: Event[]
}

export function EventDetailDialog({ event, open, onOpenChange, allEvents }: EventDetailDialogProps) {
  const { t, isRtl } = useTranslation()
  const [copied, setCopied] = useState(false)

  const handleCopyLink = useCallback(() => {
    if (!event) return
    const url = `${window.location.origin}/#events-${event.slug}`
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true)
      toast.success(t('linkCopied'))
      setTimeout(() => setCopied(false), 2000)
    })
  }, [event, t])

  const handleShareTwitter = useCallback(() => {
    if (!event) return
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(event.title)}&url=${encodeURIComponent(window.location.origin + '/#events-' + event.slug)}`
    window.open(url, '_blank')
  }, [event])

  const handleShareFacebook = useCallback(() => {
    if (!event) return
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.origin + '/#events-' + event.slug)}`
    window.open(url, '_blank')
  }, [event])

  const handleAddToCalendar = useCallback(() => {
    if (!event) return
    const start = new Date(event.startDate)
    const end = event.endDate ? new Date(event.endDate) : new Date(start.getTime() + 2 * 60 * 60 * 1000)
    const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${fmt(start)}/${fmt(end)}${event.location ? `&location=${encodeURIComponent(event.location.name)}` : ''}&details=${encodeURIComponent(event.description)}`
    window.open(url, '_blank')
  }, [event])

  if (!event) return null

  const eventType = guessEventType(event)
  const typeConf = eventTypeConfig[eventType]
  const startDate = new Date(event.startDate)
  const endDate = event.endDate ? new Date(event.endDate) : null
  const isUpcoming = startDate.getTime() > Date.now()

  // Related events: same event type (guessed) or just other events
  const relatedEvents = allEvents.filter(e => e.id !== event.id).slice(0, 3)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-w-4xl w-[95vw] max-h-[90vh] p-0 overflow-hidden rounded-2xl border-0 shadow-2xl"
      >
        <DialogTitle className="sr-only">{event.title}</DialogTitle>
        <div className="overflow-y-auto max-h-[90vh]">
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 40 }}
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              >
                {/* Cover Image */}
                <div className="relative h-56 sm:h-72 md:h-80 overflow-hidden">
                  <img
                    src={event.coverImage || '/images/campus-life.png'}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                  {/* Close button */}
                  <button
                    onClick={() => onOpenChange(false)}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors z-10"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Event type + featured badges */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <Badge className={`${typeConf.bg} ${typeConf.text} border-0 text-sm font-medium px-3 py-1`}>
                      {typeConf.icon} {eventType}
                    </Badge>
                    {event.isFeatured && (
                      <Badge className="bg-amber-500 text-white border-0 text-sm font-bold px-3 py-1 shadow-lg shadow-amber-500/30">
                        ⭐ {t('featured')}
                      </Badge>
                    )}
                  </div>

                  {/* Countdown overlay for upcoming */}
                  {isUpcoming && (
                    <div className="absolute top-4 left-4 bg-emerald-800/80 backdrop-blur-sm rounded-lg px-3 py-2">
                      <div className="flex items-center gap-1.5 text-emerald-300 text-xs font-medium mb-1">
                        <Timer className="w-3.5 h-3.5" />
                        {t('startsIn')}
                      </div>
                      <div className="flex gap-1.5">
                        {[
                          { label: t('daysLabel'), value: Math.max(0, Math.floor((startDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))) },
                          { label: t('hoursLabel'), value: Math.max(0, Math.floor(((startDate.getTime() - Date.now()) / (1000 * 60 * 60)) % 24)) },
                          { label: t('minutesLabel'), value: Math.max(0, Math.floor(((startDate.getTime() - Date.now()) / (1000 * 60)) % 60)) },
                        ].map((unit) => (
                          <div key={unit.label} className="text-center">
                            <div className="bg-white/20 text-white text-sm font-bold rounded w-8 h-8 flex items-center justify-center">
                              {String(unit.value).padStart(2, '0')}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 md:p-8">
                  {/* Title */}
                  <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.3 }}
                    className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight"
                  >
                    {event.title}
                  </motion.h2>

                  {/* Key Details Grid */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.3 }}
                    className="grid sm:grid-cols-2 gap-4 mb-6"
                  >
                    {/* Date & Time */}
                    <div className="flex items-start gap-3 bg-amber-50 rounded-xl p-4 border border-amber-100">
                      <div className="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-amber-700 mb-0.5">{t('dateAndTime')}</p>
                        <p className="text-sm font-medium text-gray-800">
                          {format(startDate, 'EEEE, MMMM dd, yyyy')}
                        </p>
                        <p className="text-xs text-gray-500">
                          {format(startDate, 'h:mm a')}
                          {endDate && ` — ${format(endDate, 'h:mm a')}`}
                        </p>
                      </div>
                    </div>

                    {/* Location */}
                    {event.location && (
                      <div className="flex items-start gap-3 bg-emerald-50 rounded-xl p-4 border border-emerald-100">
                        <div className="w-10 h-10 rounded-lg bg-emerald-600 flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-emerald-700 mb-0.5">{t('location')}</p>
                          <p className="text-sm font-medium text-gray-800">{event.location.name}</p>
                          {event.location.address && (
                            <p className="text-xs text-gray-500">{event.location.address}</p>
                          )}
                          <a
                            href={`https://maps.google.com/?q=${encodeURIComponent(event.location.name + (event.location.address ? ', ' + event.location.address : ''))}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-emerald-600 hover:text-emerald-700 font-medium mt-1"
                          >
                            <ExternalLink className="w-3 h-3" />
                            View on Map
                          </a>
                        </div>
                      </div>
                    )}
                  </motion.div>

                  <Separator className="mb-6" />

                  {/* Countdown Timer for upcoming events */}
                  {isUpcoming && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25, duration: 0.3 }}
                      className="mb-6 bg-gradient-to-r from-emerald-50 to-amber-50 rounded-xl p-5 border border-emerald-100"
                    >
                      <div className="flex items-center gap-2 text-emerald-700 text-sm font-semibold mb-3">
                        <Timer className="w-4 h-4" />
                        {t('startsIn')}
                      </div>
                      <DetailCountdownTimer targetDate={startDate} />
                    </motion.div>
                  )}

                  {/* Description */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.3 }}
                    className="prose prose-lg max-w-none text-gray-700 mb-8 leading-relaxed"
                  >
                    <div className="whitespace-pre-wrap">{event.description}</div>
                  </motion.div>

                  {/* Action Buttons */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.35, duration: 0.3 }}
                    className="flex flex-wrap gap-3 mb-8"
                  >
                    <Button
                      onClick={handleAddToCalendar}
                      className="gap-2 bg-amber-500 hover:bg-amber-400 text-white shadow-lg shadow-amber-500/20"
                    >
                      <CalendarPlus className="w-4 h-4" />
                      {t('addToCalendar')}
                    </Button>
                    {event.registrationUrl && (
                      <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer">
                        <Button className="gap-2 bg-emerald-700 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-700/20">
                          <ExternalLink className="w-4 h-4" />
                          {t('registerNow')}
                        </Button>
                      </a>
                    )}
                  </motion.div>

                  <Separator className="mb-6" />

                  {/* Share Section */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.3 }}
                    className="mb-8"
                  >
                    <h4 className="text-sm font-semibold text-gray-500 mb-3 flex items-center gap-1.5">
                      <Share2 className="w-4 h-4 text-amber-500" />
                      {t('shareThis')}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCopyLink}
                        className="gap-1.5 text-emerald-700 border-emerald-200 hover:bg-emerald-50"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        {copied ? t('linkCopied') : t('copyLink')}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleShareTwitter}
                        className="gap-1.5 text-sky-700 border-sky-200 hover:bg-sky-50"
                      >
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                        Twitter
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleShareFacebook}
                        className="gap-1.5 text-blue-700 border-blue-200 hover:bg-blue-50"
                      >
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                        Facebook
                      </Button>
                    </div>
                  </motion.div>

                  {/* Related Events */}
                  {relatedEvents.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.3 }}
                    >
                      <Separator className="mb-6" />
                      <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <span className="w-1 h-6 bg-gradient-to-b from-amber-500 to-emerald-600 rounded-full" />
                        {t('relatedEvents')}
                      </h4>
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {relatedEvents.map((relEvent) => {
                          const relStartDate = new Date(relEvent.startDate)
                          const relEventType = guessEventType(relEvent)
                          const relTypeConf = eventTypeConfig[relEventType]

                          return (
                            <div
                              key={relEvent.id}
                              className="group bg-gray-50 rounded-xl overflow-hidden border border-gray-100 hover:shadow-md hover:border-amber-200 transition-all duration-300 cursor-pointer"
                            >
                              <div className="relative h-28 overflow-hidden">
                                <img
                                  src={relEvent.coverImage || '/images/campus-life.png'}
                                  alt={relEvent.title}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-2 right-2">
                                  <Badge className={`${relTypeConf.bg} ${relTypeConf.text} border-0 text-[10px] font-medium shadow-sm`}>
                                    {relTypeConf.icon} {relEventType}
                                  </Badge>
                                </div>
                              </div>
                              <div className="p-3">
                                <h5 className="font-semibold text-gray-800 text-xs line-clamp-2 group-hover:text-emerald-700 transition-colors mb-1">
                                  {relEvent.title}
                                </h5>
                                <div className="flex items-center gap-1.5 text-gray-400 text-[10px]">
                                  <Calendar className="w-3 h-3 text-amber-500" />
                                  {format(relStartDate, 'MMM dd, yyyy')}
                                </div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  )
}
