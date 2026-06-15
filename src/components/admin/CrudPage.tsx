'use client'

import React, { useEffect, useState, useCallback } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Loader2, Eye, Pencil, Trash2, Plus } from 'lucide-react'
import { toast } from 'sonner'
import AdminDataTable from './AdminDataTable'
import RichTextEditor from './RichTextEditor'
import { useAppStore } from '@/stores/app-store'

interface FieldConfig {
  key: string
  label: string
  type: 'text' | 'textarea' | 'number' | 'boolean' | 'select' | 'date' | 'email' | 'richtext'
  required?: boolean
  placeholder?: string
  options?: Array<{ label: string; value: string }>
}

interface CrudPageProps {
  title: string
  apiPath: string
  fields: FieldConfig[]
  columns: Array<{ key: string; label: string; render?: (item: Record<string, unknown>) => React.ReactNode }>
  defaultValues?: Record<string, unknown>
}

type ViewMode = 'view' | 'edit' | 'create'

function singularize(word: string): string {
  if (word.endsWith('ies')) return word.slice(0, -3) + 'y'
  if (word.endsWith('ses')) return word.slice(0, -2)
  if (word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1)
  return word
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export default function CrudPage({ title, apiPath, fields, columns, defaultValues = {} }: CrudPageProps) {
  const [items, setItems] = useState<Record<string, unknown>[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [deletingItem, setDeletingItem] = useState<Record<string, unknown> | null>(null)
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>('create')
  const [form, setForm] = useState<Record<string, unknown>>({})
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const isFormOpen = useAppStore((s) => s.isFormOpen)
  const setIsFormOpen = useAppStore((s) => s.setIsFormOpen)

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/admin/${apiPath}`)
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}))
        throw new Error(errData.error || `Failed to fetch (${res.status})`)
      }
      const data = await res.json()
      setItems(data.items || data)
    } catch (e) {
      console.error(e)
      toast.error(`Failed to load ${title.toLowerCase()}`)
    } finally {
      setLoading(false)
    }
  }, [apiPath, title])

  useEffect(() => {
    const load = async () => { await fetchData() }
    load()
  }, [fetchData])

  // Respond to global isFormOpen state (from dashboard quick actions)
  useEffect(() => {
    if (isFormOpen) {
      handleAdd()
      setIsFormOpen(false)
    }
  }, [isFormOpen])

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {}

    for (const field of fields) {
      const value = form[field.key]

      if (field.required) {
        if (value === undefined || value === null || value === '') {
          errors[field.key] = `${field.label} is required`
        }
      }

      if (field.type === 'email' && value && !validateEmail(String(value))) {
        errors[field.key] = 'Please enter a valid email address'
      }

      if (field.type === 'number' && value !== null && value !== undefined && value !== '') {
        const num = Number(value)
        if (isNaN(num)) {
          errors[field.key] = 'Please enter a valid number'
        }
      }
    }

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleAdd = () => {
    setEditing(null)
    setViewMode('create')
    setForm({ ...defaultValues })
    setFormErrors({})
    setDialogOpen(true)
  }

  const handleView = (item: Record<string, unknown>) => {
    setEditing(item)
    setForm({ ...item })
    setViewMode('view')
    setFormErrors({})
    setDialogOpen(true)
  }

  const handleEdit = (item: Record<string, unknown>) => {
    setEditing(item)
    setForm({ ...item })
    setViewMode('edit')
    setFormErrors({})
    setDialogOpen(true)
  }

  const handleDeleteClick = (item: Record<string, unknown>) => {
    setDeletingItem(item)
    setDeleteDialogOpen(true)
  }

  const handleDeleteConfirm = async () => {
    if (!deletingItem) return
    try {
      await fetch(`/api/admin/${apiPath}/${deletingItem.id}`, { method: 'DELETE' })
      toast.success('Item deleted successfully')
      fetchData()
    } catch {
      toast.error('Failed to delete item')
    }
    setDeleteDialogOpen(false)
    setDeletingItem(null)
  }

  const handleSave = async () => {
    if (!validateForm()) return

    setSaving(true)
    try {
      const url = editing
        ? `/api/admin/${apiPath}/${editing.id}`
        : `/api/admin/${apiPath}`
      const method = editing ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        toast.success(editing ? 'Updated successfully' : 'Created successfully')
        setDialogOpen(false)
        fetchData()
      } else {
        const errorData = await res.json().catch(() => ({}))
        toast.error(errorData.error || 'Failed to save')
      }
    } catch {
      toast.error('Network error')
    }
    setSaving(false)
  }

  const handleBulkDelete = async (ids: string[]) => {
    try {
      await Promise.all(ids.map(id => fetch(`/api/admin/${apiPath}/${id}`, { method: 'DELETE' })))
      toast.success(`${ids.length} items deleted successfully`)
      fetchData()
    } catch {
      toast.error('Failed to delete some items')
    }
  }

  const updateForm = (key: string, value: unknown) => {
    setForm(prev => ({ ...prev, [key]: value }))
    // Clear error for this field when user types
    if (formErrors[key]) {
      setFormErrors(prev => {
        const next = { ...prev }
        delete next[key]
        return next
      })
    }
  }

  const renderFormField = (field: FieldConfig) => {
    const isReadOnly = viewMode === 'view'
    const hasError = !!formErrors[field.key]

    if (field.type === 'boolean') {
      return (
        <div className="flex items-center gap-2">
          <Switch
            checked={Boolean(form[field.key])}
            onCheckedChange={(checked) => updateForm(field.key, checked)}
            disabled={isReadOnly}
          />
          <span className="text-sm text-gray-600">{form[field.key] ? 'Yes' : 'No'}</span>
        </div>
      )
    }

    if (field.type === 'select' && field.options) {
      return (
        <Select
          value={String(form[field.key] ?? '')}
          onValueChange={(v) => updateForm(field.key, v)}
          disabled={isReadOnly}
        >
          <SelectTrigger className={hasError ? 'border-red-300 focus:ring-red-200' : ''}>
            <SelectValue placeholder={field.placeholder || 'Select...'} />
          </SelectTrigger>
          <SelectContent>
            {field.options.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      )
    }

    if (field.type === 'richtext') {
      return (
        <RichTextEditor
          value={String(form[field.key] ?? '')}
          onChange={(v) => updateForm(field.key, v)}
          placeholder={field.placeholder}
          readOnly={isReadOnly}
          error={hasError}
        />
      )
    }

    if (field.type === 'textarea') {
      return (
        <Textarea
          value={String(form[field.key] ?? '')}
          onChange={(e) => updateForm(field.key, e.target.value)}
          placeholder={field.placeholder}
          rows={3}
          readOnly={isReadOnly}
          className={hasError ? 'border-red-300 focus:ring-red-200' : ''}
        />
      )
    }

    if (field.type === 'date') {
      return (
        <Input
          type="date"
          value={form[field.key] ? new Date(String(form[field.key])).toISOString().split('T')[0] : ''}
          onChange={(e) => updateForm(field.key, e.target.value ? new Date(e.target.value).toISOString() : null)}
          readOnly={isReadOnly}
          className={hasError ? 'border-red-300 focus:ring-red-200' : ''}
        />
      )
    }

    return (
      <Input
        type={field.type === 'number' ? 'number' : field.type === 'email' ? 'email' : 'text'}
        value={String(form[field.key] ?? '')}
        onChange={(e) => updateForm(field.key, field.type === 'number' ? (e.target.value ? Number(e.target.value) : null) : e.target.value)}
        placeholder={field.placeholder}
        readOnly={isReadOnly}
        className={hasError ? 'border-red-300 focus:ring-red-200' : ''}
      />
    )
  }

  return (
    <>
      <AdminDataTable
        title={title}
        columns={columns}
        data={items}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
        onView={handleView}
        onBulkDelete={handleBulkDelete}
        onRefresh={fetchData}
        loading={loading}
        searchPlaceholder={`Search ${title.toLowerCase()}...`}
      />

      {/* Create/Edit/View Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className={`${fields.some(f => f.type === 'richtext') ? 'max-w-3xl' : 'max-w-lg'} max-h-[85vh] overflow-y-auto`}>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {viewMode === 'view' ? (
                <><Eye className="w-4 h-4 text-emerald-600" /> View {singularize(title)}</>
              ) : viewMode === 'edit' ? (
                <><Pencil className="w-4 h-4 text-amber-600" /> Edit {singularize(title)}</>
              ) : (
                <><Plus className="w-4 h-4 text-emerald-600" /> Add {singularize(title)}</>
              )}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {fields.map((field) => (
              <div key={field.key}>
                <Label className="text-sm font-medium mb-1.5 block">
                  {field.label} {field.required && <span className="text-red-500">*</span>}
                </Label>
                {renderFormField(field)}
                {formErrors[field.key] && (
                  <p className="text-xs text-red-500 mt-1">{formErrors[field.key]}</p>
                )}
              </div>
            ))}
          </div>

          <DialogFooter>
            {viewMode === 'view' ? (
              <>
                <Button variant="outline" onClick={() => setDialogOpen(false)}>Close</Button>
                <Button
                  onClick={() => {
                    setViewMode('edit')
                  }}
                  className="bg-amber-600 hover:bg-amber-700"
                >
                  <Pencil className="w-4 h-4 mr-2" /> Edit
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleSave} disabled={saving} className="bg-emerald-600 hover:bg-emerald-700">
                  {saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  {viewMode === 'edit' ? 'Update' : 'Create'}
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {singularize(title)}</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this item? This action cannot be undone and will permanently remove the data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-red-600 hover:bg-red-700 focus:ring-red-600"
            >
              <Trash2 className="w-4 h-4 mr-2" /> Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
