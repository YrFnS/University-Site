'use client'

import React, { useState, useRef, useCallback } from 'react'
import {
  Bold, Italic, Underline, Heading1, Heading2, Heading3,
  List, ListOrdered, Link, Quote, Code, Eye, Edit3,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import ReactMarkdown from 'react-markdown'

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  readOnly?: boolean
  error?: boolean
}

const toolbarGroups = [
  {
    items: [
      { icon: Heading1, label: 'Heading 1', action: 'h1', prefix: '# ' },
      { icon: Heading2, label: 'Heading 2', action: 'h2', prefix: '## ' },
      { icon: Heading3, label: 'Heading 3', action: 'h3', prefix: '### ' },
    ],
  },
  {
    items: [
      { icon: Bold, label: 'Bold', action: 'bold', prefix: '**', suffix: '**' },
      { icon: Italic, label: 'Italic', action: 'italic', prefix: '_', suffix: '_' },
      { icon: Underline, label: 'Underline', action: 'underline', prefix: '<u>', suffix: '</u>' },
      { icon: Code, label: 'Code', action: 'code', prefix: '`', suffix: '`' },
    ],
  },
  {
    items: [
      { icon: List, label: 'Unordered List', action: 'ul', prefix: '- ' },
      { icon: ListOrdered, label: 'Ordered List', action: 'ol', prefix: '1. ' },
      { icon: Quote, label: 'Blockquote', action: 'quote', prefix: '> ' },
    ],
  },
  {
    items: [
      { icon: Link, label: 'Link', action: 'link' },
    ],
  },
]

