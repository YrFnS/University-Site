'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, Reorder } from 'framer-motion'
import { GripVertical, Eye, EyeOff, RotateCcw, Save, LayoutDashboard, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'

interface HomeSection {
  id: string
  type: string
  title: string
  isActive: boolean
  order: number
}

const sectionTypes = [
  { type: 'hero', title: 'Hero Slider', description: 'Main hero carousel with slides', icon: '🎬' },
  { type: 'stats', title: 'Statistics', description: 'University statistics counters', icon: '📊' },
  { type: 'about', title: 'About Us', description: 'Mission, vision, and values', icon: '🏫' },
  { type: 'faculties', title: 'Faculties', description: 'Faculty showcase grid', icon: '🎓' },
  { type: 'programs', title: 'Programs', description: 'Academic programs overview', icon: '📚' },
  { type: 'news', title: 'Latest News', description: 'Recent news articles', icon: '📰' },
  { type: 'events', title: 'Upcoming Events', description: 'Events calendar preview', icon: '📅' },
  { type: 'testimonials', title: 'Testimonials', description: 'Student and alumni testimonials', icon: '💬' },
  { type: 'partners', title: 'Our Partners', description: 'Partner logos and links', icon: '🤝' },
  { type: 'cta', title: 'Call to Action', description: 'Application CTA section', icon: '🚀' },
  { type: 'newsletter', title: 'Newsletter', description: 'Email subscription form', icon: '✉️' },
  { type: 'staff', title: 'Featured Staff', description: 'Staff highlights', icon: '👥' },
]

export function HomeBuilder() {
  const [sections, setSections] = useState<HomeSection[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [hasChanges, setHasChanges] = useState(false)

  // Fetch sections
  useEffect(() => {
    fetch('/api/admin/home-sections')
      .then(r => r.json())
      .then(data => {
        setSections(data.sections || [])
        setLoading(false)
      })
      .catch(() => {
        toast.error('Failed to load sections')
        setLoading(false)
      })
  }, [])

  // Toggle section visibility
  const toggleSection = (id: string) => {
    setSections(prev =>
      prev.map(s => s.id === id ? { ...s, isActive: !s.isActive } : s)
    )
    setHasChanges(true)
  }

  // Add a new section
  const addSection = (type: string) => {
    const sectionType = sectionTypes.find(s => s.type === type)
    if (!sectionType) return
    if (sections.some(s => s.type === type)) {
      toast.error(`${sectionType.title} is already added`)
      return
    }

    const newSection: HomeSection = {
      id: type,
      type,
      title: sectionType.title,
      isActive: true,
      order: sections.length,
    }
    setSections(prev => [...prev, newSection])
    setHasChanges(true)
  }

  // Remove a section
  const removeSection = (id: string) => {
    setSections(prev => prev.filter(s => s.id !== id))
    setHasChanges(true)
  }

  // Handle reorder
  const handleReorder = (newOrder: HomeSection[]) => {
    setSections(newOrder.map((s, i) => ({ ...s, order: i })))
    setHasChanges(true)
  }

  // Save sections
  const handleSave = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/admin/home-sections', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sections }),
      })
      if (res.ok) {
        toast.success('Home page layout saved successfully')
        setHasChanges(false)
      } else {
        toast.error('Failed to save layout')
      }
    } catch {
      toast.error('Failed to save layout')
    }
    setSaving(false)
  }

  // Reset to defaults
  const handleReset = async () => {
    if (!confirm('Reset to default layout? This will undo all changes.')) return
    
    const defaultSections = [
      { id: 'hero', type: 'hero', title: 'Hero Slider', isActive: true, order: 0 },
      { id: 'stats', type: 'stats', title: 'Statistics', isActive: true, order: 1 },
      { id: 'about', type: 'about', title: 'About Us', isActive: true, order: 2 },
      { id: 'faculties', type: 'faculties', title: 'Faculties', isActive: true, order: 3 },
      { id: 'programs', type: 'programs', title: 'Programs', isActive: true, order: 4 },
      { id: 'news', type: 'news', title: 'Latest News', isActive: true, order: 5 },
      { id: 'events', type: 'events', title: 'Upcoming Events', isActive: true, order: 6 },
      { id: 'testimonials', type: 'testimonials', title: 'Testimonials', isActive: true, order: 7 },
      { id: 'partners', type: 'partners', title: 'Our Partners', isActive: true, order: 8 },
      { id: 'cta', type: 'cta', title: 'Call to Action', isActive: true, order: 9 },
    ]
    
    setSections(defaultSections)
    setHasChanges(true)
    toast.info('Reset to defaults. Click Save to apply.')
  }

  const availableToAdd = sectionTypes.filter(
    st => !sections.some(s => s.type === st.type)
  )

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="h-20 bg-gray-200 dark:bg-gray-700 rounded-xl" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center shadow-md">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            Home Page Builder
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Drag to reorder sections. Toggle visibility to show/hide on the home page.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            className="gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </Button>
          <Button
            size="sm"
            onClick={handleSave}
            disabled={saving || !hasChanges}
            className="gap-2 bg-emerald-700 hover:bg-emerald-600"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>

      {/* Changes indicator */}
      {hasChanges && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700/50 rounded-lg text-sm text-amber-800 dark:text-amber-300 flex items-center gap-2"
        >
          <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
          You have unsaved changes
        </motion.div>
      )}

      {/* Section list with drag-and-drop */}
      <Reorder.Group
        axis="y"
        values={sections}
        onReorder={handleReorder}
        className="space-y-2"
      >
        <AnimatePresence>
          {sections.map((section, index) => {
            const sectionType = sectionTypes.find(st => st.type === section.type)
            return (
              <Reorder.Item
                key={section.id}
                value={section}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.2 }}
                className={`group relative rounded-xl border transition-all duration-200 ${
                  section.isActive
                    ? 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-600 hover:shadow-md'
                    : 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700/50 opacity-60'
                }`}
              >
                <div className="flex items-center gap-4 p-4">
                  {/* Drag handle */}
                  <div className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                    <GripVertical className="w-5 h-5" />
                  </div>

                  {/* Icon */}
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center text-lg flex-shrink-0">
                    {sectionType?.icon || '📄'}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                        {section.title}
                      </h3>
                      <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4">
                        #{index + 1}
                      </Badge>
                      {!section.isActive && (
                        <Badge className="text-[10px] px-1.5 py-0 h-4 bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400">
                          Hidden
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate">
                      {sectionType?.description || 'Custom section'}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleSection(section.id)}
                      className={`p-2 rounded-lg transition-all duration-200 ${
                        section.isActive
                          ? 'text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/30'
                          : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                      title={section.isActive ? 'Hide section' : 'Show section'}
                    >
                      {section.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => removeSection(section.id)}
                      className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200"
                      title="Remove section"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </Reorder.Item>
            )
          })}
        </AnimatePresence>
      </Reorder.Group>

      {/* Add section */}
      {availableToAdd.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Section
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {availableToAdd.map(st => (
              <motion.button
                key={st.type}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => addSection(st.type)}
                className="p-3 rounded-xl border border-dashed border-gray-300 dark:border-gray-600 hover:border-emerald-400 dark:hover:border-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-all duration-200 text-left"
              >
                <div className="text-lg mb-1">{st.icon}</div>
                <div className="text-xs font-medium text-gray-700 dark:text-gray-300">{st.title}</div>
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Preview hint */}
      <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          💡 <strong>Tip:</strong> Changes to the home page layout are reflected immediately after saving. 
          Use the eye icon to quickly toggle section visibility without removing them.
        </p>
      </div>
    </div>
  )
}
