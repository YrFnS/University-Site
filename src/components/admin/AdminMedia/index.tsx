'use client'

import React, { useEffect, useState, useRef, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Upload, Search, FolderOpen,
  Grid3X3, List, ChevronRight, Home, FolderPlus, Info
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink,
  BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { toast } from 'sonner'

import MediaUploadArea from './MediaUploadArea'
import MediaFileCard from './MediaFileCard'
import MediaFileRow from './MediaFileRow'
import MediaFileDetail from './MediaFileDetail'
import MediaFolders from './MediaFolders'
import {
  NewFolderDialog,
  DeleteFileDialog,
  RenameFileDialog,
  MoveFileDialog,
} from './MediaDialogs'
import { TYPE_FILTERS } from './utils'
import type { MediaFile, MediaFolder, UploadProgress, FolderBreadcrumb } from './types'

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

  // ── Dialog action helpers ─────────────────────────────────

  const onRenameFromFile = (file: MediaFile) => {
    setEditNameTarget(file)
    setEditName(file.name)
    setEditNameDialog(true)
  }

  const onMoveFromFile = (file: MediaFile) => {
    setMoveTarget(file)
    setMoveFolderId(file.folderId)
    setMoveDialog(true)
  }

  const onDeleteFromFile = (file: MediaFile) => {
    setDeleteTarget(file)
    setDeleteDialog(true)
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

      {/* Upload Area & Progress */}
      <MediaUploadArea
        isDragging={isDragging}
        showUploadArea={showUploadArea}
        uploads={uploads}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onUploadClick={() => fileInputRef.current?.click()}
        fileInputRef={fileInputRef}
        onFileChange={(e) => e.target.files && handleFileUpload(e.target.files)}
      />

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
          <MediaFolders folders={folders} onNavigate={navigateToFolder} />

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
              {files.map((file) => (
                <MediaFileCard
                  key={file.id}
                  file={file}
                  isSelected={selectedFile?.id === file.id}
                  onSelect={openFileDetail}
                  onCopyUrl={copyUrl}
                  onRename={onRenameFromFile}
                  onMove={onMoveFromFile}
                  onDelete={onDeleteFromFile}
                />
              ))}
            </div>
          ) : (
            /* List View */
            <div className="space-y-1.5">
              {files.map((file) => (
                <MediaFileRow
                  key={file.id}
                  file={file}
                  isSelected={selectedFile?.id === file.id}
                  onSelect={openFileDetail}
                  onCopyUrl={copyUrl}
                  onRename={onRenameFromFile}
                  onMove={onMoveFromFile}
                  onDelete={onDeleteFromFile}
                />
              ))}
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
            <MediaFileDetail
              file={selectedFile}
              onClose={() => { setDetailOpen(false); setSelectedFile(null) }}
              onCopyUrl={copyUrl}
              onRename={onRenameFromFile}
              onDelete={onDeleteFromFile}
            />
          )}
        </AnimatePresence>
      </div>

      {/* ── Dialogs ────────────────────────────────────────── */}

      <NewFolderDialog
        open={newFolderDialog}
        onOpenChange={setNewFolderDialog}
        folderName={newFolderName}
        onFolderNameChange={setNewFolderName}
        onSubmit={handleCreateFolder}
        isCurrentFolder={!!currentFolderId}
      />

      <DeleteFileDialog
        open={deleteDialog}
        onOpenChange={setDeleteDialog}
        target={deleteTarget}
        onDelete={handleDeleteFile}
      />

      <RenameFileDialog
        open={editNameDialog}
        onOpenChange={setEditNameDialog}
        name={editName}
        onNameChange={setEditName}
        onRename={handleRenameFile}
      />

      <MoveFileDialog
        open={moveDialog}
        onOpenChange={setMoveDialog}
        target={moveTarget}
        selectedFolderId={moveFolderId}
        onSelectedFolderChange={setMoveFolderId}
        onMove={handleMoveFile}
        folders={folders}
      />
    </div>
  )
}
