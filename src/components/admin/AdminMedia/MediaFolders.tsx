'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { FolderOpen } from 'lucide-react'
import type { MediaFolder } from './types'

interface MediaFoldersProps {
  folders: MediaFolder[]
  onNavigate: (folderId: string, folderName: string) => void
}

export default function MediaFolders({
  folders,
  onNavigate,
}: MediaFoldersProps) {
  if (folders.length === 0) return null

  return (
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
            onClick={() => onNavigate(folder.id, folder.name)}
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
  )
}
