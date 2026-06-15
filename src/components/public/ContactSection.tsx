'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Send, Phone, Mail, MapPin, Loader2, CheckCircle,
  Clock, Globe, Facebook, Twitter, Instagram, Linkedin, Youtube,
  Map
} from 'lucide-react'
import { toast } from 'sonner'
import { CampusLocation } from '@/lib/types'
import { useTranslation } from '@/hooks/useTranslation'
import { useSettings } from '@/hooks/useSettings'

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

const officeHours = [
  { day: 'Sunday – Thursday', hours: '8:00 AM – 4:00 PM' },
  { day: 'Friday', hours: 'Closed' },
  { day: 'Saturday', hours: '9:00 AM – 1:00 PM' },
]

function validateForm(form: { name: string; email: string; message: string }, t: (key: import('@/hooks/useTranslation').TranslationKey) => string): FormErrors {
  const errors: FormErrors = {}
  if (!form.name.trim()) errors.name = t('nameRequired')
  if (!form.email.trim()) {
    errors.email = t('emailRequired')
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = t('emailInvalid')
  }
  if (!form.message.trim()) errors.message = t('messageRequired')
  else if (form.message.trim().length < 10) errors.message = t('messageTooShort')
  return errors
}

export function ContactSection() {

  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Set<string>>(new Set())
  const [locations, setLocations] = useState<CampusLocation[]>([])
  const { t } = useTranslation()
  const { universityName } = useSettings()

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook', color: 'hover:text-blue-600' },
    { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:text-sky-500' },
    { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:text-pink-600' },
    { icon: Linkedin, href: '#', label: 'LinkedIn', color: 'hover:text-blue-700' },
    { icon: Youtube, href: '#', label: 'YouTube', color: 'hover:text-red-600' },
  ]

  const contactCards = [
    {
      icon: Mail,
      title: t('emailUs'),
      value: 'info@alnoor.edu',
      sublabel: t('mainCampus'),
      color: 'from-emerald-500 to-emerald-700',
      iconBg: 'bg-emerald-100 dark:bg-emerald-900/50',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      icon: Phone,
      title: t('callUs'),
      value: '+964 770 123 4567',
      sublabel: 'Sun–Thu, 8AM–4PM',
      color: 'from-amber-500 to-amber-700',
      iconBg: 'bg-amber-100 dark:bg-amber-900/50',
      iconColor: 'text-amber-600 dark:text-amber-400',
    },
    {
      icon: MapPin,
      title: t('visitUs'),
      value: 'Al-Jadriya, Baghdad',
      sublabel: t('mainCampus'),
      color: 'from-sky-500 to-sky-700',
      iconBg: 'bg-sky-100 dark:bg-sky-900/50',
      iconColor: 'text-sky-600 dark:text-sky-400',
    },
  ]

  useEffect(() => {
    fetch('/api/public/campus-locations')
      .then((res) => res.json())
      .then((data) => setLocations(data.data || []))
      .catch(console.error)
  }, [])

  const handleBlur = (field: string) => {
    setTouched(prev => new Set(prev).add(field))
    setErrors(validateForm(form, t))
  }

  const handleChange = (field: string, value: string) => {
    const updated = { ...form, [field]: value }
    setForm(updated)
    if (touched.has(field)) {
      setErrors(validateForm(updated, t))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const validationErrors = validateForm(form, t)
    setErrors(validationErrors)
    setTouched(new Set(['name', 'email', 'message']))

    if (Object.keys(validationErrors).length > 0) {
      toast.error(t('fixErrors'))
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/public/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setSubmitted(true)
        setForm({ name: '', email: '', phone: '', subject: '', message: '' })
        setTouched(new Set())
        setErrors({})
        toast.success(t('messageSendSuccess'))
      } else {
        toast.error(t('messageSendFailed'))
      }
    } catch {
      toast.error(t('networkError'))
    }
    setLoading(false)
  }

  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 text-sm font-semibold rounded-full mb-4">
            {t('getInTouch')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">{t('contactUs')}</h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('contactDescription')}
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-emerald-600 to-amber-500 mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Contact Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="grid sm:grid-cols-3 gap-4 mb-10"
        >
          {contactCards.map((card, i) => (
            <motion.div
              key={card.title}
              whileHover={{ y: -4, boxShadow: '0 12px 24px -8px rgba(0,0,0,0.12)' }}
              className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm cursor-pointer transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                <div className={`${card.iconBg} p-3 rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                  <card.icon className={`w-5 h-5 ${card.iconColor}`} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{card.title}</h4>
                  <p className="text-emerald-700 dark:text-emerald-400 font-medium text-sm mt-0.5">{card.value}</p>
                  <p className="text-gray-400 dark:text-gray-500 text-xs mt-0.5">{card.sublabel}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left Column - Map + Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Map Placeholder */}
            <div className="relative rounded-2xl overflow-hidden h-56 bg-gradient-to-br from-emerald-100 to-emerald-50 dark:from-emerald-900/30 dark:to-gray-800 border border-emerald-200 dark:border-emerald-700/50">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2 shadow-lg shadow-emerald-600/30">
                    <Map className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-emerald-700 dark:text-emerald-300 font-medium text-sm">{universityName}</p>
                  <p className="text-emerald-600/70 dark:text-emerald-400/70 text-xs">Al-Jadriya, Baghdad, Iraq</p>
                </div>
              </div>
              {/* Decorative map lines */}
              <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#065f46" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
              {/* Pin marker */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <MapPin className="w-8 h-8 text-emerald-600" fill="#065f46" />
                </motion.div>
              </div>
            </div>

            {/* Contact Details Card */}
            <div className="bg-gradient-to-br from-emerald-800 to-emerald-900 dark:from-emerald-900 dark:to-gray-900 rounded-2xl p-6 text-white">
                <h3 className="text-lg font-bold mb-5 flex items-center gap-2">
                <Globe className="w-5 h-5 text-amber-400" />
                {t('contactDetails')}
              </h3>
              <div className="space-y-4">
                {locations.length > 0 ? locations.map((loc) => (
                  <div key={loc.id} className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-emerald-300 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-sm">{loc.name}</div>
                      <div className="text-emerald-200 text-xs">{loc.address}</div>
                      {loc.phone && (
                        <div className="text-emerald-200 text-xs mt-0.5">{loc.phone}</div>
                      )}
                    </div>
                  </div>
                )) : (
                  <>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-emerald-300 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-medium text-sm">{t('mainCampus')}</div>
                        <div className="text-emerald-200 text-xs">Al-Jadriya, Baghdad, Iraq</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-emerald-300 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-medium text-sm">{t('phoneLabel')}</div>
                        <div className="text-emerald-200 text-xs">+964 770 123 4567</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-emerald-300 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-medium text-sm">{t('email')}</div>
                        <div className="text-emerald-200 text-xs">info@alnoor.edu</div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Office Hours */}
              <div className="mt-6 pt-5 border-t border-emerald-700">
                <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-400" />
                  {t('officeHours')}
                </h4>
                <div className="space-y-1.5">
                  {officeHours.map((oh) => (
                    <div key={oh.day} className="flex justify-between text-xs">
                      <span className="text-emerald-200">{oh.day}</span>
                      <span className={oh.hours === 'Closed' ? 'text-red-300 font-medium' : 'text-white font-medium'}>
                        {oh.hours === 'Closed' ? t('closed') : oh.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Media Links */}
              <div className="mt-6 pt-5 border-t border-emerald-700">
                <h4 className="text-sm font-semibold mb-3">{t('followUs')}</h4>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      whileHover={{ scale: 1.2, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-emerald-200 hover:bg-white/20 transition-colors"
                      title={social.label}
                    >
                      <social.icon className="w-4 h-4" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="lg:col-span-3"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-12 border border-gray-100 dark:border-gray-700 shadow-sm text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/50 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('messageSent')}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    {t('messageSentDesc')}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-700 text-white rounded-lg font-medium hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-700/20"
                  >
                    {t('sendAnotherMessage')}
                  </motion.button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-6 lg:p-8 border border-gray-100 dark:border-gray-700 shadow-sm space-y-5"
                >
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{t('sendMessage')}</h3>
                  <p className="text-gray-400 dark:text-gray-500 text-sm mb-4">{t('requiredFields')}</p>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        {t('yourName')} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        onBlur={() => handleBlur('name')}
                        className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                          errors.name && touched.has('name')
                            ? 'border-red-300 dark:border-red-500 focus:ring-red-500 focus:border-red-500 bg-red-50/50 dark:bg-red-900/20'
                            : 'border-gray-300 dark:border-gray-600 focus:ring-emerald-500 focus:border-emerald-500'
                        } focus:ring-2 focus:outline-none`}
                        placeholder={t('yourName')}
                      />
                      {errors.name && touched.has('name') && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-500 text-xs mt-1"
                        >
                          {errors.name}
                        </motion.p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        {t('yourEmail')} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                          errors.email && touched.has('email')
                            ? 'border-red-300 dark:border-red-500 focus:ring-red-500 focus:border-red-500 bg-red-50/50 dark:bg-red-900/20'
                            : 'border-gray-300 dark:border-gray-600 focus:ring-emerald-500 focus:border-emerald-500'
                        } focus:ring-2 focus:outline-none`}
                        placeholder="your@email.com"
                      />
                      {errors.email && touched.has('email') && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-500 text-xs mt-1"
                        >
                          {errors.email}
                        </motion.p>
                      )}
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('phoneLabel')}</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="+964 770 000 0000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('subject')}</label>
                      <input
                        type="text"
                        value={form.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder={t('subject')}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      {t('message')} <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      onBlur={() => handleBlur('message')}
                      rows={5}
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm resize-none transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                        errors.message && touched.has('message')
                          ? 'border-red-300 dark:border-red-500 focus:ring-red-500 focus:border-red-500 bg-red-50/50 dark:bg-red-900/20'
                          : 'border-gray-300 dark:border-gray-600 focus:ring-emerald-500 focus:border-emerald-500'
                      } focus:ring-2 focus:outline-none`}
                      placeholder={t('message')}
                    />
                    {errors.message && touched.has('message') && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-xs mt-1"
                      >
                        {errors.message}
                      </motion.p>
                    )}
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-gradient-to-r from-emerald-700 to-emerald-600 text-white font-medium hover:from-emerald-600 hover:to-emerald-500 transition-all disabled:opacity-50 shadow-lg shadow-emerald-700/20 hover:shadow-xl hover:shadow-emerald-600/30 hover:-translate-y-0.5"
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    {t('sendMessage')}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
