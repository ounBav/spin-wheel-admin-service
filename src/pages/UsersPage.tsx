import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Table from "../components/Table";
import { Link } from "react-router-dom";
import { useUsers } from "../hooks/useUsers";
import { EyeIcon, PencilIcon, TrashIcon } from "@heroicons/react/24/outline";

export default function UsersPage() {
  const { data: users, isLoading, isError } = useUsers();

  // Prepare table data safely
  const tableData = (users && !isError ? users : []).map((u) => ({
    name: u.name,
    username: u.username,
    email: u.email,
    status: u.status,
    actions: (
      <div className="flex items-center gap-2">
        {/* View button */}
        <Link
          to={`/users/${u.id}/view`}
          className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 hover:scale-105 transition transform duration-150 shadow-sm"
          title="View Details">
          <EyeIcon className="w-4 h-4"/>
        </Link>

        {/* Edit button */}
        <Link
          to={`/users/${u.id}/edit`}
          className="p-2 bg-green-100 text-green-600 rounded-full hover:bg-green-200 hover:scale-105 transition transform duration-150 shadow-sm"
          title="Edit User">
          <PencilIcon className="w-4 h-4" />
        </Link>

        {/* Delete button */}
        <button
          className="p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200 hover:scale-105 transition transform duration-150 shadow-sm"
          title="Delete User">
          <TrashIcon className="w-4 h-4" />
        </button>
      </div>
    ),
  }));

  // Optional: show loading indicator above the table
  return (
    <div className="flex h-screen w-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-6 bg-gray-100 dark:bg-gray-900 overflow-y-auto space-y-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">
              Users
            </h2>
            <Link
              to="/users/new"
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-green-600">
              Create User
            </Link>
          </div>

          {isLoading && (
            <div className="mb-4 text-gray-500">Loading users...</div>
          )}

          <Table
            columns={["name", "username", "email", "status", "actions"]}
            data={tableData}
          />
        </main>
      </div>
    </div>
  );
}
