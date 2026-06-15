'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send, Loader2, Sparkles, CheckCircle } from 'lucide-react'
import { toast } from 'sonner'
import { useTranslation } from '@/hooks/useTranslation'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [subscribed, setSubscribed] = useState(false)

  const { t } = useTranslation()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      toast.error(t('newsletterInvalidEmail'))
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/public/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      if (res.ok) {
        toast.success(t('newsletterSuccess'))
        setEmail('')
        setSubscribed(true)
      } else {
        const data = await res.json()
        toast.error(data.error || t('newsletterError'))
      }
    } catch {
      toast.error(t('newsletterError'))
    }
    setLoading(false)
  }

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Emerald gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-950 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950" />

      {/* Decorative dot pattern */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)`,
        backgroundSize: '24px 24px',
      }} />

      {/* Decorative floating shapes */}
      <motion.div
        animate={{ y: [-15, 15, -15], rotate: [0, 5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-12 left-[10%] w-20 h-20 rounded-full bg-amber-500/10 blur-xl"
      />
      <motion.div
        animate={{ y: [10, -20, 10], rotate: [0, -5, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-16 right-[15%] w-32 h-32 rounded-full bg-emerald-400/10 blur-xl"
      />
      <motion.div
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 right-[8%] w-16 h-16 rounded-full bg-amber-400/8 blur-lg"
      />

      {/* Diagonal decorative lines */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-white to-transparent" />
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-white to-transparent" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-white to-transparent" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Icon badge */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }} viewport={{ once: true }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-400/30 mb-6"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-amber-300 text-sm font-medium">{t('newsletter')}</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            {t('newsletterTitle')}
          </h2>
          <p className="text-emerald-100/80 text-lg sm:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
            {t('newsletterSubtitle')}
          </p>
        </motion.div>

        {/* Email Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {subscribed ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center gap-3 py-4"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-400/20 border border-emerald-400/30 flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-emerald-300" />
              </div>
              <p className="text-emerald-200 text-lg font-medium">{t('newsletterSuccess')}</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-400/50" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('newsletterPlaceholder')}
                  required
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-400/50 text-sm sm:text-base backdrop-blur-sm transition-all"
                />
              </div>
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-semibold shadow-lg shadow-amber-600/25 hover:shadow-amber-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
                {t('subscribe')}
              </motion.button>
            </form>
          )}
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-6 flex items-center justify-center gap-2"
        >
          <div className="flex -space-x-2">
            {[
              'bg-emerald-400',
              'bg-amber-400',
              'bg-teal-400',
              'bg-yellow-400',
            ].map((bg, i) => (
              <div
                key={i}
                className={`w-7 h-7 rounded-full ${bg} border-2 border-emerald-900 flex items-center justify-center`}
              >
                <span className="text-[10px] font-bold text-white">
                  {['A', 'M', 'S', 'K'][i]}
                </span>
              </div>
            ))}
          </div>
          <p className="text-emerald-200/60 text-sm">{t('newsletterSocialProof')}</p>
        </motion.div>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          {[
            { icon: '📬', text: t('weeklyUpdates') },
            { icon: '🎓', text: t('academicNews') },
            { icon: '📅', text: t('eventAlerts') },
            { icon: '🏆', text: t('achievements') },
          ].map((pill, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-emerald-200/70 text-xs"
            >
              <span>{pill.icon}</span>
              {pill.text}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
