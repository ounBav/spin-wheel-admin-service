import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import Card from '../components/Card'
import ChartCard from '../components/ChartCard'
import Table from '../components/Table'
import { type User, type Prize, StatusEnum, PrizeTypeEnum } from '../types'

export default function Dashboard() {
  const spinData = [
    { name: 'Jan', value: 400 },
    { name: 'Feb', value: 350 },
    { name: 'Mar', value: 500 },
  ]

  const recentUsers: User[] = [
    { id: 1, name: 'John Doe', username: 'john', email: 'john@example.com', status: StatusEnum.ACTIVE },
    { id: 2, name: 'Jane Smith', username: 'jane', email: 'jane@example.com', status: StatusEnum.ACTIVE },
  ]

  const prizes: Prize[] = [
    { id: 1, name: 'Gift Card', imageUrl: '', percentage: 10, prizeType: PrizeTypeEnum.AUTOMATIC },
    { id: 2, name: 'Discount', imageUrl: '', percentage: 20, prizeType: PrizeTypeEnum.MANUAL },
  ]

  return (
    <div className="flex h-screen w-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-6 bg-gray-100 dark:bg-gray-900 overflow-y-auto space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card title="Total Users" value={recentUsers.length} />
            <Card title="Total Spins" value={5400} />
            <Card title="Total Prizes" value={prizes.length} />
          </div>

          {/* Charts */}
          <ChartCard title="Monthly Spins" data={spinData} />

          {/* Recent Users */}
          <Table
            columns={['name', 'username', 'email', 'status']}
            data={recentUsers.map(u => ({
              name: u.name,
              username: u.username,
              email: u.email,
              status: u.status,
            }))}
          />

          {/* Prizes */}
          <Table
            columns={['name', 'percentage', 'prizeType']}
            data={prizes.map(p => ({
              name: p.name,
              percentage: `${p.percentage}%`,
              prizeType: p.prizeType,
            }))}
          />
        </main>
      </div>
    </div>
  )
}
