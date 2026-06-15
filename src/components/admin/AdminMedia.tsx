'use client'

import React, { useEffect, useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Upload, Search, Image, FileText, Video, Music, Trash2, FolderOpen,
  Grid3X3, List, Plus, ChevronRight, Home, Copy, Pencil, X,
  MoreVertical, FolderPlus, Check, ArrowRight, File, Loader2,
  ArrowUpDown, Info
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
  DialogFooter, DialogDescription
} from '@/components/ui/dialog'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger, DropdownMenuSeparator
} from '@/components/ui/dropdown-menu'
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink,
  BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { toast } from 'sonner'

// ── Types ──────────────────────────────────────────────────────

interface MediaFile {
  id: string
  name: string
  url: string
  type: string
  mimeType: string
  size: number
  width: number | null
  height: number | null
  alt: string | null
  tags: string | null
  folderId: string | null
  folder: { id: string; name: string } | null
  createdAt: string
  updatedAt: string
}

interface MediaFolder {
  id: string
  name: string
  parentId: string | null
  _count: { files: number; children: number }
  createdAt: string
}

interface UploadProgress {
  id: string
  file: File
  progress: number
  status: 'uploading' | 'success' | 'error'
  error?: string
}

interface FolderBreadcrumb {
  id: string | null
  name: string
}

// ── Utility Functions ──────────────────────────────────────────

const formatSize = (bytes: number) => {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric'
  })
}

const getFileIcon = (type: string) => {
  switch (type) {
    case 'image': return Image
    case 'video': return Video
    case 'audio': return Music
    default: return FileText
  }
}

const getTypeColor = (type: string) => {
  switch (type) {
    case 'image': return 'bg-emerald-100 text-emerald-700'
    case 'video': return 'bg-amber-100 text-amber-700'
    case 'audio': return 'bg-purple-100 text-purple-700'
    default: return 'bg-gray-100 text-gray-700'
  }
}

const TYPE_FILTERS = [
  { value: '', label: 'All Files', icon: FolderOpen },
  { value: 'image', label: 'Images', icon: Image },
  { value: 'video', label: 'Videos', icon: Video },
  { value: 'document', label: 'Documents', icon: FileText },
]

// ── Main Component ─────────────────────────────────────────────

