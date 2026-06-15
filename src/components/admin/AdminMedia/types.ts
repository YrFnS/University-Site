export interface MediaFile {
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

export interface MediaFolder {
  id: string
  name: string
  parentId: string | null
  _count: { files: number; children: number }
  createdAt: string
}

export interface UploadProgress {
  id: string
  file: File
  progress: number
  status: 'uploading' | 'success' | 'error'
  error?: string
}

export interface FolderBreadcrumb {
  id: string | null
  name: string
}
