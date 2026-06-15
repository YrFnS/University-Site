'use client'

import React from 'react'
import CrudPage from '../CrudPage'

export function AdminPrograms() {
  const [departments, setDepartments] = React.useState<Array<{id: string; name: string}>>([])
  const [faculties, setFaculties] = React.useState<Array<{id: string; name: string}>>([])

  React.useEffect(() => {
    fetch('/api/admin/departments').then(r => r.json()).then(d => setDepartments(d.items || d)).catch(() => {})
    fetch('/api/admin/faculties').then(r => r.json()).then(d => setFaculties(d.items || d)).catch(() => {})
  }, [])

  return (
    <CrudPage
      title="Programs"
      apiPath="programs"
      fields={[
        { key: 'name', label: 'Name', type: 'text', required: true },
        { key: 'slug', label: 'Slug', type: 'text', required: true },
        { key: 'degreeType', label: 'Degree Type', type: 'select', required: true, options: [
          { label: 'Bachelor', value: 'Bachelor' },
          { label: 'Master', value: 'Master' },
          { label: 'PhD', value: 'PhD' },
          { label: 'Diploma', value: 'Diploma' },
          { label: 'Certificate', value: 'Certificate' },
        ]},
        { key: 'duration', label: 'Duration', type: 'text', placeholder: 'e.g. 4 years' },
        { key: 'fees', label: 'Fees', type: 'text', placeholder: 'e.g. $12,000/year' },
        { key: 'description', label: 'Description', type: 'richtext', required: true },
        { key: 'facultyId', label: 'Faculty', type: 'select', options: faculties.map(f => ({ label: f.name, value: f.id })) },
        { key: 'departmentId', label: 'Department', type: 'select', options: departments.map(d => ({ label: d.name, value: d.id })) },
        { key: 'order', label: 'Order', type: 'number' },
        { key: 'isActive', label: 'Active', type: 'boolean' },
      ]}
      columns={[
        { key: 'name', label: 'Name', sortable: true },
        { key: 'degreeType', label: 'Degree', sortable: true, render: (item) => (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-50 text-amber-700">
            {String(item.degreeType)}
          </span>
        )},
        { key: 'duration', label: 'Duration' },
        { key: 'isActive', label: 'Status', render: (item) => (
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${item.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
            {item.isActive ? 'Active' : 'Inactive'}
          </span>
        )},
      ]}
      defaultValues={{ isActive: true, order: 0, degreeType: 'Bachelor' }}
    />
  )
}
