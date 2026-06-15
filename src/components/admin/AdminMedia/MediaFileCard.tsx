'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Copy, Pencil, Trash2, MoreVertical, ArrowRight, FileText, Video, Music } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger, DropdownMenuSeparator
} from '@/components/ui/dropdown-menu'
import { getTypeColor, formatSize } from './utils'
import type { MediaFile } from './types'

interface MediaFileCardProps {
  file: MediaFile
  isSelected: boolean
  onSelect: (file: MediaFile) => void
  onCopyUrl: (url: string) => void
  onRename: (file: MediaFile) => void
  onMove: (file: MediaFile) => void
  onDelete: (file: MediaFile) => void
}

export default function MediaFileCard({
  file,
  isSelected,
  onSelect,
  onCopyUrl,
  onRename,
  onMove,
  onDelete,
}: MediaFileCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      whileHover={{ y: -3 }}
      onClick={() => onSelect(file)}
      className={`group relative border rounded-xl overflow-hidden cursor-pointer transition-all hover:shadow-lg ${
        isSelected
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
            {file.type === 'video' ? <Video className="w-10 h-10 text-gray-400" /> : file.type === 'audio' ? <Music className="w-10 h-10 text-gray-400" /> : <FileText className="w-10 h-10 text-gray-400" />}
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
          onClick={(e) => { e.stopPropagation(); onCopyUrl(file.url) }}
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
            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onCopyUrl(file.url) }}>
              <Copy className="w-4 h-4 mr-2" /> Copy URL
            </DropdownMenuItem>
            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onRename(file) }}>
              <Pencil className="w-4 h-4 mr-2" /> Rename
            </DropdownMenuItem>
            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onMove(file) }}>
              <ArrowRight className="w-4 h-4 mr-2" /> Move to...
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onClick={(e) => { e.stopPropagation(); onDelete(file) }}
            >
              <Trash2 className="w-4 h-4 mr-2" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </motion.div>
  )
}
