'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { useAppStore } from '@/stores/app-store'
import { useNotificationStore } from '@/stores/notification-store'
import { AdminSidebar } from '@/components/admin/AdminSidebar'
import { AdminTopBar } from '@/components/admin/AdminTopBar'
import { AdminAuthGuard } from '@/components/admin/AdminAuthGuard'

const demoNotifications: Array<Omit<import('@/stores/notification-store').Notification, 'id' | 'timestamp' | 'read'>> = [
  {
    type: 'success',
    title: 'Welcome back, Admin!',
    message: 'Your university dashboard is ready. Here\'s a quick overview of what\'s new today.',
  },
  {
    type: 'info',
    title: 'New Feature: SEO Management',
    message: 'You can now manage meta tags and SEO settings for each page.',
  },
  {
    type: 'warning',
    title: 'Review Contact Messages',
    message: 'You have unread contact submissions that may need your attention.',
  },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const sidebarOpen = useAppStore((s) => s.sidebarOpen)
  const addNotification = useNotificationStore((s) => s.addNotification)
  const notifications = useNotificationStore((s) => s.notifications)
  const initialized = useRef(false)
  const pathname = usePathname()

  const isLoginPage = pathname === '/admin/login'

  useEffect(() => {
    if (!initialized.current && !isLoginPage) {
      initialized.current = true
      demoNotifications.forEach((notif, i) => {
        setTimeout(() => addNotification(notif), i * 300)
      })
    }
  }, [addNotification, isLoginPage])

  useEffect(() => {
    if (isLoginPage) return

    const checkContactSubmissions = async () => {
      try {
        const res = await fetch('/api/admin/notifications')
        if (res.ok) {
          const data = await res.json()
          if (data.unreadContacts > 0) {
            const hasContactNotif = notifications.some(
              (n) => n.link === 'contact-submissions' && !n.read
            )
            if (!hasContactNotif) {
              addNotification({
                type: 'warning',
                title: `${data.unreadContacts} Unread Message${data.unreadContacts > 1 ? 's' : ''}`,
                message: 'You have new contact submissions waiting for review.',
                link: 'contact-submissions',
              })
            }
          }
        }
      } catch {}
    }
    checkContactSubmissions()
    const interval = setInterval(checkContactSubmissions, 60000)
    return () => clearInterval(interval)
  }, [addNotification, notifications, isLoginPage])

  return (
    <AdminAuthGuard>
      {isLoginPage ? (
        children
      ) : (
        <div className="min-h-screen flex bg-gray-50 dark:bg-gray-950">
          <AdminSidebar />
          <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-16'}`}>
            <AdminTopBar />
            <main className="flex-1">{children}</main>
          </div>
        </div>
      )}
    </AdminAuthGuard>
  )
}
