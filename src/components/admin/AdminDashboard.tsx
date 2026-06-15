'use client'

import { useEffect, useRef } from 'react'
import { useAppStore } from '@/stores/app-store'
import { useNotificationStore } from '@/stores/notification-store'
import { AdminSidebar } from './AdminSidebar'
import { AdminTopBar } from './AdminTopBar'
import { AdminDashboardHome } from './AdminDashboardHome'
import CrudPage from './CrudPage'
import AdminSettings from './AdminSettings'
import AdminContactSubmissionsPage from './AdminContactSubmissions'
import AdminMediaPage from './AdminMedia'
import AdminSEO from './AdminSEO'
import AdminAuditLog from './AdminAuditLog'
import {
  AdminFaculties,
  AdminDepartments,
  AdminPrograms,
  AdminStaff,
  AdminNews,
  AdminEvents,
  AdminAnnouncements,
  AdminTestimonials,
  AdminPartners,
  AdminCareers,
  AdminResearch,
  AdminForms,
  AdminHeroSlides,
  AdminStatistics,
  AdminMenus,
  AdminPages,
  AdminUsers,
} from './AdminCrudPages'

// Sample demo notifications
const demoNotifications: Array<Omit<import('@/stores/notification-store').Notification, 'id' | 'timestamp' | 'read'>> = [
  {
    type: 'success',
    title: 'Welcome back, Admin!',
    message: 'Your university dashboard is ready. Here\'s a quick overview of what\'s new today.',
  },
  {
    type: 'info',
    title: 'New Feature: SEO Management',
    message: 'You can now manage meta tags and SEO settings for each page. Check it out in the SEO section.',
    link: 'seo',
  },
  {
    type: 'warning',
    title: 'Review Contact Messages',
    message: 'You have unread contact submissions that may need your attention.',
    link: 'contact-submissions',
  },
  {
    type: 'info',
    title: 'System Update Available',
    message: 'A new version of the CMS is available with performance improvements and bug fixes.',
  },
  {
    type: 'success',
    title: 'Backup Completed',
    message: 'Your database backup has been completed successfully. Next backup scheduled for tomorrow.',
  },
  {
    type: 'info',
    title: 'Tip: Use Bulk Actions',
    message: 'Select multiple items in data tables to perform bulk delete or export operations.',
  },
]

export function AdminDashboard() {
  const currentAdminPage = useAppStore((s) => s.currentAdminPage)
  const sidebarOpen = useAppStore((s) => s.sidebarOpen)
  const addNotification = useNotificationStore((s) => s.addNotification)
  const notifications = useNotificationStore((s) => s.notifications)
  const initialized = useRef(false)

  // Add demo notifications on first mount
  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true
      // Add demo notifications with slight delays for staggered feel
      demoNotifications.forEach((notif, i) => {
        setTimeout(() => {
          addNotification(notif)
        }, i * 300)
      })
    }
  }, [addNotification])

  // Check for unread contact submissions and add notification
  useEffect(() => {
    const checkContactSubmissions = async () => {
      try {
        const res = await fetch('/api/admin/notifications')
        if (res.ok) {
          const data = await res.json()
          if (data.unreadContacts > 0) {
            // Only add if we don't already have a contact notification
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
      } catch {
        // Silently fail
      }
    }

    checkContactSubmissions()
    const interval = setInterval(checkContactSubmissions, 60000)
    return () => clearInterval(interval)
  }, [addNotification, notifications])

  const renderPage = () => {
    switch (currentAdminPage) {
      case 'dashboard':
        return <AdminDashboardHome />
      case 'faculties':
        return <AdminFaculties />
      case 'departments':
        return <AdminDepartments />
      case 'programs':
        return <AdminPrograms />
      case 'staff':
        return <AdminStaff />
      case 'news':
        return <AdminNews />
      case 'events':
        return <AdminEvents />
      case 'announcements':
        return <AdminAnnouncements />
      case 'testimonials':
        return <AdminTestimonials />
      case 'partners':
        return <AdminPartners />
      case 'careers':
        return <AdminCareers />
      case 'research':
        return <AdminResearch />
      case 'forms':
        return <AdminForms />
      case 'media':
        return <AdminMediaPage />
      case 'menus':
        return <AdminMenus />
      case 'pages':
        return <AdminPages />
      case 'users':
        return <AdminUsers />
      case 'settings':
        return <AdminSettings />
      case 'contact-submissions':
        return <AdminContactSubmissionsPage />
      case 'hero-slides':
        return <AdminHeroSlides />
      case 'statistics':
        return <AdminStatistics />
      case 'seo':
        return <AdminSEO />
      case 'audit-logs':
        return <AdminAuditLog />
      default:
        return <AdminDashboardHome />
    }
  }

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-gray-950">
      <AdminSidebar />
      <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-16'}`}>
        <AdminTopBar />
        <main className="flex-1">
          {renderPage()}
        </main>
      </div>
    </div>
  )
}
