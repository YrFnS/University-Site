'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Partner } from '@/lib/types'
import { useAppStore } from '@/stores/app-store'
import { useTranslation } from '@/hooks/useTranslation'

export function PartnersSection() {
  const [partners, setPartners] = useState<Partner[]>([])

  const rtl = useAppStore((s) => s.rtl)
  const { t } = useTranslation()

  useEffect(() => {
    fetch('/api/public/partners')
      .then((res) => res.json())
      .then((data) => setPartners(data.data || []))
      .catch(console.error)
  }, [])

  if (!partners.length) return null

  // Duplicate partners multiple times for seamless infinite scroll
  const duplicatedPartners = [...partners, ...partners, ...partners, ...partners]

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">{t('ourPartners')}</h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm">{t('partnersDescription')}</p>
        </motion.div>
      </div>

      {/* Auto-scrolling marquee */}
      <div className="relative">
        {/* Gradient overlays for fade effect */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-gray-50 dark:from-gray-900 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-gray-50 dark:from-gray-900 to-transparent z-10 pointer-events-none" />

        <div
          className={`flex ${rtl ? 'animate-marquee-rtl' : 'animate-marquee-ltr'} hover:[animation-play-state:paused]`}
          style={{ width: 'max-content' }}
        >
          {duplicatedPartners.map((partner, i) => (
            <div
              key={`${partner.id}-${i}`}
              className="shrink-0 mx-4 md:mx-6 group"
            >
              <div className="w-36 h-20 md:w-44 md:h-24 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center p-4 grayscale group-hover:grayscale-0 hover:shadow-md transition-all duration-300 cursor-pointer">
                <span className="text-gray-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 font-bold text-sm transition-colors">
                  {partner.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CSS for marquee animation */}
      <style jsx>{`
        @keyframes marquee-ltr {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-25%);
          }
        }
        @keyframes marquee-rtl {
          0% {
            transform: translateX(-25%);
          }
          100% {
            transform: translateX(0);
          }
        }
        .animate-marquee-ltr {
          animation: marquee-ltr 40s linear infinite;
        }
        .animate-marquee-rtl {
          animation: marquee-rtl 40s linear infinite;
        }
      `}</style>
    </section>
  )
}
