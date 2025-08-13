"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import DateFilter from "@/components/ui/date-filter"
import ChartWrapper from "@/components/charts/chart-wrapper"
import EnhancedStatCard from "@/components/ui/enhanced-stat-card"
import ReportTable from "@/components/ui/report-table"

export default function RevolvingFundPage() {
  // Revolving Fund specific data
  const revolvingFundUsageData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Fund Utilization (KES)",
        data: [1800000, 2100000, 1950000, 2300000, 2150000, 2500000],
        borderColor: "#A33DA1",
        backgroundColor: "rgba(163, 61, 161, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const utilizationRateData = {
    labels: ["0-25%", "26-50%", "51-75%", "76-100%"],
    datasets: [
      {
        data: [15, 25, 35, 25],
        backgroundColor: ["#ef4444", "#f59e0b", "#3b82f6", "#10b981"],
        borderWidth: 0,
      },
    ],
  }

  const revolvingFundData = [
    {
      fund_id: "RF001234",
      customer_name: "ABC Manufacturing",
      credit_limit: "KES 2,000,000",
      utilized_amount: "KES 1,500,000",
      available_balance: "KES 500,000",
      utilization_rate: "75%",
      interest_rate: "20%",
      status: "Active",
      last_drawdown: "2024-01-18",
    },
    {
      fund_id: "RF001235",
      customer_name: "XYZ Traders",
      credit_limit: "KES 1,500,000",
      utilized_amount: "KES 900,000",
      available_balance: "KES 600,000",
      utilization_rate: "60%",
      interest_rate: "18%",
      status: "Active",
      last_drawdown: "2024-01-20",
    },
  ]

  const columns = [
    { key: "fund_id", title: "Fund ID", sortable: true },
    { key: "customer_name", title: "Customer Name", sortable: true },
    { key: "credit_limit", title: "Credit Limit", sortable: true },
    { key: "utilized_amount", title: "Utilized Amount", sortable: true },
    { key: "available_balance", title: "Available Balance", sortable: true },
    { key: "utilization_rate", title: "Utilization Rate", sortable: true },
    { key: "interest_rate", title: "Interest Rate", sortable: true },
    {
      key: "status",
      title: "Status",
      sortable: true,
      render: (value: string) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            value === "Active"
              ? "bg-green-100 text-green-800"
              : value === "Suspended"
                ? "bg-yellow-100 text-yellow-800"
                : "bg-red-100 text-red-800"
          }`}
        >
          {value}
        </span>
      ),
    },
    { key: "last_drawdown", title: "Last Drawdown", sortable: true },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-8 fade-in">
        {/* Header */}
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Revolving Fund</h1>
            <p className="text-gray-600 mt-2">Flexible credit facilities and working capital solutions</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Export Report
            </button>
            <button className="px-6 py-3 gradient-bg text-white rounded-xl font-medium hover:opacity-90 transition-opacity">
              New Revolving Fund
            </button>
          </div>
        </div>

        {/* Date Filter */}
        <DateFilter className="w-full" />

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <EnhancedStatCard
            title="Total Credit Limits"
            value="KES 23.1M"
            change="+13.5% from last month"
            changeType="positive"
            color="purple"
            subtitle="Approved credit facilities"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
            }
          />
          <EnhancedStatCard
            title="Utilized Amount"
            value="KES 16.8M"
            change="+18.2% from last month"
            changeType="positive"
            color="blue"
            subtitle="Currently utilized"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            }
          />
          <EnhancedStatCard
            title="Utilization Rate"
            value="72.7%"
            change="+4.3% from last month"
            changeType="positive"
            color="green"
            subtitle="Average utilization"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            }
          />
          <EnhancedStatCard
            title="Active Facilities"
            value="89"
            change="+7 new this month"
            changeType="positive"
            color="orange"
            subtitle="Active credit lines"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <ChartWrapper type="line" data={revolvingFundUsageData} title="Monthly Fund Utilization" height={400} />
          <ChartWrapper type="doughnut" data={utilizationRateData} title="Utilization Rate Distribution" height={400} />
        </div>

        {/* Data Table */}
        <ReportTable
          title="Revolving Fund Portfolio"
          columns={columns}
          data={revolvingFundData}
          exportable={true}
          searchable={true}
        />
      </div>
    </DashboardLayout>
  )
}
