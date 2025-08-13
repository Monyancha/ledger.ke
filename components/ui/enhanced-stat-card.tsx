import type React from "react"

interface EnhancedStatCardProps {
  title: string
  value: string | number
  change?: string
  changeType?: "positive" | "negative" | "neutral"
  icon: React.ReactNode
  color?: "orange" | "purple" | "blue" | "green" | "red" | "indigo" | "pink"
  subtitle?: string
  trend?: number[]
  className?: string
}

export default function EnhancedStatCard({
  title,
  value,
  change,
  changeType = "neutral",
  icon,
  color = "orange",
  subtitle,
  trend,
  className = "",
}: EnhancedStatCardProps) {
  const colorClasses = {
    orange: "from-orange-500 to-orange-600",
    purple: "from-purple-500 to-purple-600",
    blue: "from-blue-500 to-blue-600",
    green: "from-green-500 to-green-600",
    red: "from-red-500 to-red-600",
    indigo: "from-indigo-500 to-indigo-600",
    pink: "from-pink-500 to-pink-600",
  }

  const changeClasses = {
    positive: "text-green-600 bg-green-50",
    negative: "text-red-600 bg-red-50",
    neutral: "text-gray-600 bg-gray-50",
  }

  return (
    <div
      className={`bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <div
              className={`w-12 h-12 bg-gradient-to-br ${colorClasses[color]} rounded-xl flex items-center justify-center text-white shadow-lg`}
            >
              {icon}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-3xl font-bold text-gray-900">{value}</p>
            {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}

            <div className="flex items-center justify-between">
              {change && (
                <div
                  className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${changeClasses[changeType]}`}
                >
                  {changeType === "positive" && (
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17l9.2-9.2M17 17V7H7" />
                    </svg>
                  )}
                  {changeType === "negative" && (
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 7l-9.2 9.2M7 7v10h10" />
                    </svg>
                  )}
                  {change}
                </div>
              )}

              {trend && (
                <div className="flex items-end space-x-1 h-8">
                  {trend.map((value, index) => (
                    <div
                      key={index}
                      className={`w-1 bg-gradient-to-t ${colorClasses[color]} rounded-full opacity-60`}
                      style={{ height: `${(value / Math.max(...trend)) * 100}%` }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
