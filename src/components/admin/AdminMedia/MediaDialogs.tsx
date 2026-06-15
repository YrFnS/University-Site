'use client'

import React from 'react'
import {
  Trash2, Pencil, FolderPlus, ArrowUpDown, Home, FolderOpen
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
  DialogFooter, DialogDescription
} from '@/components/ui/dialog'
import type { MediaFile, MediaFolder } from './types'

// ── New Folder Dialog ──────────────────────────────────────────

interface NewFolderDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  folderName: string
  onFolderNameChange: (name: string) => void
  onSubmit: () => void
  isCurrentFolder: boolean
}

export function NewFolderDialog({
  open,
  onOpenChange,
  folderName,
  onFolderNameChange,
  onSubmit,
  isCurrentFolder,
}: NewFolderDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FolderPlus className="w-5 h-5 text-emerald-600" />
            Create New Folder
          </DialogTitle>
          <DialogDescription>
            Create a new folder in {isCurrentFolder ? 'the current folder' : 'the root directory'}.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3 py-2">
          <Input
            value={folderName}
            onChange={(e) => onFolderNameChange(e.target.value)}
            placeholder="Folder name"
            onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
            autoFocus
          />
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button
            onClick={onSubmit}
            disabled={!folderName.trim()}
            className="bg-emerald-600 hover:bg-emerald-700"
          >
            Create Folder
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// ── Delete File Dialog ─────────────────────────────────────────

interface DeleteFileDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  target: MediaFile | null
  onDelete: () => void
}

export function DeleteFileDialog({
  open,
  onOpenChange,
  target,
  onDelete,
}: DeleteFileDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600">
            <Trash2 className="w-5 h-5" />
            Delete File
          </DialogTitle>
          <DialogDescription>
            Are you sure you want to delete <strong>{target?.name}</strong>? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button variant="destructive" onClick={onDelete}>
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// ── Rename File Dialog ─────────────────────────────────────────

interface RenameFileDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  name: string
  onNameChange: (name: string) => void
  onRename: () => void
}

export function RenameFileDialog({
  open,
  onOpenChange,
  name,
  onNameChange,
  onRename,
}: RenameFileDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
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
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onRename()}
            autoFocus
          />
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button
            onClick={onRename}
            disabled={!name.trim()}
            className="bg-emerald-600 hover:bg-emerald-700"
          >
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// ── Move File Dialog ───────────────────────────────────────────

interface MoveFileDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  target: MediaFile | null
  selectedFolderId: string | null
  onSelectedFolderChange: (folderId: string | null) => void
  onMove: () => void
  folders: MediaFolder[]
}

export function MoveFileDialog({
  open,
  onOpenChange,
  target,
  selectedFolderId,
  onSelectedFolderChange,
  onMove,
  folders,
}: MoveFileDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ArrowUpDown className="w-5 h-5 text-emerald-600" />
            Move File
          </DialogTitle>
          <DialogDescription>
            Choose a folder to move <strong>{target?.name}</strong> to.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2 py-2 max-h-60 overflow-y-auto">
          <button
            onClick={() => onSelectedFolderChange(null)}
            className={`w-full text-left p-3 rounded-lg border transition-all flex items-center gap-2 ${
              selectedFolderId === null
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
              onClick={() => onSelectedFolderChange(folder.id)}
              className={`w-full text-left p-3 rounded-lg border transition-all flex items-center gap-2 ${
                selectedFolderId === folder.id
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
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button
            onClick={onMove}
            className="bg-emerald-600 hover:bg-emerald-700"
          >
            Move Here
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
