'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useTranslation } from '@/hooks/useTranslation'

export function BackToTop() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const { t } = useTranslation()

  return (
    <motion.button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 left-6 z-50 bg-emerald-800 dark:bg-emerald-700 text-white p-3 rounded-full shadow-lg hover:bg-emerald-700 dark:hover:bg-emerald-600 transition-colors group"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      title={t('backToTop')}
    >
      <ArrowUp className="w-5 h-5" />
    </motion.button>
  )
}
