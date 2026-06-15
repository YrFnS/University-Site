'use client'

import { useEffect, useState, createContext, useContext } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useSettings } from '@/hooks/useSettings'

interface AuthUser {
  id: string
  email: string
  name: string
  avatar: string | null
  roleId: string
  isActive: boolean
  lastLogin: Date | null
  createdAt: Date
  updatedAt: Date
  role: {
    id: string
    name: string
    description: string | null
    permissions: string
  }
}

interface AuthContextType {
  user: AuthUser | null
  loading: boolean
  logout: () => Promise<void>
  refresh: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  logout: async () => {},
  refresh: async () => {},
})

export function useAuth() {
  return useContext(AuthContext)
}

export function AdminAuthGuard({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()
  const { universityNameEN } = useSettings()

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/admin/auth/me')
      if (res.ok) {
        const data = await res.json()
        setUser(data.user)
      } else {
        setUser(null)
        if (pathname !== '/admin/login') {
          router.push('/admin/login')
        }
      }
    } catch {
      setUser(null)
      if (pathname !== '/admin/login') {
        router.push('/admin/login')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    checkAuth()
  }, [pathname])

  const logout = async () => {
    try {
      await fetch('/api/admin/auth/logout', { method: 'POST' })
    } catch {
      // Ignore errors
    }
    setUser(null)
    router.push('/admin/login')
  }

  const refresh = async () => {
    await checkAuth()
  }

  // On login page, don't show guard
  if (pathname === '/admin/login') {
    return (
      <AuthContext.Provider value={{ user, loading, logout, refresh }}>
        {children}
      </AuthContext.Provider>
    )
  }

  // Show loading spinner while checking auth
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full border-4 border-emerald-200 dark:border-emerald-800 animate-spin border-t-emerald-600 dark:border-t-emerald-400" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-xs">{universityNameEN.charAt(0)}</span>
              </div>
            </div>
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Verifying access...</p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{universityNameEN} Admin Portal</p>
          </div>
        </div>
      </div>
    )
  }

  // Not authenticated
  if (!user) {
    return null // Router will redirect to login
  }

  return (
    <AuthContext.Provider value={{ user, loading, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  )
}
