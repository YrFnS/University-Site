import { create } from 'zustand'

interface AppState {
  language: 'en' | 'ar'
  rtl: boolean
  sidebarOpen: boolean
  editingItem: any | null
  isFormOpen: boolean
  
  setLanguage: (lang: 'en' | 'ar') => void
  setSidebarOpen: (open: boolean) => void
  setEditingItem: (item: any | null) => void
  setIsFormOpen: (open: boolean) => void
}

export const useAppStore = create<AppState>((set) => ({
  language: 'en',
  rtl: false,
  sidebarOpen: true,
  editingItem: null,
  isFormOpen: false,

  setLanguage: (lang) => {
    const rtl = lang === 'ar'
    if (typeof document !== 'undefined') {
      document.documentElement.dir = rtl ? 'rtl' : 'ltr'
      document.documentElement.lang = lang
      // Store language preference in cookie
      document.cookie = `lang=${lang};path=/;max-age=31536000;SameSite=Lax`
    }
    set({ language: lang, rtl })
  },
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setEditingItem: (item) => set({ editingItem: item }),
  setIsFormOpen: (open) => set({ isFormOpen: open }),
}))
