'use client'

import CrudPage from '../CrudPage'

export function AdminStatistics() {
  return (
    <CrudPage
      title="Statistics"
      apiPath="statistics"
      fields={[
        { key: 'label', label: 'Label', type: 'text', required: true },
        { key: 'value', label: 'Value', type: 'text', required: true, placeholder: 'e.g. 25000+' },
        { key: 'icon', label: 'Icon Name', type: 'text', placeholder: 'GraduationCap, Users, BookOpen, FileText' },
        { key: 'order', label: 'Order', type: 'number' },
        { key: 'isActive', label: 'Active', type: 'boolean' },
      ]}
      columns={[
        { key: 'label', label: 'Label', sortable: true },
        { key: 'value', label: 'Value' },
        { key: 'icon', label: 'Icon' },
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
