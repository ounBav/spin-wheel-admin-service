interface CardProps {
  title: string
  value: string | number
}

export default function Card({ title, value }: CardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col">
      <h2 className="text-gray-500 dark:text-gray-300">{title}</h2>
      <p className="mt-2 text-2xl font-bold text-gray-800 dark:text-white">{value}</p>
    </div>
  )
}
