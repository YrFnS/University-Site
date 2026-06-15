'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useAppStore } from '@/stores/app-store'
import { NotificationBell } from './NotificationBell'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  LayoutDashboard, FileText, Image, BarChart3, Megaphone,
  GraduationCap, Building2, BookOpen, Users,
  Newspaper, Calendar, MessageSquare, Handshake,
  ClipboardList, FolderOpen, Menu as MenuIcon, Settings,
  Briefcase, FlaskConical, UserCog, Search, ScrollText,
  ChevronRight, User, LogOut, Globe,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AdminThemeToggle } from '@/components/theme-toggle'
import { useAuth } from './AdminAuthGuard'

const pageInfo: Record<string, { label: string; icon: React.ElementType; group: string }> = {
  dashboard: { label: 'Dashboard', icon: LayoutDashboard, group: 'Overview' },
  faculties: { label: 'Faculties', icon: GraduationCap, group: 'Academic' },
  departments: { label: 'Departments', icon: Building2, group: 'Academic' },
  programs: { label: 'Programs', icon: BookOpen, group: 'Academic' },
  staff: { label: 'Staff', icon: Users, group: 'Academic' },
  news: { label: 'News', icon: Newspaper, group: 'Communications' },
  events: { label: 'Events', icon: Calendar, group: 'Communications' },
  announcements: { label: 'Announcements', icon: Megaphone, group: 'Content' },
  testimonials: { label: 'Testimonials', icon: MessageSquare, group: 'Communications' },
  partners: { label: 'Partners', icon: Handshake, group: 'Communications' },
  careers: { label: 'Careers', icon: Briefcase, group: 'System' },
  research: { label: 'Research', icon: FlaskConical, group: 'System' },
  forms: { label: 'Forms', icon: ClipboardList, group: 'Tools' },
  media: { label: 'Media Library', icon: FolderOpen, group: 'Tools' },
  menus: { label: 'Menus', icon: MenuIcon, group: 'Tools' },
  pages: { label: 'Pages', icon: FileText, group: 'Content' },
  'hero-slides': { label: 'Hero Slides', icon: Image, group: 'Content' },
  statistics: { label: 'Statistics', icon: BarChart3, group: 'Content' },
  users: { label: 'Users', icon: UserCog, group: 'System' },
  settings: { label: 'Settings', icon: Settings, group: 'System' },
  'contact-submissions': { label: 'Contact Messages', icon: MessageSquare, group: 'System' },
  seo: { label: 'SEO Management', icon: Search, group: 'SEO' },
  'audit-logs': { label: 'Audit Logs', icon: ScrollText, group: 'System' },
}

export function AdminTopBar() {
  const setSidebarOpen = useAppStore((s) => s.setSidebarOpen)
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()

  const currentPage = pathname.split('/').pop() || 'dashboard'
  const current = pageInfo[currentPage] || pageInfo.dashboard
  const CurrentIcon = current.icon

  const userInitials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
    : 'SA'
  const displayName = user?.name || 'Admin'

  return (
    <header className="sticky top-0 z-30 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="flex items-center justify-between h-14 px-4 sm:px-6">
        {/* Left: Menu toggle (mobile) + Breadcrumb */}
        <div className="flex items-center gap-2 min-w-0">
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden h-8 w-8 p-0"
            onClick={() => setSidebarOpen(true)}
          >
            <MenuIcon className="w-5 h-5" />
          </Button>

          <nav className="flex items-center gap-1.5 text-sm min-w-0" aria-label="Breadcrumb">
            <span className="text-gray-400 dark:text-gray-500 hidden sm:inline">Admin</span>
            <ChevronRight className="w-3.5 h-3.5 text-gray-300 dark:text-gray-600 hidden sm:inline flex-shrink-0" />
            <span className="text-gray-400 dark:text-gray-500 hidden sm:inline">{current.group}</span>
            <ChevronRight className="w-3.5 h-3.5 text-gray-300 dark:text-gray-600 hidden sm:inline flex-shrink-0" />
            <div className="flex items-center gap-1.5 min-w-0">
              <CurrentIcon className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
              <span className="font-medium text-gray-900 dark:text-gray-100 truncate">{current.label}</span>
            </div>
          </nav>
        </div>

        {/* Right: Theme Toggle + Notification Bell + User Menu */}
        <div className="flex items-center gap-2">
          <AdminThemeToggle />
          <NotificationBell />

          {/* User Avatar Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-gradient-to-br from-emerald-400 to-emerald-600 text-white text-xs font-semibold">
                    {userInitials}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 hidden sm:inline">{displayName}</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem className="cursor-pointer">
                <User className="w-4 h-4 mr-2" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem
                className="cursor-pointer"
                onClick={() => router.push('/admin/settings')}
              >
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem
                className="cursor-pointer"
                onClick={() => router.push('/')}
              >
                <Globe className="w-4 h-4 mr-2" />
                View Website
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="cursor-pointer text-red-600 focus:text-red-600"
                onClick={() => logout()}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
