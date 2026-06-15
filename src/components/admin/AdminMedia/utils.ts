import {
  Image, FileText, Video, Music, FolderOpen,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const formatSize = (bytes: number) => {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

export const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric'
  })
}

export const getFileIcon = (type: string): LucideIcon => {
  switch (type) {
    case 'image': return Image
    case 'video': return Video
    case 'audio': return Music
    default: return FileText
  }
}

export const getTypeColor = (type: string) => {
  switch (type) {
    case 'image': return 'bg-emerald-100 text-emerald-700'
    case 'video': return 'bg-amber-100 text-amber-700'
    case 'audio': return 'bg-purple-100 text-purple-700'
    default: return 'bg-gray-100 text-gray-700'
  }
}

export interface TypeFilter {
  value: string
  label: string
  icon: LucideIcon
}

export const TYPE_FILTERS: TypeFilter[] = [
  { value: '', label: 'All Files', icon: FolderOpen },
  { value: 'image', label: 'Images', icon: Image },
  { value: 'video', label: 'Videos', icon: Video },
  { value: 'document', label: 'Documents', icon: FileText },
]
