'use client'

import CrudPage from '../CrudPage'

export function AdminPages() {
  return (
    <CrudPage
      title="Pages"
      apiPath="pages"
      fields={[
        { key: 'title', label: 'Title', type: 'text', required: true },
        { key: 'slug', label: 'Slug', type: 'text', required: true },
        { key: 'content', label: 'Content', type: 'richtext' },
        { key: 'isPublished', label: 'Published', type: 'boolean' },
      ]}
      columns={[
        { key: 'title', label: 'Title', sortable: true },
        { key: 'slug', label: 'Slug' },
        { key: 'isPublished', label: 'Status', render: (item) => (
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${item.isPublished ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
            {item.isPublished ? 'Published' : 'Draft'}
          </span>
        )},
      ]}
      defaultValues={{ isPublished: false }}
    />
  )
}
