import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import Table from '../components/Table'
import { Link } from 'react-router-dom'
import { StatusEnum, type Role } from '../types'

export default function RolesPage() {
  const roles: Role[] = [
    { id: 1, name: 'Admin', description: 'Full access', status: StatusEnum.ACTIVE },
    { id: 2, name: 'User', description: 'Limited access', status: StatusEnum.ACTIVE },
  ]

  const tableData = roles.map(r => ({
    id: r.id,
    name: r.name,
    description: r.description,
    status: r.status,
    actions: (
      <div className="flex gap-2">
        <Link to={`/roles/${r.id}/edit`} className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600">Edit</Link>
        <button className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600">Delete</button>
      </div>
    )
  }))

  return (
    <div className="flex h-screen w-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-6 bg-gray-100 dark:bg-gray-900 overflow-y-auto space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">Roles</h2>
            <Link to="/roles/new" className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">Create Role</Link>
          </div>
          <Table columns={['name','description','status','actions']} data={tableData} />
        </main>
      </div>
    </div>
  )
}
