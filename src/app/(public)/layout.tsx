'use client'

import { useEffect, useState } from 'react'
import { Navbar } from '@/components/public/Navbar'
import { Footer } from '@/components/public/Footer'
import { AnnouncementBanner } from '@/components/public/AnnouncementBanner'
import { BackToTop } from '@/components/public/BackToTop'
import { useAppStore } from '@/stores/app-store'
import { Announcement } from '@/lib/types'

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const setLanguage = useAppStore((s) => s.setLanguage)
  const [announcements, setAnnouncements] = useState<Announcement[]>([])

  // Initialize language from cookie on mount
  useEffect(() => {
    const cookieLang = document.cookie
      .split('; ')
      .find((row) => row.startsWith('lang='))
      ?.split('=')[1]
    if (cookieLang === 'ar' || cookieLang === 'en') {
      setLanguage(cookieLang)
    }
  }, [setLanguage])

  // Fetch announcements for banner
  useEffect(() => {
    fetch('/api/public/home')
      .then((res) => res.json())
      .then((data) => setAnnouncements(data.announcements || []))
      .catch(() => {})
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBanner announcements={announcements} />
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer />
      <BackToTop />
    </div>
  )
}
