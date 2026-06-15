'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Copy, Pencil, Trash2, MoreVertical, ArrowRight, FileText, Video, Music } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger, DropdownMenuSeparator
} from '@/components/ui/dropdown-menu'
import { getTypeColor, formatSize, formatDate } from './utils'
import type { MediaFile } from './types'

interface MediaFileRowProps {
  file: MediaFile
  isSelected: boolean
  onSelect: (file: MediaFile) => void
  onCopyUrl: (url: string) => void
  onRename: (file: MediaFile) => void
  onMove: (file: MediaFile) => void
  onDelete: (file: MediaFile) => void
}

export default function MediaFileRow({
  file,
  isSelected,
  onSelect,
  onCopyUrl,
  onRename,
  onMove,
  onDelete,
}: MediaFileRowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2 }}
      onClick={() => onSelect(file)}
      className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all hover:shadow-sm ${
        isSelected
          ? 'border-emerald-400 bg-emerald-50/50'
          : 'border-gray-200 hover:border-emerald-300 bg-white'
      }`}
    >
      <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center flex-shrink-0 overflow-hidden">
        {file.type === 'image' ? (
          <img src={file.url} alt={file.alt || file.name} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          file.type === 'video' ? <Video className="w-5 h-5 text-gray-400" /> : file.type === 'audio' ? <Music className="w-5 h-5 text-gray-400" /> : <FileText className="w-5 h-5 text-gray-400" />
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
          onClick={(e) => { e.stopPropagation(); onCopyUrl(file.url) }}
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
