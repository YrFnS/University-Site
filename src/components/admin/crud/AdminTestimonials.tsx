'use client'

import CrudPage from '../CrudPage'

export function AdminTestimonials() {
  return (
    <CrudPage
      title="Testimonials"
      apiPath="testimonials"
      fields={[
        { key: 'name', label: 'Name', type: 'text', required: true },
        { key: 'position', label: 'Position', type: 'text' },
        { key: 'photo', label: 'Photo URL', type: 'text' },
        { key: 'content', label: 'Content', type: 'richtext', required: true },
        { key: 'rating', label: 'Rating (1-5)', type: 'number' },
        { key: 'order', label: 'Order', type: 'number' },
        { key: 'isActive', label: 'Active', type: 'boolean' },
      ]}
      columns={[
        { key: 'name', label: 'Name', sortable: true },
        { key: 'position', label: 'Position' },
        { key: 'rating', label: 'Rating', render: (item) => '⭐'.repeat(Number(item.rating) || 5) },
        { key: 'isActive', label: 'Status', render: (item) => (
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${item.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
            {item.isActive ? 'Active' : 'Inactive'}
          </span>
        )},
      ]}
      defaultValues={{ isActive: true, order: 0, rating: 5 }}
    />
  )
}
