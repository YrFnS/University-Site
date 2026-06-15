'use client'

import { motion, useMotionValue, useTransform } from 'framer-motion'
import { useEffect, useMemo, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight, Home } from 'lucide-react'
import { useTranslation, TranslationKey } from '@/hooks/useTranslation'

interface BreadcrumbItem {
  label: string
  href?: string
}

interface PageHeroProps {
  title: TranslationKey
  subtitle?: TranslationKey
  description?: TranslationKey
  breadcrumbs?: BreadcrumbItem[]
  gradient?: 'emerald' | 'amber' | 'mixed' | 'teal' | 'rose' | 'slate'
  badge?: TranslationKey
  icon?: React.ElementType
  children?: React.ReactNode
}

const gradientConfig = {
  emerald: {
    bg: 'from-emerald-900 via-emerald-800 to-emerald-950',
    mesh: [
      'radial-gradient(at 20% 80%, rgba(6,95,70,0.6) 0%, transparent 50%)',
      'radial-gradient(at 80% 20%, rgba(16,185,129,0.3) 0%, transparent 50%)',
      'radial-gradient(at 50% 50%, rgba(217,119,6,0.1) 0%, transparent 50%)',
    ],
    accent: 'text-emerald-400',
  },
  amber: {
    bg: 'from-amber-900 via-amber-800 to-amber-950',
    mesh: [
      'radial-gradient(at 30% 70%, rgba(217,119,6,0.6) 0%, transparent 50%)',
      'radial-gradient(at 70% 30%, rgba(245,158,11,0.3) 0%, transparent 50%)',
      'radial-gradient(at 50% 50%, rgba(6,95,70,0.15) 0%, transparent 50%)',
    ],
    accent: 'text-amber-400',
  },
  mixed: {
    bg: 'from-emerald-900 via-gray-900 to-amber-950',
    mesh: [
      'radial-gradient(at 20% 80%, rgba(6,95,70,0.5) 0%, transparent 50%)',
      'radial-gradient(at 80% 20%, rgba(217,119,6,0.4) 0%, transparent 50%)',
      'radial-gradient(at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 50%)',
    ],
    accent: 'text-amber-400',
  },
  teal: {
    bg: 'from-teal-900 via-teal-800 to-emerald-950',
    mesh: [
      'radial-gradient(at 25% 75%, rgba(20,184,166,0.5) 0%, transparent 50%)',
      'radial-gradient(at 75% 25%, rgba(6,95,70,0.4) 0%, transparent 50%)',
      'radial-gradient(at 50% 50%, rgba(217,119,6,0.1) 0%, transparent 50%)',
    ],
    accent: 'text-teal-400',
  },
  rose: {
    bg: 'from-rose-900 via-rose-800 to-gray-950',
    mesh: [
      'radial-gradient(at 20% 80%, rgba(225,29,72,0.5) 0%, transparent 50%)',
      'radial-gradient(at 80% 20%, rgba(244,63,94,0.3) 0%, transparent 50%)',
      'radial-gradient(at 50% 50%, rgba(217,119,6,0.1) 0%, transparent 50%)',
    ],
    accent: 'text-rose-400',
  },
  slate: {
    bg: 'from-gray-900 via-slate-800 to-gray-950',
    mesh: [
      'radial-gradient(at 20% 80%, rgba(100,116,139,0.4) 0%, transparent 50%)',
      'radial-gradient(at 80% 20%, rgba(6,95,70,0.3) 0%, transparent 50%)',
      'radial-gradient(at 50% 50%, rgba(217,119,6,0.1) 0%, transparent 50%)',
    ],
    accent: 'text-slate-400',
  },
}

