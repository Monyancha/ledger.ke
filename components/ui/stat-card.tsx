import type React from "react"
interface StatCardProps {
  title: string
  value: string | number
  change?: string
  changeType?: "positive" | "negative" | "neutral"
  icon: React.ReactNode
  color?: "orange" | "purple" | "blue" | "green" | "red"
}

export default function StatCard({
  title,
  value,
  change,
  changeType = "neutral",
  icon,
  color = "orange",
}: StatCardProps) {
  const colorClasses = {
    orange: "bg-orange-500",
    purple: "bg-purple-600",
    blue: "bg-blue-500",
    green: "bg-green-500",
    red: "bg-red-500",
  }

  const changeClasses = {
    positive: "text-green-600",
    negative: "text-red-600",
    neutral: "text-gray-600",
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mb-2">{value}</p>
          {change && (
            <p className={`text-sm font-medium ${changeClasses[changeType]}`}>
              {changeType === "positive" && "↗ "}
              {changeType === "negative" && "↘ "}
              {change}
            </p>
          )}
        </div>
        <div className={`w-12 h-12 ${colorClasses[color]} rounded-xl flex items-center justify-center text-white`}>
          {icon}
        </div>
      </div>
    </div>
  )
}
