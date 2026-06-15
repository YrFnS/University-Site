'use client'

import { useState, useEffect, createContext, useContext } from 'react'
import { useAppStore } from '@/stores/app-store'

/**
 * Parse a localized JSON setting value like {"en":"...","ar":"..."}
 * Returns the appropriate language value or a fallback
 */
export function parseLocalizedSetting(
  value: string | undefined | null,
  language: string,
  fallback: string = ''
): string {
  if (!value) return fallback
  try {
    const parsed = JSON.parse(value)
    if (typeof parsed === 'object' && parsed !== null) {
      return (language === 'ar' && parsed.ar ? parsed.ar : parsed.en) || parsed.ar || fallback
    }
    return String(parsed)
  } catch {
    return value || fallback
  }
}

/**
 * Parse a setting value, returning the English version by default
 * (used for admin UI where language isn't a factor)
 */
export function parseSettingEN(
  value: string | undefined | null,
  fallback: string = ''
): string {
  if (!value) return fallback
  try {
    const parsed = JSON.parse(value)
    if (typeof parsed === 'object' && parsed !== null) {
      return parsed.en || parsed.ar || fallback
    }
    return String(parsed)
  } catch {
    return value || fallback
  }
}

// Cache for settings - shared across all hook instances
let settingsCache: Record<string, string> | null = null
let settingsPromise: Promise<Record<string, string>> | null = null
let cacheTimestamp = 0
const CACHE_TTL = 5 * 60 * 1000 // 5 minutes

// Event system for cache invalidation across components
type Listener = () => void
const listeners = new Set<Listener>()

function notifyListeners() {
  listeners.forEach(l => l())
}

export function invalidateSettingsCache() {
  settingsCache = null
  settingsPromise = null
  cacheTimestamp = 0
  notifyListeners()
}

async function fetchSettings(): Promise<Record<string, string>> {
  const now = Date.now()
  if (settingsCache && now - cacheTimestamp < CACHE_TTL) {
    return settingsCache
  }
  if (settingsPromise) {
    return settingsPromise
  }
  settingsPromise = fetch('/api/public/settings')
    .then(res => res.json())
    .then(data => {
      settingsCache = data || {}
      cacheTimestamp = Date.now()
      settingsPromise = null
      return settingsCache
    })
    .catch(() => {
      settingsPromise = null
      return {} as Record<string, string>
    })
  return settingsPromise
}

interface SettingsContextValue {
  settings: Record<string, string>
  loading: boolean
  universityName: string
  universityNameEN: string
  tagline: string
  refetch: () => void
}

const SettingsContext = createContext<SettingsContextValue>({
  settings: {},
  loading: true,
  universityName: '',
  universityNameEN: '',
  tagline: '',
  refetch: () => {},
})

export function useSettings() {
  return useContext(SettingsContext)
}

/**
 * Provider component that fetches settings once and distributes to all consumers.
 * Wrap your app with this to make useSettings() available everywhere.
 */
export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Record<string, string>>(settingsCache || {})
  const [loading, setLoading] = useState(!settingsCache)
  const language = useAppStore((s) => s.language)

  useEffect(() => {
    fetchSettings().then(data => {
      setSettings(data)
      setLoading(false)
    })
  }, [])

  // Listen for cache invalidation (e.g. after admin saves settings)
  useEffect(() => {
    const listener: Listener = () => {
      fetchSettings().then(data => {
        setSettings(data)
        setLoading(false)
      })
    }
    listeners.add(listener)
    return () => { listeners.delete(listener) }
  }, [])

  const refetch = () => {
    invalidateSettingsCache()
    setLoading(true)
    fetchSettings().then(data => {
      setSettings(data)
      setLoading(false)
    })
  }

  const universityName = parseLocalizedSetting(settings.university_name, language, 'University')
  const universityNameEN = parseSettingEN(settings.university_name, 'University')
  const tagline = parseLocalizedSetting(settings.university_tagline, language, 'Excellence in Education')

  return (
    <SettingsContext.Provider value={{ settings, loading, universityName, universityNameEN, tagline, refetch }}>
      {children}
    </SettingsContext.Provider>
  )
}