/* Floating orbs with parallax */
function FloatingOrbs() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 20)
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 20)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  const orbs = useMemo(() => [
    { id: 1, x: '15%', y: '30%', size: 200, color: 'rgba(6,95,70,0.15)', duration: 20 },
    { id: 2, x: '80%', y: '20%', size: 150, color: 'rgba(217,119,6,0.1)', duration: 25 },
    { id: 3, x: '60%', y: '70%', size: 180, color: 'rgba(16,185,129,0.08)', duration: 22 },
  ], [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {orbs.map((orb) => (
        <motion.div
          key={orb.id}
          className="absolute rounded-full blur-3xl"
          style={{
            left: orb.x,
            top: orb.y,
            width: orb.size,
            height: orb.size,
            background: orb.color,
          }}
          animate={{
            y: [0, -20, 10, -15, 0],
            x: [0, 10, -5, 15, 0],
            scale: [1, 1.1, 0.95, 1.05, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

/* Grid pattern overlay */
function GridPattern() {
  return (
    <div className="absolute inset-0 opacity-[0.03]" style={{
      backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
      backgroundSize: '60px 60px',
    }} />
  )
}

export function PageHero({
  title,
  subtitle,
  description,
  breadcrumbs: customBreadcrumbs,
  gradient = 'mixed',
  badge,
  icon: Icon,
  children,
}: PageHeroProps) {
  const { t } = useTranslation()
  const pathname = usePathname()
  const config = gradientConfig[gradient]

  // Auto-generate breadcrumbs from pathname if not provided
  const breadcrumbs = customBreadcrumbs || [
    { label: t('home'), href: '/' },
    { label: t(title) },
  ]

  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-24 overflow-hidden">
      {/* Gradient background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${config.bg}`} />
      
      {/* Mesh gradient overlay */}
      <div 
        className="absolute inset-0" 
        style={{ background: config.mesh.join(', ') }}
      />

      {/* Grid pattern */}
      <GridPattern />

      {/* Floating orbs */}
      <FloatingOrbs />

      {/* Noise texture */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <motion.nav
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-2 text-sm text-white/50 mb-8"
        >
          {breadcrumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-2">
              {i === 0 && <Home className="w-3.5 h-3.5" />}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="hover:text-white/80 transition-colors"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white/80">{crumb.label}</span>
              )}
              {i < breadcrumbs.length - 1 && (
                <ChevronRight className="w-3 h-3 text-white/30" />
              )}
            </span>
          ))}
        </motion.nav>

        <div className="flex flex-col lg:flex-row items-start gap-8">
          <div className="flex-1">
            {/* Badge */}
            {badge && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-sm text-white text-sm font-semibold rounded-full mb-6 border border-white/10"
              >
                {Icon && <Icon className="w-4 h-4" />}
                {t(badge)}
              </motion.span>
            )}

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-4"
            >
              {subtitle && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="block text-lg sm:text-xl font-medium text-emerald-400 dark:text-emerald-300 mb-2"
                >
                  {t(subtitle)}
                </motion.span>
              )}
              {t(title)}
            </motion.h1>

            {/* Description */}
            {description && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="text-lg text-white/70 max-w-2xl leading-relaxed"
              >
                {t(description)}
              </motion.p>
            )}
          </div>

          {/* Right side content */}
          {children && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex-shrink-0"
            >
              {children}
            </motion.div>
          )}
        </div>

        {/* Bottom accent line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 h-1 bg-gradient-to-r from-emerald-500 via-amber-500 to-emerald-500 rounded-full origin-left max-w-xs"
        />
      </div>

      {/* Bottom wave separator */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 60L48 52C96 44 192 28 288 22C384 16 480 20 576 28C672 36 768 48 864 50C960 52 1056 44 1152 36C1248 28 1344 20 1392 16L1440 12V60H1392C1344 60 1248 60 1152 60C1056 60 960 60 864 60C768 60 672 60 576 60C480 60 384 60 288 60C192 60 96 60 48 60H0Z"
            className="fill-white dark:fill-gray-950"
          />
        </svg>
      </div>
    </section>
  )
}
