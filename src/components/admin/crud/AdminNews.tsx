'use client'

import CrudPage from '../CrudPage'

export function AdminNews() {
  return (
    <CrudPage
      title="News Articles"
      apiPath="news"
      fields={[
        { key: 'title', label: 'Title', type: 'text', required: true },
        { key: 'slug', label: 'Slug', type: 'text', required: true },
        { key: 'excerpt', label: 'Excerpt', type: 'textarea' },
        { key: 'content', label: 'Content', type: 'richtext', required: true },
        { key: 'coverImage', label: 'Cover Image URL', type: 'text' },
        { key: 'isFeatured', label: 'Featured', type: 'boolean' },
        { key: 'isPublished', label: 'Published', type: 'boolean' },
        { key: 'tags', label: 'Tags (JSON array)', type: 'text', placeholder: '["tag1", "tag2"]' },
      ]}
      columns={[
        { key: 'title', label: 'Title', sortable: true },
        { key: 'isPublished', label: 'Status', render: (item) => (
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${item.isPublished ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
            {item.isPublished ? 'Published' : 'Draft'}
          </span>
        )},
        { key: 'isFeatured', label: 'Featured', render: (item) => item.isFeatured ? '⭐' : '' },
        { key: 'views', label: 'Views', sortable: true },
      ]}
      defaultValues={{ isPublished: false, isFeatured: false, views: 0 }}
    />
  )
}