export default function RichTextEditor({ value, onChange, placeholder, readOnly, error }: RichTextEditorProps) {
  const [mode, setMode] = useState<'edit' | 'preview'>('edit')
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [linkDialogOpen, setLinkDialogOpen] = useState(false)
  const [linkUrl, setLinkUrl] = useState('')
  const [linkText, setLinkText] = useState('')

  const insertMarkdown = useCallback((prefix: string, suffix: string = '') => {
    const textarea = textareaRef.current
    if (!textarea || readOnly) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = value.substring(start, end)
    const newText = value.substring(0, start) + prefix + selectedText + suffix + value.substring(end)

    onChange(newText)

    // Set cursor position after the operation
    requestAnimationFrame(() => {
      textarea.focus()
      if (selectedText) {
        textarea.setSelectionRange(start + prefix.length, end + prefix.length)
      } else {
        textarea.setSelectionRange(start + prefix.length, start + prefix.length)
      }
    })
  }, [value, onChange, readOnly])

  const insertAtLineStart = useCallback((prefix: string) => {
    const textarea = textareaRef.current
    if (!textarea || readOnly) return

    const start = textarea.selectionStart
    const lineStart = value.lastIndexOf('\n', start - 1) + 1
    const newText = value.substring(0, lineStart) + prefix + value.substring(lineStart)

    onChange(newText)

    requestAnimationFrame(() => {
      textarea.focus()
      textarea.setSelectionRange(start + prefix.length, start + prefix.length)
    })
  }, [value, onChange, readOnly])

  const handleToolbarAction = useCallback((action: string) => {
    if (readOnly) return

    const allItems = toolbarGroups.flatMap(g => g.items)
    const item = allItems.find(i => i.action === action)

    if (item) {
      if ('prefix' in item && 'suffix' in item) {
        insertMarkdown(item.prefix!, item.suffix)
      } else if ('prefix' in item) {
        insertAtLineStart(item.prefix!)
      }
    }

    if (action === 'link') {
      setLinkDialogOpen(true)
      setLinkUrl('')
      setLinkText('')
    }
  }, [insertMarkdown, insertAtLineStart, readOnly])

  const insertLink = useCallback(() => {
    if (!linkUrl) return
    const markdown = `[${linkText || linkUrl}](${linkUrl})`
    insertMarkdown(markdown)
    setLinkDialogOpen(false)
    setLinkUrl('')
    setLinkText('')
  }, [linkUrl, linkText, insertMarkdown])

  // Handle keyboard shortcuts
  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (readOnly) return

    if (e.ctrlKey || e.metaKey) {
      switch (e.key) {
        case 'b':
          e.preventDefault()
          insertMarkdown('**', '**')
          break
        case 'i':
          e.preventDefault()
          insertMarkdown('_', '_')
          break
        case 'u':
          e.preventDefault()
          insertMarkdown('<u>', '</u>')
          break
        case 'k':
          e.preventDefault()
          setLinkDialogOpen(true)
          setLinkUrl('')
          setLinkText('')
          break
      }
    }

    // Tab support
    if (e.key === 'Tab') {
      e.preventDefault()
      insertMarkdown('  ')
    }
  }, [insertMarkdown, readOnly])

  if (readOnly) {
    return (
      <div className={`rounded-md border min-h-[120px] p-3 bg-gray-50 ${error ? 'border-red-300' : 'border-gray-200'}`}>
        {value ? (
          <div className="prose prose-sm max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-emerald-600 prose-code:text-amber-700 prose-blockquote:border-emerald-500">
            <ReactMarkdown>{value}</ReactMarkdown>
          </div>
        ) : (
          <span className="text-gray-400 text-sm">No content</span>
        )}
      </div>
    )
  }

  return (
    <div className={`relative rounded-md border overflow-hidden transition-colors ${error ? 'border-red-300 ring-1 ring-red-200' : 'border-gray-200 focus-within:border-emerald-400 focus-within:ring-1 focus-within:ring-emerald-200'}`}>
      {/* Toolbar */}
      <div className="flex items-center gap-0.5 px-2 py-1.5 bg-gray-50 border-b border-gray-200 flex-wrap">
        {toolbarGroups.map((group, gi) => (
          <React.Fragment key={gi}>
            {gi > 0 && <div className="w-px h-5 bg-gray-200 mx-1" />}
            {group.items.map((item) => (
              <button
                key={item.action}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => handleToolbarAction(item.action)}
                className="p-1.5 rounded hover:bg-emerald-50 hover:text-emerald-700 text-gray-500 transition-colors"
                title={item.label}
              >
                <item.icon className="w-4 h-4" />
              </button>
            ))}
          </React.Fragment>
        ))}

        {/* Divider + Mode Toggle */}
        <div className="w-px h-5 bg-gray-200 mx-1" />
        <div className="flex items-center ml-auto gap-0.5">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setMode('edit')}
            className={`p-1.5 rounded transition-colors ${mode === 'edit' ? 'bg-emerald-100 text-emerald-700' : 'text-gray-400 hover:bg-gray-100 hover:text-gray-600'}`}
            title="Edit mode"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setMode('preview')}
            className={`p-1.5 rounded transition-colors ${mode === 'preview' ? 'bg-amber-100 text-amber-700' : 'text-gray-400 hover:bg-gray-100 hover:text-gray-600'}`}
            title="Preview mode"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Editor / Preview Area */}
      <AnimatePresence mode="wait">
        {mode === 'edit' ? (
          <motion.textarea
            key="editor"
            ref={textareaRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder || 'Write your content here... (Markdown supported)'}
            className="w-full min-h-[250px] p-3 text-sm text-gray-900 bg-white resize-y focus:outline-none font-mono leading-relaxed placeholder:text-gray-400"
          />
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="min-h-[250px] p-3 bg-white prose prose-sm max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-emerald-600 prose-code:text-amber-700 prose-blockquote:border-emerald-500 prose-li:text-gray-700 overflow-y-auto"
          >
            {value ? (
              <ReactMarkdown>{value}</ReactMarkdown>
            ) : (
              <span className="text-gray-400 text-sm">Nothing to preview</span>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Status Bar */}
      <div className="flex items-center justify-between px-3 py-1 bg-gray-50 border-t border-gray-200 text-xs text-gray-400">
        <span>{value.length} characters</span>
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          Markdown
        </span>
      </div>

      {/* Link Dialog */}
      <AnimatePresence>
        {linkDialogOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-10 bg-white rounded-lg shadow-lg border border-gray-200 p-3 mt-1 w-72"
          >
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Link text (optional)"
                value={linkText}
                onChange={(e) => setLinkText(e.target.value)}
                className="w-full px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:border-emerald-400"
              />
              <input
                type="url"
                placeholder="https://example.com"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                className="w-full px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:border-emerald-400"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') insertLink()
                }}
              />
              <div className="flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setLinkDialogOpen(false)}
                  className="px-2 py-1 text-xs text-gray-500 hover:text-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={insertLink}
                  className="px-2 py-1 text-xs bg-emerald-600 text-white rounded hover:bg-emerald-700"
                >
                  Insert
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
