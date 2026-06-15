'use client'

import { useEffect, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Calendar, MapPin, ExternalLink, Clock, CalendarPlus, Timer, Star } from 'lucide-react'
import { format } from 'date-fns'
import { useAppStore } from '@/stores/app-store'
import { useTranslation } from '@/hooks/useTranslation'
import { useSettings } from '@/hooks/useSettings'
import { Event } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { EventDetailDialog } from '@/components/public/EventDetailDialog'

type EventType = 'Conference' | 'Workshop' | 'Ceremony' | 'Fair' | 'Other'

const eventTypeConfig: Record<EventType, { bg: string; text: string; icon: string }> = {
  Conference: { bg: 'bg-purple-100 dark:bg-purple-900/50', text: 'text-purple-800 dark:text-purple-300', icon: '🎙️' },
  Workshop: { bg: 'bg-emerald-100 dark:bg-emerald-900/50', text: 'text-emerald-800 dark:text-emerald-300', icon: '🔧' },
  Ceremony: { bg: 'bg-amber-100 dark:bg-amber-900/50', text: 'text-amber-800 dark:text-amber-300', icon: '🎓' },
  Fair: { bg: 'bg-sky-100 dark:bg-sky-900/50', text: 'text-sky-800 dark:text-sky-300', icon: '🎪' },
  Other: { bg: 'bg-gray-100 dark:bg-gray-700', text: 'text-gray-800 dark:text-gray-300', icon: '📅' },
}

function guessEventType(event: Event): EventType {
  const title = event.title.toLowerCase()
  const desc = event.description.toLowerCase()
  if (title.includes('conference') || desc.includes('conference')) return 'Conference'
  if (title.includes('workshop') || desc.includes('workshop')) return 'Workshop'
  if (title.includes('ceremony') || title.includes('graduation') || desc.includes('ceremony')) return 'Ceremony'
  if (title.includes('fair') || title.includes('exhibition') || desc.includes('fair')) return 'Fair'
  return 'Other'
}

function CountdownTimer({ targetDate }: { targetDate: Date }) {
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
    <div className="flex gap-2">
      {[
        { label: t('daysLabel'), value: timeLeft.days },
        { label: t('hoursLabel'), value: timeLeft.hours },
        { label: t('minutesLabel'), value: timeLeft.minutes },
        { label: t('secondsLabel'), value: timeLeft.seconds },
      ].map((unit) => (
        <div key={unit.label} className="text-center">
          <div className="bg-emerald-800/80 dark:bg-emerald-900/80 text-white text-lg font-bold rounded-md w-10 h-10 flex items-center justify-center shadow-inner">
            {String(unit.value).padStart(2, '0')}
          </div>
          <div className="text-emerald-300 text-[10px] mt-0.5 font-medium">{unit.label}</div>
        </div>
      ))}
    </div>
  )
}

function CalendarDateBox({ date }: { date: Date }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg px-3 py-2 text-center border border-gray-100 dark:border-gray-600 min-w-[52px]">
      <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider">
        {format(date, 'MMM')}
      </div>
      <div className="text-2xl font-extrabold text-gray-900 dark:text-white leading-tight">
        {format(date, 'dd')}
      </div>
      <div className="text-[10px] text-gray-400 dark:text-gray-500 font-medium uppercase">
        {format(date, 'EEE')}
      </div>
    </div>
  )
}

