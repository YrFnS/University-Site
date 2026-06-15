'use client'

import CrudPage from '../CrudPage'

export function AdminAnnouncements() {
  return (
    <CrudPage
      title="Announcements"
      apiPath="announcements"
      fields={[
        { key: 'title', label: 'Title', type: 'text', required: true },
        { key: 'content', label: 'Content', type: 'richtext', required: true },
        { key: 'type', label: 'Type', type: 'select', required: true, options: [
          { label: 'Info', value: 'info' },
          { label: 'Warning', value: 'warning' },
          { label: 'Urgent', value: 'urgent' },
        ]},
        { key: 'isPinned', label: 'Pinned', type: 'boolean' },
        { key: 'startDate', label: 'Start Date', type: 'date', required: true },
        { key: 'endDate', label: 'End Date', type: 'date' },
        { key: 'isActive', label: 'Active', type: 'boolean' },
      ]}
      columns={[
        { key: 'title', label: 'Title', sortable: true },
        { key: 'type', label: 'Type', render: (item) => {
          const colors: Record<string, string> = { info: 'bg-emerald-100 text-emerald-700', warning: 'bg-amber-100 text-amber-700', urgent: 'bg-red-100 text-red-700' }
          return <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${colors[String(item.type)] || colors.info}`}>{String(item.type)}</span>
        }},
        { key: 'isPinned', label: 'Pinned', render: (item) => item.isPinned ? '📌' : '' },
        { key: 'isActive', label: 'Active', render: (item) => (
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${item.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
            {item.isActive ? 'Active' : 'Inactive'}
          </span>
        )},
      ]}
      defaultValues={{ isActive: true, isPinned: false, type: 'info' }}
    />
  )
}
