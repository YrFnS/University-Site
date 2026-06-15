'use client'

import CrudPage from './CrudPage'

const ENTITY_TYPE_OPTIONS = [
  { label: 'Page', value: 'page' },
  { label: 'Faculty', value: 'faculty' },
  { label: 'Department', value: 'department' },
  { label: 'Program', value: 'program' },
  { label: 'News', value: 'news' },
  { label: 'Event', value: 'event' },
]

export default function AdminSEO() {
  return (
    <CrudPage
      title="SEO Entries"
      apiPath="seo"
      fields={[
        { key: 'entityType', label: 'Entity Type', type: 'select', required: true, options: ENTITY_TYPE_OPTIONS },
        { key: 'entityId', label: 'Entity ID', type: 'text', required: true, placeholder: 'e.g. page-slug or entity cuid' },
        { key: 'metaTitle', label: 'Meta Title', type: 'text', placeholder: 'SEO title for search engines' },
        { key: 'metaDescription', label: 'Meta Description', type: 'textarea', placeholder: 'Brief description for search results' },
        { key: 'keywords', label: 'Meta Keywords', type: 'text', placeholder: 'keyword1, keyword2, keyword3' },
        { key: 'ogImage', label: 'OG Image URL', type: 'text', placeholder: '/images/og-image.png' },
        { key: 'canonicalUrl', label: 'Canonical URL', type: 'text', placeholder: 'https://example.com/page' },
      ]}
      columns={[
        { key: 'entityType', label: 'Entity Type', sortable: true, render: (item) => (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-700 capitalize">
            {String(item.entityType)}
          </span>
        )},
        { key: 'entityId', label: 'Entity ID', sortable: true, render: (item) => (
          <span className="text-sm font-mono text-gray-600 truncate max-w-[200px] block">
            {String(item.entityId)}
          </span>
        )},
        { key: 'metaTitle', label: 'Meta Title', sortable: true, render: (item) => (
          <span className="text-sm text-gray-900 truncate max-w-[200px] block">
            {String(item.metaTitle || '-')}
          </span>
        )},
        { key: 'metaDescription', label: 'Description', render: (item) => (
          <span className="text-sm text-gray-500 truncate max-w-[250px] block">
            {String(item.metaDescription || '-')}
          </span>
        )},
        { key: 'keywords', label: 'Keywords', render: (item) => {
          const kw = String(item.keywords || '')
          if (!kw) return <span className="text-gray-400">-</span>
          const tags = kw.split(',').map(t => t.trim()).filter(Boolean).slice(0, 3)
          return (
            <div className="flex flex-wrap gap-1">
              {tags.map((tag, i) => (
                <span key={i} className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-amber-50 text-amber-700">
                  {tag}
                </span>
              ))}
              {kw.split(',').length > 3 && (
                <span className="text-xs text-gray-400">+{kw.split(',').length - 3}</span>
              )}
            </div>
          )
        }},
        { key: 'ogImage', label: 'OG Image', render: (item) => (
          item.ogImage ? (
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-teal-50 text-teal-700">Set</span>
          ) : (
            <span className="text-gray-400 text-xs">Not set</span>
          )
        )},
        { key: 'canonicalUrl', label: 'Canonical', render: (item) => (
          <span className="text-xs text-gray-500 truncate max-w-[150px] block">
            {String(item.canonicalUrl || '-')}
          </span>
        )},
      ]}
      defaultValues={{ entityType: 'page' }}
    />
  )
}
