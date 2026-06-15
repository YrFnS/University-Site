'use client'

import React, { useEffect, useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  RefreshCw,
  Search,
  ChevronLeft,
  ChevronRight,
  Filter,
  Eye,
  FileJson,
  Clock,
  User,
  Activity,
} from 'lucide-react'
import { toast } from 'sonner'

interface AuditLogEntry {
  id: string
  userId: string | null
  action: string
  entity: string
  entityId: string | null
  details: string | null
  ipAddress: string | null
  createdAt: string
  user: { id: string; name: string; email: string } | null
}

const ACTION_COLORS: Record<string, string> = {
  CREATE: 'bg-emerald-100 text-emerald-700',
  UPDATE: 'bg-amber-100 text-amber-700',
  DELETE: 'bg-red-100 text-red-700',
}

const ENTITY_OPTIONS = [
  { label: 'All Entities', value: '' },
  { label: 'Page', value: 'Page' },
  { label: 'Faculty', value: 'Faculty' },
  { label: 'Department', value: 'Department' },
  { label: 'Program', value: 'Program' },
  { label: 'Staff', value: 'StaffMember' },
  { label: 'News', value: 'News' },
  { label: 'Event', value: 'Event' },
  { label: 'User', value: 'User' },
  { label: 'Setting', value: 'Setting' },
  { label: 'SEO', value: 'SEO' },
  { label: 'Announcement', value: 'Announcement' },
  { label: 'Testimonial', value: 'Testimonial' },
  { label: 'Partner', value: 'Partner' },
  { label: 'Career', value: 'Career' },
  { label: 'Menu', value: 'Menu' },
]

const ACTION_OPTIONS = [
  { label: 'All Actions', value: '' },
  { label: 'Create', value: 'CREATE' },
  { label: 'Update', value: 'UPDATE' },
  { label: 'Delete', value: 'DELETE' },
]

