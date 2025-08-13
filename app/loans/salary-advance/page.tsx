"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import DateFilter from "@/components/ui/date-filter"
import ChartWrapper from "@/components/charts/chart-wrapper"
import EnhancedStatCard from "@/components/ui/enhanced-stat-card"
import ReportTable from "@/components/ui/report-table"

export default function SalaryAdvancePage() {
  // Salary Advance specific data
  const salaryAdvanceVolumeData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Disbursed Amount (KES)",
        data: [3200000, 3800000, 3500000, 4200000, 3900000, 4500000],
        borderColor: "#ff6900",
        backgroundColor: "rgba(255, 105, 0, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const employerDistributionData = {
    labels: ["Company A", "Company B", "Company C", "Company D", "Others"],
    datasets: [
      {
        data: [35, 25, 20, 12, 8],
        backgroundColor: ["#ff6900", "#6b46c1", "#3b82f6", "#10b981", "#f59e0b"],
        borderWidth: 0,
      },
    ],
  }

  const salaryAdvanceData = [
    {
      loan_id: "SA001234",
      employee_name: "John Doe",
      employer: "Company A",
      salary: "KES 80,000",
      advance_amount: "KES 40,000",
      repayment_date: "2024-02-15",
      status: "Active",
      days_to_repayment: 15,
    },
    {
      loan_id: "SA001235",
      employee_name: "Jane Smith",
      employer: "Company B",
      salary: "KES 120,000",
      advance_amount: "KES 60,000",
      repayment_date: "2024-02-20",
      status: "Active",
      days_to_repayment: 20,
    },
  ]

  const columns = [
    { key: "loan_id", title: "Loan ID", sortable: true },
    { key: "employee_name", title: "Employee Name", sortable: true },
    { key: "employer", title: "Employer", sortable: true },
    { key: "salary", title: "Monthly Salary", sortable: true },
    { key: "advance_amount", title: "Advance Amount", sortable: true },
    { key: "repayment_date", title: "Repayment Date", sortable: true },
    {
      key: "status",
      title: "Status",
      sortable: true,
      render: (value: string) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            value === "Active"
              ? "bg-green-100 text-green-800"
              : value === "Completed"
                ? "bg-blue-100 text-blue-800"
                : "bg-red-100 text-red-800"
          }`}
        >
          {value}
        </span>
      ),
    },
    { key: "days_to_repayment", title: "Days to Repayment", sortable: true },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Salary Advance</h1>
            <p className="text-gray-600 mt-1">Employee salary advance management and analytics</p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-3">
            <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Export Data
            </button>
            <button className="gradient-bg text-white px-6 py-2 rounded-xl font-medium hover:opacity-90 transition-opacity">
              New Loan
            </button>
          </div>
        </div>

        {/* Date Filter */}
        <DateFilter className="w-full" />

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <EnhancedStatCard
            title="Total Portfolio"
            value="KES 45.2M"
            change="+15.3% from last month"
            changeType="positive"
            color="orange"
            subtitle="Active salary advances"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                />
              </svg>
            }
          />
          <EnhancedStatCard
            title="Active Advances"
            value="1,247"
            change="+8.7% from last month"
            changeType="positive"
            color="blue"
            subtitle="Currently active"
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
          <EnhancedStatCard
            title="Average Advance"
            value="KES 36K"
            change="+2.1% from last month"
            changeType="positive"
            color="green"
            subtitle="Average advance amount"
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
            title="Collection Rate"
            value="96.8%"
            change="+1.2% from last month"
            changeType="positive"
            color="purple"
            subtitle="Successful collections"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            }
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <ChartWrapper type="line" data={salaryAdvanceVolumeData} title="Monthly Disbursement Trend" height={400} />
          <ChartWrapper type="doughnut" data={employerDistributionData} title="Distribution by Employer" height={400} />
        </div>

        {/* Data Table */}
        <ReportTable
          title="Salary Advance Portfolio"
          columns={columns}
          data={salaryAdvanceData}
          exportable={true}
          searchable={true}
        />
      </div>
    </DashboardLayout>
  )
}
