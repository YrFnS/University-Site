'use client'

import CrudPage from '../CrudPage'

export function AdminUsers() {
  return (
    <CrudPage
      title="Users"
      apiPath="users"
      fields={[
        { key: 'name', label: 'Name', type: 'text', required: true },
        { key: 'email', label: 'Email', type: 'text', required: true },
        { key: 'password', label: 'Password', type: 'text', required: true },
        { key: 'roleId', label: 'Role', type: 'select', required: true, options: [
          { label: 'Super Admin', value: 'super-admin' },
          { label: 'Content Manager', value: 'content-manager' },
          { label: 'News Editor', value: 'news-editor' },
          { label: 'Event Manager', value: 'event-manager' },
          { label: 'Admission Manager', value: 'admission-manager' },
          { label: 'Media Manager', value: 'media-manager' },
        ]},
        { key: 'isActive', label: 'Active', type: 'boolean' },
      ]}
      columns={[
        { key: 'name', label: 'Name', sortable: true },
        { key: 'email', label: 'Email' },
        { key: 'roleId', label: 'Role', render: (item) => (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-700">
            {String(item.roleId || item.role?.name || '-')}
          </span>
        )},
        { key: 'isActive', label: 'Status', render: (item) => (
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${item.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
            {item.isActive ? 'Active' : 'Inactive'}
          </span>
        )},
      ]}
      defaultValues={{ isActive: true, roleId: 'content-manager' }}
    />
  )
}