export default function AdminAuditLog() {
  const [items, setItems] = useState<AuditLogEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [search, setSearch] = useState('')
  const [actionFilter, setActionFilter] = useState('')
  const [entityFilter, setEntityFilter] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [detailOpen, setDetailOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<AuditLogEntry | null>(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      params.set('page', String(page))
      params.set('limit', String(pageSize))
      if (actionFilter) params.set('action', actionFilter)
      if (entityFilter) params.set('entityType', entityFilter)
      if (dateFrom) params.set('dateFrom', dateFrom)
      if (dateTo) params.set('dateTo', dateTo)

      const res = await fetch(`/api/admin/audit-logs?${params.toString()}`)
      const data = await res.json()
      setItems(data.items || [])
      setTotal(data.total || 0)
    } catch (e) {
      console.error(e)
      toast.error('Failed to load audit logs')
    } finally {
      setLoading(false)
    }
  }, [page, pageSize, actionFilter, entityFilter, dateFrom, dateTo])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  // Client-side search filter on top of server-side data
  const filtered = search
    ? items.filter(item =>
        Object.values(item).some(v => String(v).toLowerCase().includes(search.toLowerCase())) ||
        (item.user?.name || '').toLowerCase().includes(search.toLowerCase())
      )
    : items

  const totalPages = Math.ceil(total / pageSize)

  const handleViewDetail = (item: AuditLogEntry) => {
    setSelectedItem(item)
    setDetailOpen(true)
  }

  const formatJson = (jsonStr: string | null): string => {
    if (!jsonStr) return 'No details available'
    try {
      return JSON.stringify(JSON.parse(jsonStr), null, 2)
    } catch {
      return jsonStr
    }
  }

  const getEntityDisplayName = (entity: string): string => {
    const map: Record<string, string> = {
      StaffMember: 'Staff',
      NewsCategory: 'News Category',
      EventLocation: 'Event Location',
      ResearchCenter: 'Research Center',
      AdmissionInfo: 'Admission Info',
      AdmissionForm: 'Admission Form',
      FormSubmission: 'Form Submission',
      MediaFolder: 'Media Folder',
      MediaFile: 'Media File',
      MenuItem: 'Menu Item',
      CampusLocation: 'Campus Location',
      ContactSubmission: 'Contact Message',
      HeroSlide: 'Hero Slide',
    }
    return map[entity] || entity
  }

  const resetFilters = () => {
    setActionFilter('')
    setEntityFilter('')
    setDateFrom('')
    setDateTo('')
    setSearch('')
    setPage(1)
  }

  return (
    <div className="p-4 sm:p-6 space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Audit Logs</h2>
          <p className="text-sm text-gray-500">{total} entries total &middot; Read-only</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={resetFilters}>
            <Filter className="w-4 h-4 mr-1" /> Reset Filters
          </Button>
          <Button variant="outline" size="sm" onClick={fetchData} disabled={loading}>
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Search */}
          <div className="relative sm:col-span-2 lg:col-span-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search logs..."
              className="pl-9"
            />
          </div>

          {/* Action Filter */}
          <div>
            <Select value={actionFilter} onValueChange={(v) => { setActionFilter(v); setPage(1) }}>
              <SelectTrigger>
                <SelectValue placeholder="All Actions" />
              </SelectTrigger>
              <SelectContent>
                {ACTION_OPTIONS.map(opt => (
                  <SelectItem key={opt.value || 'all'} value={opt.value || '__all__'}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Entity Type Filter */}
          <div>
            <Select value={entityFilter} onValueChange={(v) => { setEntityFilter(v); setPage(1) }}>
              <SelectTrigger>
                <SelectValue placeholder="All Entities" />
              </SelectTrigger>
              <SelectContent>
                {ENTITY_OPTIONS.map(opt => (
                  <SelectItem key={opt.value || 'all'} value={opt.value || '__all__'}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Date From */}
          <div>
            <Input
              type="date"
              value={dateFrom}
              onChange={(e) => { setDateFrom(e.target.value); setPage(1) }}
              placeholder="From date"
            />
          </div>

          {/* Date To */}
          <div>
            <Input
              type="date"
              value={dateTo}
              onChange={(e) => { setDateTo(e.target.value); setPage(1) }}
              placeholder="To date"
            />
          </div>
        </div>

        {/* Active Filters Indicators */}
        {(actionFilter || entityFilter || dateFrom || dateTo) && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-gray-500">Active filters:</span>
            {actionFilter && (
              <Badge variant="secondary" className="text-xs">
                Action: {actionFilter}
                <button onClick={() => { setActionFilter(''); setPage(1) }} className="ml-1 hover:text-red-500">&times;</button>
              </Badge>
            )}
            {entityFilter && (
              <Badge variant="secondary" className="text-xs">
                Entity: {getEntityDisplayName(entityFilter)}
                <button onClick={() => { setEntityFilter(''); setPage(1) }} className="ml-1 hover:text-red-500">&times;</button>
              </Badge>
            )}
            {dateFrom && (
              <Badge variant="secondary" className="text-xs">
                From: {dateFrom}
                <button onClick={() => { setDateFrom(''); setPage(1) }} className="ml-1 hover:text-red-500">&times;</button>
              </Badge>
            )}
            {dateTo && (
              <Badge variant="secondary" className="text-xs">
                To: {dateTo}
                <button onClick={() => { setDateTo(''); setPage(1) }} className="ml-1 hover:text-red-500">&times;</button>
              </Badge>
            )}
          </div>
        )}
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[180px]">
                  <div className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Timestamp</div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> User</div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center gap-1"><Activity className="w-3.5 h-3.5" /> Action</div>
                </TableHead>
                <TableHead>Entity Type</TableHead>
                <TableHead>Entity ID</TableHead>
                <TableHead>Details</TableHead>
                <TableHead className="w-12" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                    <RefreshCw className="w-5 h-5 animate-spin mx-auto mb-2" />
                    Loading...
                  </TableCell>
                </TableRow>
              ) : filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                    No audit log entries found
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((item) => (
                  <TableRow key={item.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div className="text-sm text-gray-900">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(item.createdAt).toLocaleTimeString()}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm text-gray-900">
                        {item.user?.name || 'System'}
                      </div>
                      {item.user?.email && (
                        <div className="text-xs text-gray-500">{item.user.email}</div>
                      )}
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${ACTION_COLORS[item.action] || 'bg-gray-100 text-gray-700'}`}>
                        {item.action}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-teal-50 text-teal-700">
                        {getEntityDisplayName(item.entity)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="text-xs font-mono text-gray-500 truncate max-w-[120px] block">
                        {item.entityId || '-'}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="text-xs text-gray-500 truncate max-w-[200px] block">
                        {item.details ? String(item.details).substring(0, 80) + (String(item.details).length > 80 ? '...' : '') : '-'}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={() => handleViewDetail(item)}
                        title="View details"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-between px-4 py-3 border-t border-gray-200 gap-2">
          <div className="flex items-center gap-3">
            <p className="text-sm text-gray-500">
              Showing {total === 0 ? 0 : (page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} of {total}
            </p>
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-gray-500">Rows:</span>
              <select
                value={pageSize}
                onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1) }}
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

      {/* Detail Dialog */}
      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileJson className="w-4 h-4 text-emerald-600" />
              Audit Log Detail
            </DialogTitle>
          </DialogHeader>

          {selectedItem && (
            <div className="space-y-4 py-2">
              {/* Meta Info */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs text-gray-500">Timestamp</Label>
                  <p className="text-sm font-medium">
                    {new Date(selectedItem.createdAt).toLocaleString()}
                  </p>
                </div>
                <div>
                  <Label className="text-xs text-gray-500">User</Label>
                  <p className="text-sm font-medium">
                    {selectedItem.user?.name || 'System'}
                    {selectedItem.user?.email && (
                      <span className="text-gray-500 ml-1">({selectedItem.user.email})</span>
                    )}
                  </p>
                </div>
                <div>
                  <Label className="text-xs text-gray-500">Action</Label>
                  <p>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${ACTION_COLORS[selectedItem.action] || 'bg-gray-100 text-gray-700'}`}>
                      {selectedItem.action}
                    </span>
                  </p>
                </div>
                <div>
                  <Label className="text-xs text-gray-500">Entity</Label>
                  <p>
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-teal-50 text-teal-700">
                      {getEntityDisplayName(selectedItem.entity)}
                    </span>
                  </p>
                </div>
                <div>
                  <Label className="text-xs text-gray-500">Entity ID</Label>
                  <p className="text-sm font-mono text-gray-700">{selectedItem.entityId || '-'}</p>
                </div>
                <div>
                  <Label className="text-xs text-gray-500">IP Address</Label>
                  <p className="text-sm font-mono text-gray-700">{selectedItem.ipAddress || '-'}</p>
                </div>
              </div>

              {/* Changes JSON */}
              <div>
                <Label className="text-xs text-gray-500 mb-2 block">Changes / Details</Label>
                <div className="bg-gray-50 rounded-lg border border-gray-200 p-4 max-h-96 overflow-y-auto">
                  <pre className="text-xs font-mono text-gray-800 whitespace-pre-wrap break-words">
                    {formatJson(selectedItem.details)}
                  </pre>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
