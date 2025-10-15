interface TableProps<T> {
  columns: string[]
  data: T[]
}

export default function Table<T extends { id?: number; status?: string }>({ columns, data }: TableProps<T>) {
  const getStatusBadge = (status?: string) => {
    if (!status) return null
    const statusLower = status.toLowerCase()
    let bgColor = 'bg-gray-200 text-gray-800'
    if (statusLower === 'active') bgColor = 'bg-green-100 text-green-800'
    else if (statusLower === 'inactive') bgColor = 'bg-red-100 text-red-800'
    else if (statusLower === 'pending') bgColor = 'bg-yellow-100 text-yellow-800'

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${bgColor}`}>
        {status}
      </span>
    )
  }

  return (
    <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow p-4">
      <table className="min-w-full text-left">
        <thead>
          <tr>
            {columns.map(col => (
              <th key={col} className="px-4 py-2 text-gray-700 dark:text-gray-300">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx} className="border-t border-gray-200 dark:border-gray-700">
              {columns.map(col => (
                <td key={col} className="px-4 py-2 text-gray-900 dark:text-white">
                  {col.toLowerCase() === 'status'
                    ? getStatusBadge((row as any)[col])
                    : (row as any)[col]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
