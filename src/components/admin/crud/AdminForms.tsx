'use client'

import CrudPage from '../CrudPage'

export function AdminForms() {
  return (
    <CrudPage
      title="Forms"
      apiPath="forms"
      fields={[
        { key: 'title', label: 'Title', type: 'text', required: true },
        { key: 'slug', label: 'Slug', type: 'text', required: true },
        { key: 'description', label: 'Description', type: 'richtext' },
        { key: 'fields', label: 'Fields (JSON)', type: 'textarea', required: true },
        { key: 'successMessage', label: 'Success Message', type: 'text' },
        { key: 'submitButtonText', label: 'Submit Button Text', type: 'text' },
        { key: 'isActive', label: 'Active', type: 'boolean' },
      ]}
      columns={[
        { key: 'title', label: 'Title', sortable: true },
        { key: 'slug', label: 'Slug' },
        { key: 'isActive', label: 'Status', render: (item) => (
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${item.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
            {item.isActive ? 'Active' : 'Inactive'}
          </span>
        )},
      ]}
      defaultValues={{ isActive: true, fields: '[]', submitButtonText: 'Submit' }}
    />
  )
}
