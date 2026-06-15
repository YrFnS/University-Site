'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, Check, X, Loader2 } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { formatSize } from './utils'
import type { UploadProgress } from './types'

interface MediaUploadAreaProps {
  isDragging: boolean
  showUploadArea: boolean
  uploads: UploadProgress[]
  onDragOver: (e: React.DragEvent) => void
  onDragLeave: (e: React.DragEvent) => void
  onDrop: (e: React.DragEvent) => void
  onUploadClick: () => void
  fileInputRef: React.RefObject<HTMLInputElement | null>
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export default function MediaUploadArea({
  isDragging,
  showUploadArea,
  uploads,
  onDragOver,
  onDragLeave,
  onDrop,
  onUploadClick,
  fileInputRef,
  onFileChange,
}: MediaUploadAreaProps) {
  return (
    <>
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
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              className={`
                relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer
                ${isDragging
                  ? 'border-emerald-500 bg-emerald-50 scale-[1.01]'
                  : 'border-gray-300 bg-gray-50/50 hover:border-emerald-400 hover:bg-emerald-50/30'
                }
              `}
              onClick={onUploadClick}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                className="hidden"
                accept="image/jpeg,image/png,image/gif,image/webp,image/svg+xml,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,video/mp4"
                onChange={onFileChange}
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
    </>
  )
}
