import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import type { Role } from '../types'
import { StatusEnum } from '../types'

export default function RoleFormPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const isEdit = !!id

  const [role, setRole] = useState<Role>({
    id: 0,
    name: '',
    description: '',
    status: StatusEnum.ACTIVE,
  })

  useEffect(() => {
    if (isEdit) {
      // fetch role by id from API
      // setRole(response)
    }
  }, [id])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setRole({ ...role, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isEdit) {
      // call update API
    } else {
      // call create API
    }
    navigate('/roles')
  }

  return (
    <div className="flex h-screen w-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-6 bg-gray-100 dark:bg-gray-900 overflow-y-auto">
          <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">{isEdit ? 'Edit Role' : 'Create Role'}</h2>
          <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded shadow space-y-4">
            <div>
              <label className="block text-gray-700 dark:text-gray-300">Role Name</label>
              <input
                name="name"
                value={role.name}
                onChange={handleChange}
                className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
                placeholder="Enter role name"
                title="Role Name"
              />
            </div>
            <div>
              <label className="block text-gray-700 dark:text-gray-300">Description</label>
              <textarea
                name="description"
                value={role.description}
                onChange={handleChange}
                className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
                title="Description"
                placeholder="Enter description"
              />
            </div>
            <div>
              <label className="block text-gray-700 dark:text-gray-300">Status</label>
              <select
                name="status"
                value={role.status}
                onChange={handleChange}
                className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
                title="Status"
              >
                {Object.values(StatusEnum).map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
              {isEdit ? 'Update' : 'Create'}
            </button>
          </form>
        </main>
      </div>
    </div>
  )
}
