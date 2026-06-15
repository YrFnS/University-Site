'use client'

import CrudPage from '../CrudPage'

export function AdminFaculties() {
  return (
    <CrudPage
      title="Faculties"
      apiPath="faculties"
      fields={[
        { key: 'name', label: 'Name', type: 'text', required: true, placeholder: 'Faculty name' },
        { key: 'slug', label: 'Slug', type: 'text', required: true, placeholder: 'faculty-slug' },
        { key: 'description', label: 'Description', type: 'richtext', required: true },
        { key: 'coverImage', label: 'Cover Image URL', type: 'text', placeholder: '/images/example.png' },
        { key: 'deanName', label: 'Dean Name', type: 'text' },
        { key: 'deanMessage', label: 'Dean Message', type: 'richtext' },
        { key: 'contactEmail', label: 'Contact Email', type: 'text' },
        { key: 'contactPhone', label: 'Contact Phone', type: 'text' },
        { key: 'website', label: 'Website', type: 'text' },
        { key: 'order', label: 'Order', type: 'number' },
        { key: 'isActive', label: 'Active', type: 'boolean' },
      ]}
      columns={[
        { key: 'name', label: 'Name', sortable: true },
        { key: 'slug', label: 'Slug', sortable: true },
        { key: 'deanName', label: 'Dean' },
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
