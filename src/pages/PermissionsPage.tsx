import { useState } from "react"
import Table from "../components/Table"
import FormField from "../components/FormField"
import type { User } from "../types"
import { StatusEnum } from "../types"

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [form, setForm] = useState<Partial<User>>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = () => {
    if(form.id) {
      setUsers(users.map(u => u.id === form.id ? {...form} as User : u))
    } else {
      const newUser: User = { ...(form as User), id: Date.now() }
      setUsers([...users, newUser])
    }
    setForm({})
  }

  const handleEdit = (user: User) => setForm(user)
  const handleDelete = (user: User) => setUsers(users.filter(u => u.id !== user.id))

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Users</h1>

      {/* Form */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow mb-6">
        <FormField label="Name" name="name" value={form.name || ""} onChange={handleChange} />
        <FormField label="Username" name="username" value={form.username || ""} onChange={handleChange} />
        <FormField label="Email" name="email" value={form.email || ""} onChange={handleChange} type="email" />
        <FormField label="Status" name="status" value={form.status || StatusEnum.ACTIVE} onChange={handleChange}
          options={Object.values(StatusEnum).map(s => ({label: s, value: s}))}
        />
        <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded" onClick={handleSubmit}>
          {form.id ? "Update" : "Create"}
        </button>
      </div>

      {/* Table */}
      <Table
        columns={["name", "username", "email", "status"]}
        data={users}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  )
}
