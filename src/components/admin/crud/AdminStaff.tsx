'use client'

import React from 'react'
import CrudPage from '../CrudPage'

export function AdminStaff() {
  const [departments, setDepartments] = React.useState<Array<{id: string; name: string}>>([])
  const [faculties, setFaculties] = React.useState<Array<{id: string; name: string}>>([])

  React.useEffect(() => {
    fetch('/api/admin/departments').then(r => r.json()).then(d => setDepartments(d.items || d)).catch(() => {})
    fetch('/api/admin/faculties').then(r => r.json()).then(d => setFaculties(d.items || d)).catch(() => {})
  }, [])

  return (
    <CrudPage
      title="Staff Members"
      apiPath="staff"
      fields={[
        { key: 'name', label: 'Name', type: 'text', required: true },
        { key: 'position', label: 'Position', type: 'text', required: true },
        { key: 'type', label: 'Type', type: 'select', options: [
          { label: 'Professor', value: 'professor' },
          { label: 'Associate Professor', value: 'associate-professor' },
          { label: 'Assistant Professor', value: 'assistant-professor' },
          { label: 'Lecturer', value: 'lecturer' },
          { label: 'Researcher', value: 'researcher' },
          { label: 'Admin Staff', value: 'admin' },
        ]},
        { key: 'photo', label: 'Photo URL', type: 'text' },
        { key: 'biography', label: 'Biography', type: 'richtext' },
        { key: 'email', label: 'Email', type: 'text' },
        { key: 'phone', label: 'Phone', type: 'text' },
        { key: 'facultyId', label: 'Faculty', type: 'select', options: faculties.map(f => ({ label: f.name, value: f.id })) },
        { key: 'departmentId', label: 'Department', type: 'select', options: departments.map(d => ({ label: d.name, value: d.id })) },
        { key: 'order', label: 'Order', type: 'number' },
        { key: 'isActive', label: 'Active', type: 'boolean' },
      ]}
      columns={[
        { key: 'name', label: 'Name', sortable: true },
        { key: 'position', label: 'Position' },
        { key: 'type', label: 'Type', render: (item) => (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-teal-50 text-teal-700 capitalize">
            {String(item.type || 'professor').replace('-', ' ')}
          </span>
        )},
        { key: 'email', label: 'Email' },
        { key: 'isActive', label: 'Status', render: (item) => (
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${item.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
            {item.isActive ? 'Active' : 'Inactive'}
          </span>
        )},
      ]}
      defaultValues={{ isActive: true, order: 0, type: 'professor' }}
    />
  )
}
