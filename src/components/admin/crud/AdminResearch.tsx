'use client'

import CrudPage from '../CrudPage'

export function AdminResearch() {
  return (
    <CrudPage
      title="Research Centers"
      apiPath="research"
      fields={[
        { key: 'name', label: 'Name', type: 'text', required: true },
        { key: 'slug', label: 'Slug', type: 'text', required: true },
        { key: 'description', label: 'Description', type: 'richtext', required: true },
        { key: 'coverImage', label: 'Cover Image URL', type: 'text' },
        { key: 'directorName', label: 'Director Name', type: 'text' },
        { key: 'website', label: 'Website', type: 'text' },
        { key: 'contactEmail', label: 'Contact Email', type: 'text' },
        { key: 'isActive', label: 'Active', type: 'boolean' },
      ]}
      columns={[
        { key: 'name', label: 'Name', sortable: true },
        { key: 'directorName', label: 'Director' },
        { key: 'isActive', label: 'Status', render: (item) => (
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${item.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
            {item.isActive ? 'Active' : 'Inactive'}
          </span>
        )},
      ]}
      defaultValues={{ isActive: true }}
    />
  )
}