function addToCalendar(event: Event) {
  const start = new Date(event.startDate)
  const end = event.endDate ? new Date(event.endDate) : new Date(start.getTime() + 2 * 60 * 60 * 1000)
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
  const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${fmt(start)}/${fmt(end)}${event.location ? `&location=${encodeURIComponent(event.location.name)}` : ''}&details=${encodeURIComponent(event.description)}`
  window.open(url, '_blank')
}

export default function EventsPage() {
  const { t } = useTranslation()
  const language = useAppStore((s) => s.language)
  const { universityNameEN } = useSettings()
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  useEffect(() => {
    document.title = `${t('events')} - ${universityNameEN}`
  }, [t, language, universityNameEN])

  useEffect(() => {
    fetch('/api/public/events')
      .then((res) => res.json())
      .then((data) => {
        setEvents(data.data || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const handleEventClick = (event: Event) => {
    setSelectedEvent(event)
    setDialogOpen(true)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="pt-20"
    >
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 text-sm font-semibold rounded-full mb-4">
              {t('upcomingEvents')}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">{t('eventsTitle')}</h1>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">{t('eventsDescription')}</p>
            <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-emerald-600 mx-auto rounded-full mt-4" />
          </motion.div>

          {/* Loading */}
          {loading && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-200 dark:bg-gray-700 h-48 rounded-xl mb-4" />
                  <div className="bg-gray-200 dark:bg-gray-700 h-4 w-3/4 rounded mb-2" />
                  <div className="bg-gray-200 dark:bg-gray-700 h-3 w-1/2 rounded" />
                </div>
              ))}
            </div>
          )}

          {/* Featured Event */}
          {!loading && events.length > 0 && (() => {
            const featuredEvent = events.find((e) => e.isFeatured) || events[0]
            const featuredEventType = guessEventType(featuredEvent)
            const featuredStart = new Date(featuredEvent.startDate)
            const isUpcoming = featuredStart.getTime() > Date.now()

            return (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="group relative rounded-2xl overflow-hidden mb-10 cursor-pointer"
                onClick={() => handleEventClick(featuredEvent)}
              >
                <div className="grid lg:grid-cols-5 gap-0">
                  <div className="lg:col-span-3 relative h-[300px] lg:h-[360px] overflow-hidden">
                    <img
                      src={featuredEvent.coverImage || '/images/campus-life.png'}
                      alt={featuredEvent.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <Badge className="bg-amber-500 text-white border-0 text-xs font-bold shadow-lg shadow-amber-500/30">
                        <Star className="w-3 h-3 mr-1" /> {t('featured')}
                      </Badge>
                      <Badge className={`${eventTypeConfig[featuredEventType].bg} ${eventTypeConfig[featuredEventType].text} border-0 text-xs font-medium`}>
                        {eventTypeConfig[featuredEventType].icon} {featuredEventType}
                      </Badge>
                    </div>
                  </div>
                  <div className="lg:col-span-2 bg-gradient-to-br from-emerald-800 to-emerald-900 dark:from-emerald-900 dark:to-gray-900 p-6 lg:p-8 flex flex-col justify-center text-white">
                    <div className="flex items-start gap-4 mb-4">
                      <CalendarDateBox date={featuredStart} />
                      <div>
                        <h2 className="text-xl lg:text-2xl font-bold mb-1 group-hover:text-amber-300 transition-colors">
                          {featuredEvent.title}
                        </h2>
                        {featuredEvent.description && (
                          <p className="text-emerald-200 text-sm line-clamp-2">{featuredEvent.description}</p>
                        )}
                      </div>
                    </div>
                    <div className="space-y-2 mb-4">
                      {featuredEvent.location && (
                        <div className="flex items-center gap-2 text-emerald-200 text-sm">
                          <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" />
                          {featuredEvent.location.name}
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-emerald-200 text-sm">
                        <Clock className="w-4 h-4 text-amber-400 flex-shrink-0" />
                        {format(featuredStart, 'EEEE, MMMM dd, yyyy • h:mm a')}
                      </div>
                    </div>
                    {isUpcoming && (
                      <div className="mb-4">
                        <div className="flex items-center gap-1.5 text-emerald-300 text-xs mb-2 font-medium">
                          <Timer className="w-3.5 h-3.5" />
                          {t('startsIn')}
                        </div>
                        <CountdownTimer targetDate={featuredStart} />
                      </div>
                    )}
                    <div className="flex gap-3 mt-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); addToCalendar(featuredEvent) }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-500 text-white text-sm font-medium rounded-lg hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20"
                      >
                        <CalendarPlus className="w-4 h-4" />
                        {t('addToCalendar')}
                      </button>
                      {featuredEvent.registrationUrl && (
                        <a
                          href={featuredEvent.registrationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/10 text-white text-sm font-medium rounded-lg hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/20"
                        >
                          <ExternalLink className="w-4 h-4" />
                          {t('register')}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })()}

          {/* All Events Grid */}
          {!loading && events.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event, i) => {
                const startDate = new Date(event.startDate)
                const eventType = guessEventType(event)
                const isUpcomingEvent = startDate.getTime() > Date.now()
                const typeConf = eventTypeConfig[eventType]

                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.05, duration: 0.5 }}
                    whileHover={{ y: -6, boxShadow: '0 20px 40px -12px rgba(0,0,0,0.15)' }}
                    className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl overflow-hidden cursor-pointer group transition-all duration-300"
                    onClick={() => handleEventClick(event)}
                  >
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={event.coverImage || '/images/campus-life.png'}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute top-3 left-3">
                        <CalendarDateBox date={startDate} />
                      </div>
                      <div className="absolute top-3 right-3">
                        <Badge className={`${typeConf.bg} ${typeConf.text} border-0 text-xs font-medium shadow-sm`}>
                          {typeConf.icon} {eventType}
                        </Badge>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-2 line-clamp-2 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                        {event.title}
                      </h3>
                      <p className="text-gray-500 dark:text-gray-400 text-xs line-clamp-2 mb-3">{event.description}</p>
                      <div className="space-y-1.5 mb-3">
                        {event.location && (
                          <div className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500">
                            <MapPin className="w-3.5 h-3.5 text-amber-500" />
                            {event.location.name}
                          </div>
                        )}
                        <div className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500">
                          <Clock className="w-3.5 h-3.5 text-emerald-500" />
                          {format(startDate, 'h:mm a')}
                        </div>
                      </div>
                      {isUpcomingEvent && (
                        <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium mb-3 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-1 rounded-md w-fit">
                          <Timer className="w-3 h-3" />
                          {Math.max(0, Math.ceil((startDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)))} {t('daysAway')}
                        </div>
                      )}
                      <div className="flex items-center gap-2 pt-3 border-t border-gray-100 dark:border-gray-700">
                        <button
                          onClick={(e) => { e.stopPropagation(); addToCalendar(event) }}
                          className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors"
                        >
                          <CalendarPlus className="w-3.5 h-3.5" />
                          {t('addToCalendar')}
                        </button>
                        {event.registrationUrl && (
                          <a
                            href={event.registrationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-xs font-medium text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 transition-colors ml-auto"
                          >
                            {t('register')} <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}

          {/* Empty State */}
          {!loading && events.length === 0 && (
            <div className="text-center py-16">
              <Calendar className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400 text-lg">{t('noData')}</p>
            </div>
          )}
        </div>
      </section>

      {/* Event Detail Dialog */}
      <EventDetailDialog
        event={selectedEvent}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        allEvents={events}
      />
    </motion.div>
  )
}
