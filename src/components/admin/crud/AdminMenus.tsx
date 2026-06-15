'use client'

import CrudPage from '../CrudPage'

export function AdminMenus() {
  return (
    <CrudPage
      title="Menus"
      apiPath="menus"
      fields={[
        { key: 'name', label: 'Name', type: 'text', required: true },
        { key: 'location', label: 'Location', type: 'select', required: true, options: [
          { label: 'Navbar', value: 'navbar' },
          { label: 'Footer', value: 'footer' },
          { label: 'Sidebar', value: 'sidebar' },
        ]},
      ]}
      columns={[
        { key: 'name', label: 'Name', sortable: true },
        { key: 'location', label: 'Location', render: (item) => (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-700 capitalize">
            {String(item.location)}
          </span>
        )},
      ]}
      defaultValues={{ location: 'navbar' }}
    />
  )
}
