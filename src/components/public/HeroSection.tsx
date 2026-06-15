'use client'

import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import { motion, AnimatePresence, useMotionValue } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play, ChevronDown } from 'lucide-react'
import { HeroSlide } from '@/lib/types'
import { useTranslation } from '@/hooks/useTranslation'

interface HeroSectionProps {
  slides: HeroSlide[]
}

/* Floating geometric shapes with parallax */
function FloatingShapes() {
  const shapes = useMemo(() => [
    { id: 1, type: 'circle', x: '10%', y: '20%', size: 60, duration: 18, delay: 0, color: 'rgba(6,95,70,0.08)' },
    { id: 2, type: 'square', x: '85%', y: '15%', size: 40, duration: 22, delay: 2, color: 'rgba(217,119,6,0.06)' },
    { id: 3, type: 'triangle', x: '75%', y: '70%', size: 50, duration: 20, delay: 1, color: 'rgba(6,95,70,0.06)' },
    { id: 4, type: 'circle', x: '25%', y: '75%', size: 35, duration: 25, delay: 3, color: 'rgba(217,119,6,0.05)' },
    { id: 5, type: 'diamond', x: '60%', y: '30%', size: 45, duration: 19, delay: 0.5, color: 'rgba(255,255,255,0.04)' },
    { id: 6, type: 'circle', x: '90%', y: '50%', size: 25, duration: 23, delay: 4, color: 'rgba(6,95,70,0.07)' },
    { id: 7, type: 'square', x: '5%', y: '55%', size: 30, duration: 21, delay: 1.5, color: 'rgba(217,119,6,0.05)' },
  ], [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className="absolute"
          style={{ left: shape.x, top: shape.y }}
          animate={{
            y: [0, -20, 10, -15, 0],
            x: [0, 10, -5, 15, 0],
            rotate: [0, 90, 180, 270, 360],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            delay: shape.delay,
            ease: 'easeInOut',
          }}
        >
          {shape.type === 'circle' && (
            <div
              className="rounded-full border-2"
              style={{
                width: shape.size,
                height: shape.size,
                borderColor: shape.color,
                borderWidth: 2,
              }}
            />
          )}
          {shape.type === 'square' && (
            <div
              className="rounded-sm border-2"
              style={{
                width: shape.size,
                height: shape.size,
                borderColor: shape.color,
                borderWidth: 2,
                transform: 'rotate(45deg)',
              }}
            />
          )}
          {shape.type === 'triangle' && (
            <div
              style={{
                width: 0,
                height: 0,
                borderLeft: `${shape.size / 2}px solid transparent`,
                borderRight: `${shape.size / 2}px solid transparent`,
                borderBottom: `${shape.size}px solid ${shape.color}`,
              }}
            />
          )}
          {shape.type === 'diamond' && (
            <div
              className="rounded-sm border-2 rotate-45"
              style={{
                width: shape.size,
                height: shape.size,
                borderColor: shape.color,
                borderWidth: 2,
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  )
}

/* Mouse-responsive particle field */
function ParticleField() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 30)
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 30)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  const particles = useMemo(() =>
    Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.3 + 0.1,
      parallaxFactor: Math.random() * 0.5 + 0.5,
    })),
  [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[2]">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white/60"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            x: mouseX.get() * p.parallaxFactor,
            y: mouseY.get() * p.parallaxFactor,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, p.id % 2 === 0 ? 15 : -15, 0],
            opacity: [p.opacity, p.opacity * 1.5, p.opacity],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

/* Animated gradient overlay */
function AnimatedGradientOverlay() {
  return (
    <motion.div
      className="absolute inset-0 z-[3]"
      animate={{
        background: [
          'linear-gradient(135deg, rgba(6,95,70,0.85) 0%, rgba(0,0,0,0.6) 40%, rgba(217,119,6,0.15) 100%)',
          'linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(6,95,70,0.5) 40%, rgba(217,119,6,0.25) 100%)',
          'linear-gradient(135deg, rgba(6,95,70,0.75) 0%, rgba(217,119,6,0.15) 40%, rgba(0,0,0,0.7) 100%)',
          'linear-gradient(135deg, rgba(6,95,70,0.85) 0%, rgba(0,0,0,0.6) 40%, rgba(217,119,6,0.15) 100%)',
        ],
      }}
      transition={{
        duration: 12,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  )
}

export function HeroSection({ slides }: HeroSectionProps) {
  const [current, setCurrent] = useState(0)
  const [videoPlayedForSlide, setVideoPlayedForSlide] = useState(-1)
  const videoRef = useRef<HTMLVideoElement>(null)
  const { t } = useTranslation()

  const isVideoPlaying = videoPlayedForSlide === current
  const showVideoOverlay = videoPlayedForSlide !== current

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length)
  }, [slides.length])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
  }, [slides.length])

  useEffect(() => {
    if (slides.length <= 1) return
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next, slides.length])

  // Preload adjacent slide images for instant transitions
  useEffect(() => {
    if (slides.length <= 1) return
    const nextIndex = (current + 1) % slides.length
    const prevIndex = (current - 1 + slides.length) % slides.length
    const imagesToPreload = [nextIndex, prevIndex]
      .map((i) => slides[i]?.backgroundImage)
      .filter(Boolean) as string[]

    imagesToPreload.forEach((src) => {
      const img = new Image()
      img.src = src
    })
  }, [current, slides])

  // Reset video when slide changes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0
      videoRef.current.play().catch(() => {
        // Autoplay might be blocked
      })
    }
  }, [current])

  if (!slides.length) {
    return (
      <section className="relative h-screen flex items-center justify-center bg-emerald-900 dark:bg-gray-900">
        <h1 className="text-4xl md:text-6xl font-bold text-white">{t('welcome')}</h1>
      </section>
    )
  }

  const slide = slides[current]

  const handlePlayVideo = () => {
    if (slide.videoUrl && videoRef.current) {
      setVideoPlayedForSlide(current)
      videoRef.current.play()
    }
  }

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Floating Geometric Shapes */}
      <FloatingShapes />

      {/* Mouse-Responsive Particle Field */}
      <ParticleField />

      {/* Background - Crossfade transition to prevent white flash */}
      <AnimatePresence initial={false}>
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          {slide.videoUrl ? (
            <div className="absolute inset-0">
              <video
                ref={videoRef}
                autoPlay={isVideoPlaying}
                muted={!isVideoPlaying}
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              >
                <source src={slide.videoUrl} type="video/mp4" />
              </video>

              {showVideoOverlay && !isVideoPlaying && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8, type: 'spring', stiffness: 200 }}
                  onClick={handlePlayVideo}
                  className="absolute inset-0 flex items-center justify-center z-10 group"
                >
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-amber-500/30 animate-ping" />
                    <div className="relative w-20 h-20 rounded-full bg-amber-600/90 backdrop-blur-sm flex items-center justify-center shadow-2xl shadow-amber-600/30 group-hover:bg-amber-500 transition-all group-hover:scale-110">
                      <Play className="w-8 h-8 text-white ml-1" fill="white" />
                    </div>
                  </div>
                </motion.button>
              )}
            </div>
          ) : (
            <motion.div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${slide.backgroundImage || '/images/hero-1.png'})`,
              }}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 6, ease: 'easeOut' }}
            />
          )}
          {/* Animated gradient overlay */}
          <AnimatedGradientOverlay />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <AnimatePresence initial={false}>
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
              className="max-w-2xl"
            >
              {slide.subtitle && (
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                  className="inline-block px-4 py-1.5 bg-gradient-to-r from-amber-600 to-amber-500 text-white text-sm font-semibold rounded-full mb-4 shadow-lg shadow-amber-600/25"
                >
                  {slide.subtitle}
                </motion.span>
              )}
              <motion.h1
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                {slide.title}
              </motion.h1>
              {slide.description && (
                <motion.p
                  className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                >
                  {slide.description}
                </motion.p>
              )}
              <motion.div
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
              >
                {slide.ctaText && (
                  <a
                    href={slide.ctaUrl || '#'}
                    className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-700 to-emerald-600 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-emerald-500 transition-all duration-300 shadow-lg shadow-emerald-900/30 hover:shadow-xl hover:shadow-emerald-700/30 hover:-translate-y-0.5"
                  >
                    {slide.ctaText}
                    <svg
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                )}
                <a
                  href="#about"
                  className="group inline-flex items-center gap-2 px-8 py-4 border-2 border-white/25 text-white font-semibold rounded-xl hover:bg-white/10 hover:border-white/40 transition-all duration-300 hover:-translate-y-0.5 backdrop-blur-sm"
                >
                  {t('learnMore')}
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-y-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </a>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <motion.button
            onClick={prev}
            whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.2)' }}
            whileTap={{ scale: 0.9 }}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 backdrop-blur-sm text-white border border-white/10 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>
          <motion.button
            onClick={next}
            whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.2)' }}
            whileTap={{ scale: 0.9 }}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 backdrop-blur-sm text-white border border-white/10 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>
        </>
      )}

      {/* Dots + Slide Counter */}
      {slides.length > 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4">
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setCurrent(i)
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current
                    ? 'bg-amber-500 w-8 shadow-md shadow-amber-500/30'
                    : 'bg-white/30 hover:bg-white/50 w-2'
                }`}
              />
            ))}
          </div>
          {/* Slide Counter */}
          <div className="text-white/60 text-sm font-medium bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
            <span className="text-white font-bold">{current + 1}</span>
            <span className="mx-1">/</span>
            <span>{slides.length}</span>
          </div>
        </div>
      )}

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 right-8 z-20 hidden md:flex flex-col items-center gap-2 cursor-pointer group"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-white/50 text-xs font-medium group-hover:text-white/80 transition-colors">{t('scroll')}</span>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1.5 group-hover:border-white/50 transition-colors">
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-3 bg-amber-400/80 rounded-full"
          />
        </div>
        <ChevronDown className="w-4 h-4 text-white/40 group-hover:text-white/70 transition-colors" />
      </motion.div>
    </section>
  )
}
