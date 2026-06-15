'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Video, FileText, X, Copy, Pencil, Trash2 } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { getTypeColor, formatSize, formatDate } from './utils'
import type { MediaFile } from './types'

interface MediaFileDetailProps {
  file: MediaFile
  onClose: () => void
  onCopyUrl: (url: string) => void
  onRename: (file: MediaFile) => void
  onDelete: (file: MediaFile) => void
}

export default function MediaFileDetail({
  file,
  onClose,
  onCopyUrl,
  onRename,
  onDelete,
}: MediaFileDetailProps) {
  return (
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
          {file.type === 'image' ? (
            <img
              src={file.url}
              alt={file.alt || file.name}
              className="w-full h-full object-cover"
            />
          ) : file.type === 'video' ? (
            <Video className="w-12 h-12 text-amber-500" />
          ) : (
            <FileText className="w-12 h-12 text-gray-400" />
          )}
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 p-1.5 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>

        {/* Info */}
        <div className="p-4 space-y-3">
          <div>
            <h3 className="text-sm font-semibold text-gray-900 truncate" title={file.name}>
              {file.name}
            </h3>
            <Badge className={`text-[10px] mt-1 ${getTypeColor(file.type)}`}>
              {file.type}
            </Badge>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-500">Size</span>
              <span className="text-gray-900 font-medium">{formatSize(file.size)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Type</span>
              <span className="text-gray-900 font-medium">{file.mimeType}</span>
            </div>
            {file.width && file.height && (
              <div className="flex justify-between">
                <span className="text-gray-500">Dimensions</span>
                <span className="text-gray-900 font-medium">{file.width} × {file.height}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-500">Date</span>
              <span className="text-gray-900 font-medium">{formatDate(file.createdAt)}</span>
            </div>
            {file.folder && (
              <div className="flex justify-between">
                <span className="text-gray-500">Folder</span>
                <span className="text-gray-900 font-medium">{file.folder.name}</span>
              </div>
            )}
          </div>

          {/* URL */}
          <div>
            <label className="text-xs text-gray-500 block mb-1">URL</label>
            <div className="flex gap-1">
              <Input
                readOnly
                value={file.url}
                className="text-xs h-8 bg-gray-50"
              />
              <Button
                size="sm"
                variant="outline"
                className="h-8 w-8 p-0 flex-shrink-0 border-emerald-200 text-emerald-600 hover:bg-emerald-50"
                onClick={() => onCopyUrl(file.url)}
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
              onClick={() => onRename(file)}
            >
              <Pencil className="w-3 h-3 mr-1" /> Rename
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="flex-1 text-xs border-red-200 text-red-600 hover:bg-red-50"
              onClick={() => onDelete(file)}
            >
              <Trash2 className="w-3 h-3 mr-1" /> Delete
            </Button>
          </div>

          <Button
            size="sm"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-xs"
            onClick={() => onCopyUrl(file.url)}
          >
            <Copy className="w-3 h-3 mr-1.5" /> Copy URL to Clipboard
          </Button>
        </div>
      </Card>
    </motion.div>
  )
}
