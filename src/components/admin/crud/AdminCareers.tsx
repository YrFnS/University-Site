'use client'

import CrudPage from '../CrudPage'

export function AdminCareers() {
  return (
    <CrudPage
      title="Careers"
      apiPath="careers"
      fields={[
        { key: 'title', label: 'Job Title', type: 'text', required: true },
        { key: 'slug', label: 'Slug', type: 'text', required: true },
        { key: 'description', label: 'Description', type: 'richtext', required: true },
        { key: 'requirements', label: 'Requirements', type: 'richtext' },
        { key: 'location', label: 'Location', type: 'text' },
        { key: 'type', label: 'Type', type: 'select', options: [
          { label: 'Full-time', value: 'full-time' },
          { label: 'Part-time', value: 'part-time' },
          { label: 'Contract', value: 'contract' },
          { label: 'Internship', value: 'internship' },
        ]},
        { key: 'department', label: 'Department', type: 'text' },
        { key: 'deadline', label: 'Deadline', type: 'date' },
        { key: 'isPublished', label: 'Published', type: 'boolean' },
      ]}
      columns={[
        { key: 'title', label: 'Title', sortable: true },
        { key: 'department', label: 'Department' },
        { key: 'type', label: 'Type', render: (item) => (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-teal-50 text-teal-700">
            {String(item.type || 'full-time')}
          </span>
        )},
        { key: 'isPublished', label: 'Status', render: (item) => (
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${item.isPublished ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
            {item.isPublished ? 'Published' : 'Draft'}
          </span>
        )},
      ]}
      defaultValues={{ isPublished: false, type: 'full-time' }}
    />
  )
}
