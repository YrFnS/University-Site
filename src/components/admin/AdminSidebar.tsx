'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useAppStore } from '@/stores/app-store'
import { useNotificationStore } from '@/stores/notification-store'
import {
  LayoutDashboard, FileText, Image, BarChart3, Megaphone,
  GraduationCap, Building2, BookOpen, Users as UsersIcon,
  Newspaper, Calendar, MessageSquare, Handshake,
  ClipboardList, FolderOpen, Menu as MenuIcon, Settings,
  Briefcase, FlaskConical, UserCog, ChevronLeft, ChevronDown,
  ExternalLink, Globe, Search as SearchIcon, ScrollText,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from './AdminAuthGuard'
import { useSettings } from '@/hooks/useSettings'

const navGroups = [
  {
    label: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    ],
  },
  {
    label: 'Content',
    items: [
      { id: 'home-builder', label: 'Home Builder', icon: LayoutDashboard },
      { id: 'pages', label: 'Pages', icon: FileText },
      { id: 'hero-slides', label: 'Hero Slides', icon: Image },
      { id: 'statistics', label: 'Statistics', icon: BarChart3 },
      { id: 'announcements', label: 'Announcements', icon: Megaphone },
    ],
  },
  {
    label: 'Academic',
    items: [
      { id: 'faculties', label: 'Faculties', icon: GraduationCap },
      { id: 'departments', label: 'Departments', icon: Building2 },
      { id: 'programs', label: 'Programs', icon: BookOpen },
      { id: 'staff', label: 'Staff', icon: UsersIcon },
    ],
  },
  {
    label: 'Communications',
    items: [
      { id: 'news', label: 'News', icon: Newspaper },
      { id: 'events', label: 'Events', icon: Calendar },
      { id: 'testimonials', label: 'Testimonials', icon: MessageSquare },
      { id: 'partners', label: 'Partners', icon: Handshake },
    ],
  },
  {
    label: 'Tools',
    items: [
      { id: 'forms', label: 'Forms', icon: ClipboardList },
      { id: 'media', label: 'Media Library', icon: FolderOpen },
      { id: 'menus', label: 'Menus', icon: MenuIcon },
    ],
  },
  {
    label: 'SEO',
    items: [
      { id: 'seo', label: 'SEO Management', icon: SearchIcon },
    ],
  },
  {
    label: 'System',
    items: [
      { id: 'careers', label: 'Careers', icon: Briefcase },
      { id: 'research', label: 'Research', icon: FlaskConical },
      { id: 'users', label: 'Users', icon: UserCog },
      { id: 'contact-submissions', label: 'Contact Messages', icon: MessageSquare, showBadge: true },
      { id: 'audit-logs', label: 'Audit Logs', icon: ScrollText },
      { id: 'settings', label: 'Settings', icon: Settings },
    ],
  },
]

