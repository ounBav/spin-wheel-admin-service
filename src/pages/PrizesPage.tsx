import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Table from "../components/Table";
import { Link } from "react-router-dom";
import { PencilIcon, TrashIcon } from "lucide-react";
import { userPrize } from "../hooks/userPrize";

export default function PrizesPage() {
  const { data: prizes, isLoading, isError } = userPrize();

  const tableData = (prizes && !isError ? prizes : []).map((p) => ({
    id: p.id,
    name: p.name,
    percentage: `${p.percentage}%`,
    prizeType: p.prizeType,
    status: p.status,
    actions: (
      <div className="flex items-center gap-2">
        {/* Edit button */}
        <Link
          to={`/prizes/${p.id}/edit`}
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
              to="/prizes/new"
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-green-600">
              Create Prize
            </Link>
          </div>

          {isLoading && (
            <div className="mb-4 text-gray-500">Loading users...</div>
          )}

          <Table
            columns={["name", "percentage", "status", "actions"]}
            data={tableData}
          />
        </main>
      </div>
    </div>
  );
}