export default function AdminMedia() {
  // State
  const [files, setFiles] = useState<MediaFile[]>([])
  const [folders, setFolders] = useState<MediaFolder[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null)
  const [breadcrumbs, setBreadcrumbs] = useState<FolderBreadcrumb[]>([{ id: null, name: 'Media Library' }])
  const [selectedFile, setSelectedFile] = useState<MediaFile | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)

  // Pagination
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const pageSize = 20

  // Upload
  const [isDragging, setIsDragging] = useState(false)
  const [uploads, setUploads] = useState<UploadProgress[]>([])
  const [showUploadArea, setShowUploadArea] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Dialogs
  const [newFolderDialog, setNewFolderDialog] = useState(false)
  const [newFolderName, setNewFolderName] = useState('')
  const [deleteDialog, setDeleteDialog] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<MediaFile | null>(null)
  const [editNameDialog, setEditNameDialog] = useState(false)
  const [editName, setEditName] = useState('')
  const [editNameTarget, setEditNameTarget] = useState<MediaFile | null>(null)
  const [moveDialog, setMoveDialog] = useState(false)
  const [moveTarget, setMoveTarget] = useState<MediaFile | null>(null)
  const [moveFolderId, setMoveFolderId] = useState<string | null>(null)

  // ── Data Fetching ──────────────────────────────────────────

  const fetchFiles = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        pageSize: pageSize.toString(),
        ...(search && { search }),
        ...(typeFilter && { type: typeFilter }),
        ...(currentFolderId ? { folderId: currentFolderId } : { folderId: 'root' }),
      })
      const res = await fetch(`/api/admin/media?${params}`)
      if (res.ok) {
        const data = await res.json()
        setFiles(data.items || [])
        setTotal(data.total || 0)
        setTotalPages(data.totalPages || 1)
      }
    } catch {
      toast.error('Failed to load media files')
    } finally {
      setLoading(false)
    }
  }, [page, search, typeFilter, currentFolderId])

  const fetchFolders = useCallback(async () => {
    try {
      const params = new URLSearchParams()
      if (currentFolderId) {
        params.set('parentId', currentFolderId)
      } else {
        params.set('parentId', 'root')
      }
      const res = await fetch(`/api/admin/media/folders?${params}`)
      if (res.ok) {
        const data = await res.json()
        setFolders(data.folders || [])
      }
    } catch {
      // silently fail
    }
  }, [currentFolderId])

  useEffect(() => {
    fetchFiles()
  }, [fetchFiles])

  useEffect(() => {
    fetchFolders()
  }, [fetchFolders])

  // Reset page when filters change
  useEffect(() => {
    setPage(1)
  }, [search, typeFilter, currentFolderId])

  // ── Upload Handler ─────────────────────────────────────────

  const handleFileUpload = async (fileList: FileList | File[]) => {
    const filesToUpload = Array.from(fileList)
    if (filesToUpload.length === 0) return

    const newUploads: UploadProgress[] = filesToUpload.map((f, i) => ({
      id: `upload-${Date.now()}-${i}`,
      file: f,
      progress: 0,
      status: 'uploading' as const,
    }))

    setUploads(prev => [...prev, ...newUploads])
    setShowUploadArea(true)

    for (const upload of newUploads) {
      const formData = new FormData()
      formData.append('file', upload.file)
      formData.append('name', upload.file.name)
      if (currentFolderId) {
        formData.append('folderId', currentFolderId)
      }

      try {
        // Simulate progress
        setUploads(prev => prev.map(u =>
          u.id === upload.id ? { ...u, progress: 30 } : u
        ))

        const res = await fetch('/api/admin/media/upload', {
          method: 'POST',
          body: formData,
        })

        if (res.ok) {
          setUploads(prev => prev.map(u =>
            u.id === upload.id ? { ...u, progress: 100, status: 'success' } : u
          ))
          toast.success(`${upload.file.name} uploaded successfully`)
        } else {
          const data = await res.json().catch(() => ({ error: 'Upload failed' }))
          setUploads(prev => prev.map(u =>
            u.id === upload.id ? { ...u, progress: 100, status: 'error', error: data.error } : u
          ))
          toast.error(data.error || `Failed to upload ${upload.file.name}`)
        }
      } catch {
        setUploads(prev => prev.map(u =>
          u.id === upload.id ? { ...u, progress: 100, status: 'error', error: 'Network error' } : u
        ))
        toast.error(`Failed to upload ${upload.file.name}`)
      }
    }

    // Refresh files after upload
    setTimeout(() => {
      fetchFiles()
      // Remove completed uploads after a delay
      setTimeout(() => {
        setUploads(prev => prev.filter(u => u.status === 'uploading'))
        if (newUploads.every(u => u.status !== 'uploading')) {
          setShowUploadArea(false)
          setUploads([])
        }
      }, 2000)
    }, 500)

    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  // ── Drag & Drop ────────────────────────────────────────────

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
    if (e.dataTransfer.files.length > 0) {
      handleFileUpload(e.dataTransfer.files)
    }
  }, [currentFolderId])

  // ── Folder Navigation ──────────────────────────────────────

  const navigateToFolder = (folderId: string | null, folderName: string) => {
    setCurrentFolderId(folderId)
    if (folderId === null) {
      setBreadcrumbs([{ id: null, name: 'Media Library' }])
    } else {
      // Find the position in breadcrumbs to navigate to
      const existingIndex = breadcrumbs.findIndex(b => b.id === folderId)
      if (existingIndex >= 0) {
        setBreadcrumbs(prev => prev.slice(0, existingIndex + 1))
      } else {
        setBreadcrumbs(prev => [...prev, { id: folderId, name: folderName }])
      }
    }
    setSelectedFile(null)
    setDetailOpen(false)
  }

  // ── CRUD Operations ────────────────────────────────────────

  const handleCreateFolder = async () => {
    if (!newFolderName.trim()) return
    try {
      const res = await fetch('/api/admin/media/folders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newFolderName.trim(),
          parentId: currentFolderId || null,
        }),
      })
      if (res.ok) {
        toast.success(`Folder "${newFolderName}" created`)
        setNewFolderName('')
        setNewFolderDialog(false)
        fetchFolders()
      } else {
        toast.error('Failed to create folder')
      }
    } catch {
      toast.error('Failed to create folder')
    }
  }

  const handleDeleteFile = async () => {
    if (!deleteTarget) return
    try {
      const res = await fetch(`/api/admin/media/${deleteTarget.id}`, { method: 'DELETE' })
      if (res.ok) {
        setFiles(prev => prev.filter(f => f.id !== deleteTarget.id))
        toast.success('File deleted')
        if (selectedFile?.id === deleteTarget.id) {
          setSelectedFile(null)
          setDetailOpen(false)
        }
      } else {
        toast.error('Failed to delete file')
      }
    } catch {
      toast.error('Failed to delete file')
    }
    setDeleteDialog(false)
    setDeleteTarget(null)
  }

  const handleRenameFile = async () => {
    if (!editNameTarget || !editName.trim()) return
    try {
      const res = await fetch(`/api/admin/media/${editNameTarget.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: editName.trim() }),
      })
      if (res.ok) {
        const updated = await res.json()
        setFiles(prev => prev.map(f => f.id === editNameTarget.id ? { ...f, name: updated.name } : f))
        if (selectedFile?.id === editNameTarget.id) {
          setSelectedFile(prev => prev ? { ...prev, name: updated.name } : prev)
        }
        toast.success('File renamed')
      } else {
        toast.error('Failed to rename file')
      }
    } catch {
      toast.error('Failed to rename file')
    }
    setEditNameDialog(false)
    setEditNameTarget(null)
  }

  const handleMoveFile = async () => {
    if (!moveTarget) return
    try {
      const res = await fetch(`/api/admin/media/${moveTarget.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ folderId: moveFolderId }),
      })
      if (res.ok) {
        toast.success('File moved')
        fetchFiles()
      } else {
        toast.error('Failed to move file')
      }
    } catch {
      toast.error('Failed to move file')
    }
    setMoveDialog(false)
    setMoveTarget(null)
  }

  const copyUrl = (url: string) => {
    navigator.clipboard.writeText(url)
    toast.success('URL copied to clipboard')
  }

  const openFileDetail = (file: MediaFile) => {
    setSelectedFile(file)
    setDetailOpen(true)
  }

  // ── Render ─────────────────────────────────────────────────

  return (
    <div className="p-4 sm:p-6 space-y-4 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Media Library</h2>
          <p className="text-sm text-gray-500">{total} file{total !== 1 ? 's' : ''} total</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button
            onClick={() => setNewFolderDialog(true)}
            variant="outline"
            className="border-emerald-200 text-emerald-700 hover:bg-emerald-50"
          >
            <FolderPlus className="w-4 h-4 mr-2" /> New Folder
          </Button>
          <Button
            onClick={() => setShowUploadArea(prev => !prev)}
            className="bg-emerald-600 hover:bg-emerald-700"
          >
            <Upload className="w-4 h-4 mr-2" /> Upload Files
          </Button>
        </div>
      </div>

      {/* Breadcrumb Navigation */}
      <Breadcrumb>
        <BreadcrumbList>
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={crumb.id ?? 'root'}>
              {index > 0 && <BreadcrumbSeparator><ChevronRight className="w-4 h-4" /></BreadcrumbSeparator>}
              <BreadcrumbItem>
                {index === breadcrumbs.length - 1 ? (
                  <BreadcrumbPage className="flex items-center gap-1.5 text-sm">
                    {index === 0 ? <Home className="w-3.5 h-3.5" /> : <FolderOpen className="w-3.5 h-3.5" />}
                    {crumb.name}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink
                    className="flex items-center gap-1.5 text-sm cursor-pointer hover:text-emerald-600"
                    onClick={() => navigateToFolder(crumb.id, crumb.name)}
                  >
                    {index === 0 ? <Home className="w-3.5 h-3.5" /> : <FolderOpen className="w-3.5 h-3.5" />}
                    {crumb.name}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>

      {/* Upload Area */}
      <AnimatePresence>
        {showUploadArea && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`
                relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer
                ${isDragging
                  ? 'border-emerald-500 bg-emerald-50 scale-[1.01]'
                  : 'border-gray-300 bg-gray-50/50 hover:border-emerald-400 hover:bg-emerald-50/30'
                }
              `}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                className="hidden"
                accept="image/jpeg,image/png,image/gif,image/webp,image/svg+xml,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,video/mp4"
                onChange={(e) => e.target.files && handleFileUpload(e.target.files)}
              />

              <motion.div
                animate={isDragging ? { scale: 1.1, y: -5 } : { scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <Upload className={`w-12 h-12 mx-auto mb-3 ${isDragging ? 'text-emerald-500' : 'text-gray-400'}`} />
              </motion.div>

              <p className="text-base font-medium text-gray-700 mb-1">
                {isDragging ? 'Drop files here' : 'Drag & drop files here'}
              </p>
              <p className="text-sm text-gray-500 mb-3">
                or click to browse
              </p>
              <div className="flex items-center justify-center gap-2 flex-wrap">
                <Badge variant="outline" className="text-xs">JPG</Badge>
                <Badge variant="outline" className="text-xs">PNG</Badge>
                <Badge variant="outline" className="text-xs">GIF</Badge>
                <Badge variant="outline" className="text-xs">WebP</Badge>
                <Badge variant="outline" className="text-xs">SVG</Badge>
                <Badge variant="outline" className="text-xs">PDF</Badge>
                <Badge variant="outline" className="text-xs">DOC</Badge>
                <Badge variant="outline" className="text-xs">MP4</Badge>
              </div>
              <p className="text-xs text-gray-400 mt-2">Maximum file size: 10MB</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload Progress */}
      <AnimatePresence>
        {uploads.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-2"
          >
            {uploads.map(upload => (
              <Card key={upload.id} className="p-3">
                <div className="flex items-center gap-3">
                  {upload.status === 'uploading' && <Loader2 className="w-4 h-4 text-emerald-600 animate-spin" />}
                  {upload.status === 'success' && <Check className="w-4 h-4 text-emerald-600" />}
                  {upload.status === 'error' && <X className="w-4 h-4 text-red-500" />}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{upload.file.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Progress
                        value={upload.progress}
                        className={`h-1.5 flex-1 ${upload.status === 'error' ? '[&>[data-slot=progress-indicator]]:bg-red-500' : '[&>[data-slot=progress-indicator]]:bg-emerald-500'}`}
                      />
                      <span className="text-xs text-gray-500 w-10 text-right">{upload.progress}%</span>
                    </div>
                    {upload.status === 'error' && upload.error && (
                      <p className="text-xs text-red-500 mt-1">{upload.error}</p>
                    )}
                  </div>
                  <span className="text-xs text-gray-400">{formatSize(upload.file.size)}</span>
                </div>
              </Card>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search files..."
            className="pl-9"
          />
        </div>
        <div className="flex gap-1.5 items-center flex-wrap">
          {TYPE_FILTERS.map(filter => {
            const Icon = filter.icon
            return (
              <Button
                key={filter.value}
                variant={typeFilter === filter.value ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTypeFilter(filter.value)}
                className={typeFilter === filter.value
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'text-gray-600 hover:text-emerald-600'
                }
              >
                <Icon className="w-3.5 h-3.5 mr-1.5" />
                {filter.label}
              </Button>
            )
          })}
        </div>
        <div className="flex gap-1 border rounded-lg p-0.5">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('grid')}
            className={viewMode === 'grid' ? 'bg-emerald-600 hover:bg-emerald-700 h-7 w-7 p-0' : 'h-7 w-7 p-0'}
          >
            <Grid3X3 className="w-3.5 h-3.5" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('list')}
            className={viewMode === 'list' ? 'bg-emerald-600 hover:bg-emerald-700 h-7 w-7 p-0' : 'h-7 w-7 p-0'}
          >
            <List className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex gap-4">
        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Folders */}
          {folders.length > 0 && (
            <div className="mb-4">
              <h3 className="text-sm font-medium text-gray-500 mb-2 flex items-center gap-1.5">
                <FolderOpen className="w-3.5 h-3.5" /> Folders ({folders.length})
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {folders.map((folder) => (
                  <motion.button
                    key={folder.id}
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigateToFolder(folder.id, folder.name)}
                    className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-200 bg-white hover:border-emerald-300 hover:shadow-md transition-all"
                  >
                    <FolderOpen className="w-8 h-8 text-amber-500" />
                    <span className="text-xs font-medium text-gray-700 text-center truncate w-full">
                      {folder.name}
                    </span>
                    <span className="text-[10px] text-gray-400">
                      {folder._count.files} file{folder._count.files !== 1 ? 's' : ''}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {/* Loading */}
          {loading ? (
            <div className={viewMode === 'grid'
              ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3'
              : 'space-y-2'
            }>
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className={viewMode === 'grid'
                  ? 'aspect-square bg-gray-100 rounded-xl animate-pulse'
                  : 'h-16 bg-gray-100 rounded-lg animate-pulse'
                } />
              ))}
            </div>
          ) : files.length === 0 && folders.length === 0 ? (
            /* Empty State */
            <div className="text-center py-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <FolderOpen className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p className="text-lg font-medium text-gray-500 mb-1">No media files found</p>
                <p className="text-sm text-gray-400 mb-4">
                  {search || typeFilter
                    ? 'Try adjusting your search or filters'
                    : 'Upload your first file to get started'}
                </p>
                {!search && !typeFilter && (
                  <Button
                    onClick={() => setShowUploadArea(true)}
                    className="bg-emerald-600 hover:bg-emerald-700"
                  >
                    <Upload className="w-4 h-4 mr-2" /> Upload Files
                  </Button>
                )}
              </motion.div>
            </div>
          ) : files.length === 0 && folders.length > 0 ? (
            <div className="text-center py-10">
              <Info className="w-8 h-8 mx-auto mb-2 text-gray-300" />
              <p className="text-sm text-gray-400">No files in this folder</p>
            </div>
          ) : viewMode === 'grid' ? (
            /* Grid View */
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {files.map((file, i) => {
                const Icon = getFileIcon(file.type)
                return (
                  <motion.div
                    key={file.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.02, duration: 0.2 }}
                    whileHover={{ y: -3 }}
                    onClick={() => openFileDetail(file)}
                    className={`group relative border rounded-xl overflow-hidden cursor-pointer transition-all hover:shadow-lg ${
                      selectedFile?.id === file.id
                        ? 'border-emerald-400 ring-2 ring-emerald-200'
                        : 'border-gray-200 hover:border-emerald-300'
                    }`}
                  >
                    <div className="aspect-square bg-gray-50 flex items-center justify-center overflow-hidden">
                      {file.type === 'image' ? (
                        <img
                          src={file.url}
                          alt={file.alt || file.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <Icon className="w-10 h-10 text-gray-400" />
                          <span className="text-[10px] text-gray-400 uppercase font-medium">
                            {file.mimeType.split('/').pop()}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-2.5">
                      <p className="text-xs font-medium text-gray-900 truncate">{file.name}</p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-[10px] text-gray-400">{formatSize(file.size)}</span>
                        <Badge className={`text-[9px] px-1.5 py-0 ${getTypeColor(file.type)}`}>
                          {file.type}
                        </Badge>
                      </div>
                    </div>

                    {/* Hover Actions */}
                    <div className="absolute top-1 right-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => { e.stopPropagation(); copyUrl(file.url) }}
                        className="p-1.5 rounded-lg bg-white/90 shadow-sm hover:bg-white text-gray-600 hover:text-emerald-600 transition-colors"
                        title="Copy URL"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                          <button className="p-1.5 rounded-lg bg-white/90 shadow-sm hover:bg-white text-gray-600 transition-colors">
                            <MoreVertical className="w-3 h-3" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-44">
                          <DropdownMenuItem onClick={(e) => { e.stopPropagation(); copyUrl(file.url) }}>
                            <Copy className="w-4 h-4 mr-2" /> Copy URL
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation()
                            setEditNameTarget(file)
                            setEditName(file.name)
                            setEditNameDialog(true)
                          }}>
                            <Pencil className="w-4 h-4 mr-2" /> Rename
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation()
                            setMoveTarget(file)
                            setMoveFolderId(file.folderId)
                            setMoveDialog(true)
                          }}>
                            <ArrowRight className="w-4 h-4 mr-2" /> Move to...
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            variant="destructive"
                            onClick={(e) => {
                              e.stopPropagation()
                              setDeleteTarget(file)
                              setDeleteDialog(true)
                            }}
                          >
                            <Trash2 className="w-4 h-4 mr-2" /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          ) : (
            /* List View */
            <div className="space-y-1.5">
              {files.map((file, i) => {
                const Icon = getFileIcon(file.type)
                return (
                  <motion.div
                    key={file.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.02, duration: 0.2 }}
                    onClick={() => openFileDetail(file)}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all hover:shadow-sm ${
                      selectedFile?.id === file.id
                        ? 'border-emerald-400 bg-emerald-50/50'
                        : 'border-gray-200 hover:border-emerald-300 bg-white'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center flex-shrink-0 overflow-hidden">
                      {file.type === 'image' ? (
                        <img src={file.url} alt={file.alt || file.name} className="w-full h-full object-cover" loading="lazy" />
                      ) : (
                        <Icon className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Badge className={`text-[9px] px-1.5 py-0 ${getTypeColor(file.type)}`}>
                          {file.type}
                        </Badge>
                        <span className="text-[10px] text-gray-400">{formatSize(file.size)}</span>
                        <span className="text-[10px] text-gray-400">{formatDate(file.createdAt)}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0 text-gray-400 hover:text-emerald-600"
                        onClick={(e) => { e.stopPropagation(); copyUrl(file.url) }}
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-gray-400">
                            <MoreVertical className="w-3.5 h-3.5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-44">
                          <DropdownMenuItem onClick={(e) => { e.stopPropagation(); copyUrl(file.url) }}>
                            <Copy className="w-4 h-4 mr-2" /> Copy URL
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation()
                            setEditNameTarget(file)
                            setEditName(file.name)
                            setEditNameDialog(true)
                          }}>
                            <Pencil className="w-4 h-4 mr-2" /> Rename
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation()
                            setMoveTarget(file)
                            setMoveFolderId(file.folderId)
                            setMoveDialog(true)
                          }}>
                            <ArrowRight className="w-4 h-4 mr-2" /> Move to...
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            variant="destructive"
                            onClick={(e) => {
                              e.stopPropagation()
                              setDeleteTarget(file)
                              setDeleteDialog(true)
                            }}
                          >
                            <Trash2 className="w-4 h-4 mr-2" /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-6 pt-4 border-t">
              <p className="text-sm text-gray-500">
                Showing {((page - 1) * pageSize) + 1}-{Math.min(page * pageSize, total)} of {total} files
              </p>
              <div className="flex gap-1.5">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  className="text-xs"
                >
                  Previous
                </Button>
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                  let pageNum: number
                  if (totalPages <= 5) {
                    pageNum = i + 1
                  } else if (page <= 3) {
                    pageNum = i + 1
                  } else if (page >= totalPages - 2) {
                    pageNum = totalPages - 4 + i
                  } else {
                    pageNum = page - 2 + i
                  }
                  return (
                    <Button
                      key={pageNum}
                      variant={page === pageNum ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setPage(pageNum)}
                      className={`text-xs w-8 h-8 p-0 ${page === pageNum ? 'bg-emerald-600 hover:bg-emerald-700' : ''}`}
                    >
                      {pageNum}
                    </Button>
                  )
                })}
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  className="text-xs"
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* File Details Panel */}
        <AnimatePresence>
          {detailOpen && selectedFile && (
            <motion.div
              initial={{ opacity: 0, x: 20, width: 0 }}
              animate={{ opacity: 1, x: 0, width: 320 }}
              exit={{ opacity: 0, x: 20, width: 0 }}
              transition={{ duration: 0.3 }}
              className="hidden lg:block flex-shrink-0 overflow-hidden"
            >
              <Card className="p-0 overflow-hidden sticky top-4">
                {/* Preview */}
                <div className="aspect-video bg-gray-100 flex items-center justify-center overflow-hidden">
                  {selectedFile.type === 'image' ? (
                    <img
                      src={selectedFile.url}
                      alt={selectedFile.alt || selectedFile.name}
                      className="w-full h-full object-cover"
                    />
                  ) : selectedFile.type === 'video' ? (
                    <Video className="w-12 h-12 text-amber-500" />
                  ) : (
                    <FileText className="w-12 h-12 text-gray-400" />
                  )}
                </div>

                {/* Close Button */}
                <button
                  onClick={() => { setDetailOpen(false); setSelectedFile(null) }}
                  className="absolute top-2 right-2 p-1.5 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>

                {/* Info */}
                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 truncate" title={selectedFile.name}>
                      {selectedFile.name}
                    </h3>
                    <Badge className={`text-[10px] mt-1 ${getTypeColor(selectedFile.type)}`}>
                      {selectedFile.type}
                    </Badge>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Size</span>
                      <span className="text-gray-900 font-medium">{formatSize(selectedFile.size)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Type</span>
                      <span className="text-gray-900 font-medium">{selectedFile.mimeType}</span>
                    </div>
                    {selectedFile.width && selectedFile.height && (
                      <div className="flex justify-between">
                        <span className="text-gray-500">Dimensions</span>
                        <span className="text-gray-900 font-medium">{selectedFile.width} × {selectedFile.height}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-gray-500">Date</span>
                      <span className="text-gray-900 font-medium">{formatDate(selectedFile.createdAt)}</span>
                    </div>
                    {selectedFile.folder && (
                      <div className="flex justify-between">
                        <span className="text-gray-500">Folder</span>
                        <span className="text-gray-900 font-medium">{selectedFile.folder.name}</span>
                      </div>
                    )}
                  </div>

                  {/* URL */}
                  <div>
                    <label className="text-xs text-gray-500 block mb-1">URL</label>
                    <div className="flex gap-1">
                      <Input
                        readOnly
                        value={selectedFile.url}
                        className="text-xs h-8 bg-gray-50"
                      />
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 w-8 p-0 flex-shrink-0 border-emerald-200 text-emerald-600 hover:bg-emerald-50"
                        onClick={() => copyUrl(selectedFile.url)}
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 text-xs border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                      onClick={() => {
                        setEditNameTarget(selectedFile)
                        setEditName(selectedFile.name)
                        setEditNameDialog(true)
                      }}
                    >
                      <Pencil className="w-3 h-3 mr-1" /> Rename
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 text-xs border-red-200 text-red-600 hover:bg-red-50"
                      onClick={() => {
                        setDeleteTarget(selectedFile)
                        setDeleteDialog(true)
                      }}
                    >
                      <Trash2 className="w-3 h-3 mr-1" /> Delete
                    </Button>
                  </div>

                  <Button
                    size="sm"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-xs"
                    onClick={() => copyUrl(selectedFile.url)}
                  >
                    <Copy className="w-3 h-3 mr-1.5" /> Copy URL to Clipboard
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Dialogs ────────────────────────────────────────── */}

      {/* New Folder Dialog */}
      <Dialog open={newFolderDialog} onOpenChange={setNewFolderDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FolderPlus className="w-5 h-5 text-emerald-600" />
              Create New Folder
            </DialogTitle>
            <DialogDescription>
              Create a new folder in {currentFolderId ? 'the current folder' : 'the root directory'}.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <Input
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="Folder name"
              onKeyDown={(e) => e.key === 'Enter' && handleCreateFolder()}
              autoFocus
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setNewFolderDialog(false)}>Cancel</Button>
            <Button
              onClick={handleCreateFolder}
              disabled={!newFolderName.trim()}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              Create Folder
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialog} onOpenChange={setDeleteDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <Trash2 className="w-5 h-5" />
              Delete File
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to delete <strong>{deleteTarget?.name}</strong>? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialog(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDeleteFile}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Rename Dialog */}
      <Dialog open={editNameDialog} onOpenChange={setEditNameDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Pencil className="w-5 h-5 text-emerald-600" />
              Rename File
            </DialogTitle>
            <DialogDescription>
              Enter a new name for this file.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <Input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleRenameFile()}
              autoFocus
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditNameDialog(false)}>Cancel</Button>
            <Button
              onClick={handleRenameFile}
              disabled={!editName.trim()}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Move File Dialog */}
      <Dialog open={moveDialog} onOpenChange={setMoveDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ArrowUpDown className="w-5 h-5 text-emerald-600" />
              Move File
            </DialogTitle>
            <DialogDescription>
              Choose a folder to move <strong>{moveTarget?.name}</strong> to.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 py-2 max-h-60 overflow-y-auto">
            <button
              onClick={() => setMoveFolderId(null)}
              className={`w-full text-left p-3 rounded-lg border transition-all flex items-center gap-2 ${
                moveFolderId === null
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                  : 'border-gray-200 hover:border-emerald-300'
              }`}
            >
              <Home className="w-4 h-4" />
              <span className="text-sm font-medium">Root Directory</span>
            </button>
            {folders.map(folder => (
              <button
                key={folder.id}
                onClick={() => setMoveFolderId(folder.id)}
                className={`w-full text-left p-3 rounded-lg border transition-all flex items-center gap-2 ${
                  moveFolderId === folder.id
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                    : 'border-gray-200 hover:border-emerald-300'
                }`}
              >
                <FolderOpen className="w-4 h-4 text-amber-500" />
                <span className="text-sm font-medium">{folder.name}</span>
                <span className="text-xs text-gray-400 ml-auto">{folder._count.files} files</span>
              </button>
            ))}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setMoveDialog(false)}>Cancel</Button>
            <Button
              onClick={handleMoveFile}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              Move Here
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
