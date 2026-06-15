'use client'

import CrudPage from '../CrudPage'

export function AdminEvents() {
  return (
    <CrudPage
      title="Events"
      apiPath="events"
      fields={[
        { key: 'title', label: 'Title', type: 'text', required: true },
        { key: 'slug', label: 'Slug', type: 'text', required: true },
        { key: 'description', label: 'Description', type: 'richtext', required: true },
        { key: 'coverImage', label: 'Cover Image URL', type: 'text' },
        { key: 'startDate', label: 'Start Date', type: 'date', required: true },
        { key: 'endDate', label: 'End Date', type: 'date' },
        { key: 'registrationUrl', label: 'Registration URL', type: 'text' },
        { key: 'speakers', label: 'Speakers (JSON)', type: 'text' },
        { key: 'isFeatured', label: 'Featured', type: 'boolean' },
        { key: 'isPublished', label: 'Published', type: 'boolean' },
        { key: 'tags', label: 'Tags (JSON)', type: 'text' },
      ]}
      columns={[
        { key: 'title', label: 'Title', sortable: true },
        { key: 'startDate', label: 'Start Date', sortable: true, render: (item) => item.startDate ? new Date(String(item.startDate)).toLocaleDateString() : '-' },
        { key: 'isPublished', label: 'Status', render: (item) => (
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${item.isPublished ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
            {item.isPublished ? 'Published' : 'Draft'}
          </span>
        )},
        { key: 'isFeatured', label: 'Featured', render: (item) => item.isFeatured ? '⭐' : '' },
      ]}
      defaultValues={{ isPublished: false, isFeatured: false }}
    />
  )
}
