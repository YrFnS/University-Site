'use client'

import React, { useEffect, useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Save, Loader2, Globe, Phone, Share2, Palette, Search, Building2, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useSettings, invalidateSettingsCache } from '@/hooks/useSettings'

const settingGroups = [
  {
    key: 'general',
    label: 'General',
    icon: Building2,
    fields: [
      { key: 'university_name', label: 'University Name', type: 'text', required: true, placeholder: 'Al-Noor University' },
      { key: 'university_tagline', label: 'Tagline', type: 'text', placeholder: 'Excellence in Education' },
      { key: 'university_logo', label: 'Logo URL', type: 'text', placeholder: '/images/logo.png' },
      { key: 'university_favicon', label: 'Favicon URL', type: 'text', placeholder: '/favicon.ico' },
    ],
  },
  {
    key: 'contact',
    label: 'Contact',
    icon: Phone,
    fields: [
      { key: 'contact_email', label: 'Email', type: 'email', required: true, placeholder: 'info@alnoor.edu' },
      { key: 'contact_phone', label: 'Phone', type: 'text', placeholder: '+1 234 567 890' },
      { key: 'contact_address', label: 'Address', type: 'textarea', placeholder: '123 University Ave, City, Country' },
    ],
  },
  {
    key: 'social',
    label: 'Social Media',
    icon: Share2,
    fields: [
      { key: 'social_facebook', label: 'Facebook', type: 'url', placeholder: 'https://facebook.com/alnoor' },
      { key: 'social_twitter', label: 'Twitter / X', type: 'url', placeholder: 'https://twitter.com/alnoor' },
      { key: 'social_instagram', label: 'Instagram', type: 'url', placeholder: 'https://instagram.com/alnoor' },
      { key: 'social_linkedin', label: 'LinkedIn', type: 'url', placeholder: 'https://linkedin.com/school/alnoor' },
      { key: 'social_youtube', label: 'YouTube', type: 'url', placeholder: 'https://youtube.com/alnoor' },
    ],
  },
  {
    key: 'appearance',
    label: 'Appearance',
    icon: Palette,
    fields: [
      { key: 'primary_color', label: 'Primary Color', type: 'text', placeholder: '#047857 (emerald)' },
      { key: 'secondary_color', label: 'Secondary Color', type: 'text', placeholder: '#d97706 (amber)' },
      { key: 'footer_text', label: 'Footer Text', type: 'textarea', placeholder: '© 2024 Al-Noor University. All rights reserved.' },
    ],
  },
  {
    key: 'seo',
    label: 'SEO',
    icon: Search,
    fields: [
      { key: 'seo_title', label: 'Default Meta Title', type: 'text', placeholder: 'Al-Noor University - Excellence in Education' },
      { key: 'seo_description', label: 'Default Meta Description', type: 'textarea', placeholder: 'Al-Noor University offers world-class education...' },
      { key: 'seo_keywords', label: 'Keywords (comma separated)', type: 'text', placeholder: 'university, education, research' },
      { key: 'admission_url', label: 'Admission Page URL', type: 'url', placeholder: 'https://admissions.alnoor.edu' },
    ],
  },
]

