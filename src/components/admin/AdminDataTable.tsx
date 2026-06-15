'use client'

import React, { useState, useMemo, useCallback } from 'react'
import {
  Search, ChevronLeft, ChevronRight, Trash2, Edit, Plus, MoreHorizontal,
  RefreshCw, Download, Eye, Columns3, Trash,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'

interface Column {
  key: string
  label: string
  render?: (item: Record<string, unknown>) => React.ReactNode
  sortable?: boolean
}

interface AdminDataTableProps {
  title: string
  columns: Column[]
  data: Record<string, unknown>[]
  onAdd?: () => void
  onEdit?: (item: Record<string, unknown>) => void
  onDelete?: (item: Record<string, unknown>) => void
  onView?: (item: Record<string, unknown>) => void
  onBulkDelete?: (ids: string[]) => void
  onRefresh?: () => void
  addLabel?: string
  loading?: boolean
  searchPlaceholder?: string
}

export default function AdminDataTable({
  title,
  columns,
  data,
  onAdd,
  onEdit,
  onDelete,
  onView,
  onBulkDelete,
  onRefresh,
  addLabel = 'Add New',
  loading = false,
  searchPlaceholder = 'Search...',
}: AdminDataTableProps) {
  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [visibleColumns, setVisibleColumns] = useState<Set<string>>(
    new Set(columns.map(c => c.key))
  )

  const filtered = useMemo(() => {
    let items = [...data]
    if (search) {
      const q = search.toLowerCase()
      items = items.filter(item =>
        Object.values(item).some(v => String(v).toLowerCase().includes(q))
      )
    }
    if (sortKey) {
      items.sort((a, b) => {
        const aVal = String(a[sortKey] || '')
        const bVal = String(b[sortKey] || '')
        return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
      })
    }
    return items
  }, [data, search, sortKey, sortDir])

  const totalPages = Math.ceil(filtered.length / pageSize)
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize)

  // Reset page when search or page size changes
  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
    setSelectedIds(new Set())
  }

  const handlePageSizeChange = (size: number) => {
    setPageSize(size)
    setPage(1)
    setSelectedIds(new Set())
  }

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  // Selection
  const allVisibleIds = useMemo(() => paginated.map(item => String(item.id)).filter(Boolean), [paginated])

  const toggleSelectAll = useCallback(() => {
    setSelectedIds(prev => {
      const next = new Set(prev)
      const allSelected = allVisibleIds.every(id => next.has(id))
      if (allSelected) {
        allVisibleIds.forEach(id => next.delete(id))
      } else {
        allVisibleIds.forEach(id => next.add(id))
      }
      return next
    })
  }, [allVisibleIds])

  const toggleSelect = useCallback((id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }, [])

  const isAllSelected = allVisibleIds.length > 0 && allVisibleIds.every(id => selectedIds.has(id))
  const isSomeSelected = allVisibleIds.some(id => selectedIds.has(id)) && !isAllSelected

  // Export CSV
  const exportCSV = useCallback(() => {
    const visibleCols = columns.filter(c => visibleColumns.has(c.key))
    const header = visibleCols.map(c => c.label).join(',')
    const rows = filtered.map(item =>
      visibleCols.map(col => {
        const val = col.render ? '' : String(item[col.key] ?? '')
        return `"${val.replace(/"/g, '""')}"`
      }).join(',')
    )
    const csv = [header, ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `${title.toLowerCase().replace(/\s+/g, '-')}-export.csv`
    link.click()
    URL.revokeObjectURL(link.href)
  }, [columns, filtered, title, visibleColumns])

  // Bulk delete
  const handleBulkDelete = () => {
    if (selectedIds.size === 0) return
    if (!onBulkDelete) return
    onBulkDelete(Array.from(selectedIds))
    setSelectedIds(new Set())
  }

  const visibleCols = columns.filter(c => visibleColumns.has(c.key))

  return (
    <div className="p-4 sm:p-6 space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{title}</h2>
          <p className="text-sm text-gray-500">{data.length} items total</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {onAdd && (
            <Button onClick={onAdd} className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="w-4 h-4 mr-2" /> {addLabel}
            </Button>
          )}
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        {/* Search */}
        <div className="relative max-w-sm flex-1 w-full sm:w-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="pl-9"
          />
        </div>

        <div className="flex items-center gap-2">
          {/* Bulk Actions */}
          {selectedIds.size > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">{selectedIds.size} selected</span>
              {onBulkDelete && (
                <Button variant="destructive" size="sm" onClick={handleBulkDelete}>
                  <Trash className="w-3.5 h-3.5 mr-1" /> Delete
                </Button>
              )}
            </div>
          )}

          {/* Column Visibility */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Columns3 className="w-4 h-4 mr-1" /> Columns
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Toggle Columns</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {columns.map((col) => (
                <DropdownMenuCheckboxItem
                  key={col.key}
                  checked={visibleColumns.has(col.key)}
                  onCheckedChange={(checked) => {
                    setVisibleColumns(prev => {
                      const next = new Set(prev)
                      if (checked) next.add(col.key)
                      else next.delete(col.key)
                      return next
                    })
                  }}
                >
                  {col.label}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Export */}
          <Button variant="outline" size="sm" onClick={exportCSV} disabled={filtered.length === 0}>
            <Download className="w-4 h-4 mr-1" /> Export
          </Button>

          {/* Refresh */}
          {onRefresh && (
            <Button variant="outline" size="sm" onClick={onRefresh} disabled={loading}>
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </Button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                {/* Checkbox column */}
                <TableHead className="w-10">
                  <Checkbox
                    checked={isAllSelected ? true : isSomeSelected ? 'indeterminate' : false}
                    onCheckedChange={toggleSelectAll}
                  />
                </TableHead>
                {visibleCols.map((col) => (
                  <TableHead
                    key={col.key}
                    className={col.sortable ? 'cursor-pointer hover:bg-gray-50 select-none' : ''}
                    onClick={() => col.sortable && handleSort(col.key)}
                  >
                    <div className="flex items-center gap-1">
                      {col.label}
                      {sortKey === col.key && (
                        <span className="text-emerald-600">{sortDir === 'asc' ? '↑' : '↓'}</span>
                      )}
                    </div>
                  </TableHead>
                ))}
                {(onEdit || onDelete || onView) && <TableHead className="w-12" />}
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={visibleCols.length + 2} className="text-center py-8 text-gray-500">
                    <RefreshCw className="w-5 h-5 animate-spin mx-auto mb-2" />
                    Loading...
                  </TableCell>
                </TableRow>
              ) : paginated.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={visibleCols.length + 2} className="text-center py-8 text-gray-500">
                    No items found
                  </TableCell>
                </TableRow>
              ) : (
                paginated.map((item, i) => {
                  const itemId = String(item.id || i)
                  const isSelected = selectedIds.has(itemId)
                  return (
                    <TableRow key={itemId} className={`hover:bg-gray-50 ${isSelected ? 'bg-emerald-50/50' : ''}`}>
                      <TableCell>
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={() => toggleSelect(itemId)}
                        />
                      </TableCell>
                      {visibleCols.map((col) => (
                        <TableCell key={col.key}>
                          {col.render ? col.render(item) : String(item[col.key] ?? '-')}
                        </TableCell>
                      ))}
                      {(onEdit || onDelete || onView) && (
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              {onView && (
                                <DropdownMenuItem onClick={() => onView(item)}>
                                  <Eye className="w-4 h-4 mr-2" /> View
                                </DropdownMenuItem>
                              )}
                              {onEdit && (
                                <DropdownMenuItem onClick={() => onEdit(item)}>
                                  <Edit className="w-4 h-4 mr-2" /> Edit
                                </DropdownMenuItem>
                              )}
                              {onDelete && (
                                <DropdownMenuItem onClick={() => onDelete(item)} className="text-red-600 focus:text-red-600 focus:bg-red-50">
                                  <Trash2 className="w-4 h-4 mr-2" /> Delete
                                </DropdownMenuItem>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      )}
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-between px-4 py-3 border-t border-gray-200 gap-2">
          <div className="flex items-center gap-3">
            <p className="text-sm text-gray-500">
              Showing {filtered.length === 0 ? 0 : (page - 1) * pageSize + 1}-{Math.min(page * pageSize, filtered.length)} of {filtered.length}
            </p>
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-gray-500">Rows:</span>
              <select
                value={pageSize}
                onChange={(e) => handlePageSizeChange(Number(e.target.value))}
                className="text-xs border border-gray-200 rounded px-1.5 py-0.5 bg-white"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-sm text-gray-600 px-2">{page} / {totalPages || 1}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage(Math.min(totalPages, page + 1))}
              disabled={page === totalPages || totalPages === 0}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