// Collapsible group component
function NavGroup({ group, sidebarOpen, currentPath, onNavClick, unreadCount }: {
  group: typeof navGroups[number]
  sidebarOpen: boolean
  currentPath: string
  onNavClick: () => void
  unreadCount: number
}) {
  const [collapsed, setCollapsed] = useState(false)
  const isGroupActive = group.items.some(item => currentPath === `/admin/${item.id}`)

  return (
    <div className="mb-0.5">
      {sidebarOpen && (
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`w-full flex items-center justify-between px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
            isGroupActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'
          }`}
        >
          <span>{group.label}</span>
          <motion.div
            animate={{ rotate: collapsed ? 0 : 180 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-3 h-3" />
          </motion.div>
        </button>
      )}
      <AnimatePresence initial={false}>
        {(!collapsed || !sidebarOpen) && (
          <motion.div
            initial={sidebarOpen ? { height: 0, opacity: 0 } : false}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            {group.items.map((item) => {
              const isActive = currentPath === `/admin/${item.id}`
              const showBadge = 'showBadge' in item && item.showBadge

              const navButton = (
                <Link
                  key={item.id}
                  href={`/admin/${item.id}`}
                  onClick={onNavClick}
                  className={`w-full flex items-center gap-3 text-sm transition-all duration-150 relative group/nav ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-50 to-emerald-50/50 dark:from-emerald-900/30 dark:to-emerald-900/10 text-emerald-700 dark:text-emerald-400 font-medium'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200'
                  } ${sidebarOpen ? 'px-4 py-2' : 'px-0 py-2.5 justify-center mx-2 rounded-lg'}`}
                >
                  {/* Active indicator - left border */}
                  {isActive && sidebarOpen && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute left-0 top-1 bottom-1 w-[3px] rounded-r-full bg-emerald-600 dark:bg-emerald-500"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <item.icon className={`w-4 h-4 flex-shrink-0 transition-colors ${
                    isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-400 dark:text-gray-500 group-hover/nav:text-gray-600 dark:group-hover/nav:text-gray-300'
                  }`} />
                  {sidebarOpen && (
                    <span className="truncate flex-1 text-left">{item.label}</span>
                  )}
                  {/* Notification badge */}
                  {showBadge && unreadCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="bg-amber-500 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 flex-shrink-0"
                    >
                      {unreadCount > 99 ? '99+' : unreadCount}
                    </motion.span>
                  )}
                </Link>
              )

              // Show tooltip when sidebar is collapsed
              if (!sidebarOpen) {
                return (
                  <TooltipProvider key={item.id} delayDuration={0}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        {navButton}
                      </TooltipTrigger>
                      <TooltipContent side="right" className="text-xs font-medium">
                        {item.label}
                        {showBadge && unreadCount > 0 && (
                          <span className="ml-1.5 bg-amber-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                            {unreadCount}
                          </span>
                        )}
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                )
              }

              return navButton
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function AdminSidebar() {
  const sidebarOpen = useAppStore((s) => s.sidebarOpen)
  const setSidebarOpen = useAppStore((s) => s.setSidebarOpen)
  const pathname = usePathname()
  const router = useRouter()
  const unreadCount = useNotificationStore((s) => s.unreadCount)
  const { user } = useAuth()
  const { universityNameEN } = useSettings()

  const universityName = universityNameEN

  const userInitials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
    : 'SA'
  const displayName = user?.name || 'System Admin'
  const roleName = user?.role?.name || 'Super Admin'

  const handleNavClick = () => {
    if (window.innerWidth < 1024) setSidebarOpen(false)
  }

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      <motion.aside
        className={`fixed top-0 left-0 h-full z-50 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 flex flex-col shadow-sm ${
          sidebarOpen ? 'w-64' : 'w-16'
        }`}
        animate={{ width: sidebarOpen ? 256 : 64 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* Header with gradient */}
        <div className="relative flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 flex-shrink-0 overflow-hidden">
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-50/80 dark:from-emerald-900/20 to-transparent" />
          
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex items-center gap-2.5 min-w-0 relative z-10"
            >
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center flex-shrink-0 shadow-md">
                <span className="text-white font-bold text-sm">{universityName.charAt(0)}</span>
              </div>
              <div className="min-w-0">
                <h2 className="font-bold text-gray-900 dark:text-white text-sm truncate">{universityName}</h2>
                <p className="text-emerald-600 dark:text-emerald-400 text-[10px] font-medium">Admin CMS</p>
              </div>
            </motion.div>
          )}
          {!sidebarOpen && (
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center flex-shrink-0 shadow-md mx-auto">
              <span className="text-white font-bold text-xs">{universityName.charAt(0)}</span>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 rounded-lg hover:bg-emerald-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 hover:text-emerald-700 dark:hover:text-emerald-400 flex-shrink-0 relative z-10 transition-colors hidden lg:flex"
          >
            {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <MenuIcon className="w-4 h-4" />}
          </button>
        </div>

        {/* View Website Button */}
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-3 pt-3 flex-shrink-0"
          >
            <Link
              href="/"
              className="w-full flex justify-start items-center gap-2 text-sm border border-emerald-200 dark:border-emerald-700 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 hover:text-emerald-800 dark:hover:text-emerald-300 hover:border-emerald-300 dark:hover:border-emerald-600 transition-all h-9 px-3 rounded-md bg-transparent"
            >
              <Globe className="w-4 h-4" />
              View Website
              <ExternalLink className="w-3 h-3 ml-auto" />
            </Link>
          </motion.div>
        )}
        {!sidebarOpen && (
          <div className="px-2 pt-3 flex-shrink-0">
            <TooltipProvider delayDuration={0}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href="/"
                    className="w-full justify-center p-0 h-8 w-8 border border-emerald-200 dark:border-emerald-700 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 hover:text-emerald-800 dark:hover:text-emerald-300 mx-auto flex items-center rounded-md bg-transparent"
                  >
                    <Globe className="w-4 h-4" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right" className="text-xs font-medium">
                  View Website
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-2 custom-scrollbar">
          {navGroups.map((group) => (
            <NavGroup
              key={group.label}
              group={group}
              sidebarOpen={sidebarOpen}
              currentPath={pathname}
              onNavClick={handleNavClick}
              unreadCount={unreadCount}
            />
          ))}
        </nav>

        {/* Footer with gradient */}
        <div className="border-t border-gray-200 dark:border-gray-700 p-3 flex-shrink-0 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-50/50 dark:from-emerald-900/10 to-transparent" />
          <div className={`flex items-center gap-3 relative z-10 ${!sidebarOpen ? 'justify-center' : ''}`}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-700 flex items-center justify-center flex-shrink-0 shadow-sm">
              <span className="text-white font-semibold text-xs">{userInitials}</span>
            </div>
            {sidebarOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-1 min-w-0"
              >
                <div className="text-sm font-medium text-gray-900 dark:text-white truncate">{displayName}</div>
                <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">{roleName}</div>
              </motion.div>
            )}
          </div>
        </div>
      </motion.aside>
    </>
  )
}
