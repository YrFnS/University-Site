'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Globe, ChevronDown } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAppStore } from '@/stores/app-store'
import { useTranslation } from '@/hooks/useTranslation'
import { useSettings } from '@/hooks/useSettings'
import { ThemeToggle } from '@/components/theme-toggle'

interface NavLink {
  label: string
  href: string
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const moreRef = useRef<HTMLDivElement>(null)
  const language = useAppStore((s) => s.language)
  const rtl = useAppStore((s) => s.rtl)
  const setLanguage = useAppStore((s) => s.setLanguage)
  const pathname = usePathname()
  const { t } = useTranslation()
  const { universityName, settings } = useSettings()

  const mainLinks: NavLink[] = [
    { label: t('home'), href: '/' },
    { label: t('about'), href: '/about' },
    { label: t('faculties'), href: '/faculties' },
    { label: t('programs'), href: '/programs' },
    { label: t('admissions'), href: '/admissions' },
  ]

  const moreLinks: NavLink[] = [
    { label: t('research'), href: '/research' },
    { label: t('staff'), href: '/staff' },
    { label: t('news'), href: '/news' },
    { label: t('events'), href: '/events' },
    { label: t('careers'), href: '/careers' },
    { label: t('contact'), href: '/contact' },
  ]

  const allNavLinks = [...mainLinks.slice(1), ...moreLinks]

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close more dropdown when clicking outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const handleLinkClick = () => {
    setMobileOpen(false)
    setMoreOpen(false)
  }

  // Check if any "more" link is active
  const isMoreActive = moreLinks.some((link) => pathname === link.href)

  const renderNavLink = (link: NavLink) => {
    const isActive = pathname === link.href
    return (
      <Link
        key={link.href}
        href={link.href}
        onClick={handleLinkClick}
        className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
          isActive
            ? scrolled
              ? 'text-emerald-800 dark:text-emerald-400'
              : 'text-white'
            : scrolled
              ? 'text-gray-700 dark:text-gray-200 hover:text-emerald-800 dark:hover:text-emerald-400'
              : 'text-white/90 hover:text-white'
        }`}
      >
        {link.label}
        {isActive && (
          <motion.div
            layoutId="navActiveIndicator"
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-amber-500 rounded-full"
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          />
        )}
      </Link>
    )
  }

  const renderMobileLink = (link: NavLink) => {
    const isActive = pathname === link.href
    return (
      <Link
        key={link.href}
        href={link.href}
        onClick={handleLinkClick}
        className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
          isActive
          ? 'text-emerald-800 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 border-l-2 border-emerald-600'
          : 'text-gray-700 dark:text-gray-200 hover:text-emerald-800 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-gray-800'
        }`}
      >
        {link.label}
      </Link>
    )
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3" onClick={handleLinkClick}>
            <div className="w-10 h-10 rounded-full bg-emerald-800 flex items-center justify-center ring-2 ring-emerald-600/30">
              <span className="text-white font-bold text-lg">{universityName.charAt(0)}</span>
            </div>
            <span
              className={`font-bold text-lg transition-colors hidden sm:inline ${
                scrolled ? 'text-emerald-900 dark:text-white' : 'text-white'
              }`}
            >
              {universityName}
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {mainLinks.map((link) => renderNavLink(link))}
            {/* More dropdown */}
            <div ref={moreRef} className="relative">
              <button
                onClick={() => setMoreOpen(!moreOpen)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isMoreActive
                    ? scrolled
                      ? 'text-emerald-800 dark:text-emerald-400'
                      : 'text-white'
                    : scrolled
                      ? 'text-gray-700 dark:text-gray-200 hover:text-emerald-800 dark:hover:text-emerald-400'
                      : 'text-white/90 hover:text-white'
                }`}
              >
                {t('more')}
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className={`absolute top-full mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-2 z-50 ${
                      rtl ? 'left-0' : 'right-0'
                    }`}
                  >
                    {moreLinks.map((link) => {
                      const isActive = pathname === link.href
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => { handleLinkClick(); setMoreOpen(false) }}
                          className={`block px-4 py-2.5 text-sm transition-colors ${
                            isActive
                              ? 'text-emerald-800 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30'
                              : 'text-gray-700 dark:text-gray-200 hover:text-emerald-800 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-gray-700'
                          }`}
                        >
                          {link.label}
                        </Link>
                      )
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right side */}
          <div className={`flex items-center gap-2 ${rtl ? 'flex-row-reverse' : ''}`}>
            {/* Dark Mode Toggle */}
            <ThemeToggle scrolled={scrolled} />

            {/* Language Switcher */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                scrolled
                  ? 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  : 'text-white/80 hover:bg-white/10'
              }`}
            >
              <Globe className="w-4 h-4" />
              {language === 'en' ? 'AR' : 'EN'}
            </button>

            {/* Apply Button */}
            <Link
              href="/admissions"
              onClick={handleLinkClick}
              className="hidden sm:inline-flex items-center px-5 py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 text-white rounded-lg text-sm font-semibold hover:from-amber-500 hover:to-amber-400 transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-amber-500/25 hover:-translate-y-0.5"
            >
              {t('applyNow')}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                scrolled ? 'text-gray-700 dark:text-gray-200' : 'text-white'
              }`}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-700 shadow-lg"
          >
            <div className="px-4 py-3 space-y-1 max-h-[70vh] overflow-y-auto">
              {allNavLinks.map((link) => renderMobileLink(link))}
              <Link
                href="/admissions"
                onClick={handleLinkClick}
                className="block px-3 py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 text-white rounded-lg text-sm font-semibold text-center mt-2"
              >
                {t('applyNow')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
