'use client'

import React from 'react'
import CrudPage from '../CrudPage'

export function AdminDepartments() {
  const [faculties, setFaculties] = React.useState<Array<{id: string; name: string}>>([])

  React.useEffect(() => {
    fetch('/api/admin/faculties').then(r => r.json()).then(d => setFaculties(d.items || d)).catch(() => {})
  }, [])

  return (
    <CrudPage
      title="Departments"
      apiPath="departments"
      fields={[
        { key: 'name', label: 'Name', type: 'text', required: true },
        { key: 'slug', label: 'Slug', type: 'text', required: true },
        { key: 'description', label: 'Description', type: 'richtext', required: true },
        { key: 'facultyId', label: 'Faculty', type: 'select', required: true, options: faculties.map(f => ({ label: f.name, value: f.id })) },
        { key: 'headName', label: 'Head Name', type: 'text' },
        { key: 'contactEmail', label: 'Contact Email', type: 'text' },
        { key: 'order', label: 'Order', type: 'number' },
        { key: 'isActive', label: 'Active', type: 'boolean' },
      ]}
      columns={[
        { key: 'name', label: 'Name', sortable: true },
        { key: 'faculty', label: 'Faculty', render: (item) => String((item.faculty as Record<string, string>)?.name || '-') },
        { key: 'headName', label: 'Head' },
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
