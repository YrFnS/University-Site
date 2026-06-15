'use client'

import CrudPage from '../CrudPage'

export function AdminHeroSlides() {
  return (
    <CrudPage
      title="Hero Slides"
      apiPath="hero-slides"
      fields={[
        { key: 'title', label: 'Title', type: 'text', required: true },
        { key: 'subtitle', label: 'Subtitle', type: 'text' },
        { key: 'description', label: 'Description', type: 'richtext' },
        { key: 'backgroundImage', label: 'Background Image URL', type: 'text' },
        { key: 'ctaText', label: 'CTA Button Text', type: 'text' },
        { key: 'ctaUrl', label: 'CTA Button URL', type: 'text' },
        { key: 'order', label: 'Order', type: 'number' },
        { key: 'isActive', label: 'Active', type: 'boolean' },
      ]}
      columns={[
        { key: 'title', label: 'Title', sortable: true },
        { key: 'order', label: 'Order', sortable: true },
        { key: 'isActive', label: 'Status', render: (item) => (
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${item.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
            {item.isActive ? 'Active' : 'Inactive'}
          </span>
        )},
      ]}
      defaultValues={{ isActive: true, order: 0 }}
    />
  )
}
