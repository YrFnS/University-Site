'use client'

import CrudPage from '../CrudPage'

export function AdminPartners() {
  return (
    <CrudPage
      title="Partners"
      apiPath="partners"
      fields={[
        { key: 'name', label: 'Name', type: 'text', required: true },
        { key: 'logo', label: 'Logo URL', type: 'text', required: true },
        { key: 'website', label: 'Website', type: 'text' },
        { key: 'order', label: 'Order', type: 'number' },
        { key: 'isActive', label: 'Active', type: 'boolean' },
      ]}
      columns={[
        { key: 'name', label: 'Name', sortable: true },
        { key: 'website', label: 'Website' },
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