export default function AdminSettings() {
  const [settings, setSettings] = useState<Record<string, string>>({})
  const [originalSettings, setOriginalSettings] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    fetch('/api/admin/settings')
      .then(r => r.json())
      .then(d => {
        setSettings(d)
        setOriginalSettings(d)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const hasChanges = useMemo(() => {
    return Object.keys(settings).some(key => settings[key] !== originalSettings[key])
  }, [settings, originalSettings])

  const validateSettings = (): boolean => {
    const newErrors: Record<string, string> = {}

    for (const group of settingGroups) {
      for (const field of group.fields) {
        if (field.required && !settings[field.key]?.trim()) {
          newErrors[field.key] = `${field.label} is required`
        }
        if (field.type === 'email' && settings[field.key] && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings[field.key])) {
          newErrors[field.key] = 'Please enter a valid email address'
        }
        if (field.type === 'url' && settings[field.key] && !settings[field.key].startsWith('http')) {
          newErrors[field.key] = 'URL must start with http:// or https://'
        }
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = async () => {
    if (!validateSettings()) {
      toast.error('Please fix the validation errors before saving')
      return
    }

    setSaving(true)
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      })
      if (res.ok) {
        setOriginalSettings({ ...settings })
        toast.success('Settings saved successfully')
        setShowSuccess(true)
        setTimeout(() => setShowSuccess(false), 3000)
        // Invalidate the global settings cache so all components update
        invalidateSettingsCache()
      } else {
        toast.error('Failed to save settings')
      }
    } catch {
      toast.error('Network error')
    }
    setSaving(false)
  }

  const updateSetting = (key: string, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }))
    if (errors[key]) {
      setErrors(prev => {
        const next = { ...prev }
        delete next[key]
        return next
      })
    }
  }

  if (loading) {
    return (
      <div className="p-6 space-y-4">
        <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-12 bg-gray-100 rounded animate-pulse" />
        ))}
      </div>
    )
  }

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Settings</h2>
          <p className="text-sm text-gray-500">Manage your website settings</p>
        </div>
        <div className="flex items-center gap-2">
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-1 text-emerald-600 text-sm"
            >
              <CheckCircle2 className="w-4 h-4" /> Saved
            </motion.div>
          )}
          <Button
            onClick={handleSave}
            disabled={saving || !hasChanges}
            className="bg-emerald-600 hover:bg-emerald-700"
          >
            {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
            Save Changes
          </Button>
        </div>
      </div>

      {/* Unsaved Changes Indicator */}
      {hasChanges && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-2 text-sm text-amber-700 flex items-center justify-between"
        >
          <span>You have unsaved changes</span>
          <Button
            variant="ghost"
            size="sm"
            className="text-amber-700 hover:text-amber-800 h-auto py-0 px-2 text-xs"
            onClick={() => {
              setSettings({ ...originalSettings })
              setErrors({})
            }}
          >
            Discard changes
          </Button>
        </motion.div>
      )}

      {/* Logo/Favicon Preview */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Branding Preview</h3>
        <div className="flex flex-wrap gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-lg border border-gray-200 bg-gray-50 flex items-center justify-center overflow-hidden">
              {settings.university_logo ? (
                <img src={settings.university_logo} alt="Logo" className="w-full h-full object-contain" />
              ) : (
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-700 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">A</span>
                </div>
              )}
            </div>
            <div>
              <p className="font-medium text-gray-900">{settings.university_name || 'University'}</p>
              <p className="text-sm text-gray-500">{settings.university_tagline || 'Your tagline here'}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Favicon:</span>
            <div className="w-8 h-8 rounded border border-gray-200 bg-white flex items-center justify-center overflow-hidden">
              {settings.university_favicon ? (
                <img src={settings.university_favicon} alt="Favicon" className="w-full h-full object-contain" />
              ) : (
                <Globe className="w-4 h-4 text-gray-400" />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tabbed Settings */}
      <Tabs defaultValue="general" className="w-full">
        <TabsList className="w-full justify-start flex-wrap h-auto gap-1 bg-gray-100 p-1 rounded-lg">
          {settingGroups.map((group) => (
            <TabsTrigger key={group.key} value={group.key} className="gap-1.5 text-xs data-[state=active]:bg-white">
              <group.icon className="w-3.5 h-3.5" />
              {group.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {settingGroups.map((group, gi) => (
          <TabsContent key={group.key} value={group.key}>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: gi * 0.05 }}
              className="bg-white rounded-xl border border-gray-200 p-6"
            >
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <group.icon className="w-4 h-4 text-emerald-600" />
                {group.label}
              </h3>
              <div className="space-y-4">
                {group.fields.map((field) => (
                  <div key={field.key}>
                    <Label className="text-sm font-medium mb-1.5 block">
                      {field.label} {field.required && <span className="text-red-500">*</span>}
                    </Label>
                    {field.type === 'textarea' ? (
                      <Textarea
                        value={settings[field.key] || ''}
                        onChange={(e) => updateSetting(field.key, e.target.value)}
                        placeholder={field.placeholder}
                        rows={3}
                        className={errors[field.key] ? 'border-red-300 focus:ring-red-200' : ''}
                      />
                    ) : (
                      <Input
                        type={field.type === 'email' ? 'email' : 'text'}
                        value={settings[field.key] || ''}
                        onChange={(e) => updateSetting(field.key, e.target.value)}
                        placeholder={field.placeholder}
                        className={errors[field.key] ? 'border-red-300 focus:ring-red-200' : ''}
                      />
                    )}
                    {errors[field.key] && (
                      <p className="text-xs text-red-500 mt-1">{errors[field.key]}</p>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
