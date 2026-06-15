'use client'

import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import { Testimonial } from '@/lib/types'
import { useTranslation } from '@/hooks/useTranslation'

export function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [current, setCurrent] = useState(0)

  const { t } = useTranslation()

  useEffect(() => {
    fetch('/api/public/testimonials')
      .then((res) => res.json())
      .then((data) => setTestimonials(data.data || []))
      .catch(console.error)
  }, [])

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }, [testimonials.length])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }, [testimonials.length])

  useEffect(() => {
    if (testimonials.length <= 1) return
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next, testimonials.length])

  if (!testimonials.length) return null

  const tItem = testimonials[current]

  return (
    <section className="py-20 bg-emerald-800 dark:bg-gray-900 relative overflow-hidden">
      {/* Decorative background pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '30px 30px',
        }}
      />

      {/* Decorative floating shapes */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
        className="absolute -top-20 -left-20 w-60 h-60 rounded-full bg-emerald-700/20 blur-3xl"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.4 }}
        className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-4 py-1.5 bg-emerald-700/50 text-emerald-200 text-sm font-semibold rounded-full mb-4">
            {t('testimonials')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{t('whatOurAlumniSay')}</h2>
          <div className="w-20 h-1 bg-emerald-400 mx-auto rounded-full mb-12" />
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tItem.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 sm:p-12"
          >
            <Quote className="w-10 h-10 text-emerald-400 mx-auto mb-6" />
            <p className="text-lg sm:text-xl text-white/90 leading-relaxed mb-8 italic">
              &ldquo;{tItem.content}&rdquo;
            </p>

            <div className="flex justify-center gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${i < tItem.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-400'}`}
                />
              ))}
            </div>

            <div className="flex items-center justify-center gap-4">
              <div className="w-14 h-14 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold text-lg border-2 border-emerald-400">
                {tItem.name.charAt(0)}
              </div>
              <div className="text-left">
                <div className="font-semibold text-white">{tItem.name}</div>
                {tItem.position && <div className="text-emerald-200 text-sm">{tItem.position}</div>}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {testimonials.length > 1 && (
          <div className="flex justify-center gap-3 mt-8">
            <button
              onClick={prev}
              className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-emerald-400 w-6' : 'bg-white/30'}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
