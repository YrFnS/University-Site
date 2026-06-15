'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin, Send, ArrowUp, Loader2 } from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { toast } from 'sonner'
import { useTranslation } from '@/hooks/useTranslation'
import { useSettings } from '@/hooks/useSettings'

export function Footer() {
  const [footerEmail, setFooterEmail] = useState('')
  const [footerLoading, setFooterLoading] = useState(false)
  const language = useAppStore((s) => s.language)
  const { t } = useTranslation()
  const { universityName, tagline, settings } = useSettings()

  const quickLinks = [
    { label: t('aboutUsLink'), href: '/about' },
    { label: t('facultiesLink'), href: '/faculties' },
    { label: t('programsLink'), href: '/programs' },
    { label: t('admissionsLink'), href: '/admissions' },
    { label: t('researchLink'), href: '/research' },
  ]

  const resourceLinks = [
    { label: t('staffDirectory'), href: '/staff' },
    { label: t('careerOpportunities'), href: '/careers' },
    { label: t('newsMedia'), href: '/news' },
    { label: t('eventsLink'), href: '/events' },
    { label: t('contactUsLink'), href: '/contact' },
  ]

  const studentLinks = [
    { label: t('studentPortal'), href: '#' },
    { label: t('library'), href: '#' },
    { label: t('alumniNetwork'), href: '#' },
    { label: t('academicCalendar'), href: '#' },
    { label: t('studentHandbook'), href: '#' },
  ]

  const socialLinks = [
    { icon: Facebook, href: settings.social_facebook || '#', label: 'Facebook', color: 'hover:bg-blue-600' },
    { icon: Twitter, href: settings.social_twitter || '#', label: 'Twitter', color: 'hover:bg-sky-500' },
    { icon: Instagram, href: settings.social_instagram || '#', label: 'Instagram', color: 'hover:bg-pink-600' },
    { icon: Linkedin, href: settings.social_linkedin || '#', label: 'LinkedIn', color: 'hover:bg-blue-700' },
    { icon: Youtube, href: settings.social_youtube || '#', label: 'YouTube', color: 'hover:bg-red-600' },
  ]

  const handleFooterSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(footerEmail)) {
      toast.error(t('newsletterInvalidEmail'))
      return
    }
    setFooterLoading(true)
    try {
      const res = await fetch('/api/public/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: footerEmail }),
      })
      if (res.ok) {
        toast.success(t('newsletterSuccess'))
        setFooterEmail('')
      } else {
        toast.error(t('newsletterError'))
      }
    } catch {
      toast.error(t('newsletterError'))
    }
    setFooterLoading(false)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300">
      {/* Gradient top border */}
      <div className="h-1 bg-gradient-to-r from-emerald-600 via-amber-500 to-emerald-600" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-6">
          {/* University Info */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-lg shadow-emerald-900/30">
                <span className="text-white font-bold text-lg">{universityName.charAt(0)}</span>
              </div>
              <div>
                <h3 className="font-bold text-white text-lg">{universityName}</h3>
              </div>
            </div>
            <p className="text-gray-400 dark:text-gray-500 text-sm mb-5 max-w-sm leading-relaxed">{tagline}</p>

            {/* Contact Info */}
            <div className="space-y-2.5 mb-6">
              {settings.contact_email && (
                <a href={`mailto:${settings.contact_email}`} className="flex items-center gap-2.5 text-sm text-gray-400 dark:text-gray-500 hover:text-amber-400 transition-colors group">
                  <Mail className="w-4 h-4 shrink-0 group-hover:scale-110 transition-transform" />
                  {settings.contact_email}
                </a>
              )}
              {settings.contact_phone && (
                <a href={`tel:${settings.contact_phone}`} className="flex items-center gap-2.5 text-sm text-gray-400 dark:text-gray-500 hover:text-amber-400 transition-colors group">
                  <Phone className="w-4 h-4 shrink-0 group-hover:scale-110 transition-transform" />
                  {settings.contact_phone}
                </a>
              )}
              {settings.university_address && (
                <div className="flex items-start gap-2.5 text-sm text-gray-400 dark:text-gray-500">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{settings.university_address}</span>
                </div>
              )}
            </div>

            {/* Social Links */}
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-9 h-9 rounded-lg bg-gray-800 dark:bg-gray-800 border border-gray-700/50 dark:border-gray-700 flex items-center justify-center ${social.color} transition-all duration-300`}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">{t('quickLinks')}</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 dark:text-gray-500 hover:text-amber-400 hover:pl-1 transition-all duration-200 inline-block">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">{t('campus')}</h4>
            <ul className="space-y-2.5">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 dark:text-gray-500 hover:text-amber-400 hover:pl-1 transition-all duration-200 inline-block">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Student Links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">{t('students')}</h4>
            <ul className="space-y-2.5">
              {studentLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-gray-400 dark:text-gray-500 hover:text-amber-400 hover:pl-1 transition-all duration-200 inline-block">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Mini-Form */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">{t('newsletter')}</h4>
            <p className="text-gray-400 dark:text-gray-500 text-sm mb-3">{t('newsletterDescription')}</p>
            <form onSubmit={handleFooterSubscribe} className="space-y-2">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="email"
                  value={footerEmail}
                  onChange={(e) => setFooterEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-gray-800 dark:bg-gray-800 border border-gray-700 dark:border-gray-600 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 text-sm transition-all"
                />
              </div>
              <motion.button
                type="submit"
                disabled={footerLoading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-medium text-sm transition-colors disabled:opacity-50 shadow-md shadow-amber-600/20"
              >
                {footerLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                {t('subscribe')}
              </motion.button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 dark:text-gray-600 text-xs">
            © {new Date().getFullYear()} {universityName}. {t('copyright')}.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-xs text-gray-500 dark:text-gray-600 hover:text-amber-400 transition-colors">{t('privacy')}</a>
            <span className="text-gray-700 dark:text-gray-800">·</span>
            <a href="#" className="text-xs text-gray-500 dark:text-gray-600 hover:text-amber-400 transition-colors">{t('terms')}</a>
            <span className="text-gray-700 dark:text-gray-800">·</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-600 hover:text-emerald-400 transition-colors group cursor-pointer"
            >
              <ArrowUp className="w-3 h-3 group-hover:-translate-y-0.5 transition-transform" />
              {t('backToTop')}
            </button>
            <span className="text-gray-700 dark:text-gray-800">·</span>
            <Link
              href="/admin/dashboard"
              className="text-xs text-gray-600 dark:text-gray-700 hover:text-gray-400 dark:hover:text-gray-500 transition-colors"
            >
              {t('admin')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
