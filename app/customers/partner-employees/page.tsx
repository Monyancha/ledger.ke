"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import DateFilter from "@/components/ui/date-filter"
import ChartWrapper from "@/components/charts/chart-wrapper"
import EnhancedStatCard from "@/components/ui/enhanced-stat-card"
import ReportTable from "@/components/ui/report-table"

export default function PartnerEmployeesPage() {
  // Partner Employees specific data
  const employeeGrowthData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "New Employees",
        data: [45, 52, 48, 61, 55, 67],
        borderColor: "#ff6900",
        backgroundColor: "rgba(255, 105, 0, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const employeesByCompanyData = {
    labels: ["Company A", "Company B", "Company C", "Company D", "Company E"],
    datasets: [
      {
        data: [35, 25, 20, 12, 8],
        backgroundColor: ["#ff6900", "#6b46c1", "#3b82f6", "#10b981", "#f59e0b"],
        borderWidth: 0,
      },
    ],
  }

  const employeesData = [
    {
      employee_id: "EMP001234",
      name: "John Doe",
      company: "Company A",
      department: "Finance",
      salary_range: "KES 80,000 - 100,000",
      loan_limit: "KES 50,000",
      active_loans: 2,
      total_borrowed: "KES 75,000",
      status: "Active",
    },
    {
      employee_id: "EMP001235",
      name: "Jane Smith",
      company: "Company B",
      department: "HR",
      salary_range: "KES 100,000 - 120,000",
      loan_limit: "KES 60,000",
      active_loans: 1,
      total_borrowed: "KES 40,000",
      status: "Active",
    },
  ]

  const columns = [
    { key: "employee_id", title: "Employee ID", sortable: true },
    { key: "name", title: "Name", sortable: true },
    { key: "company", title: "Company", sortable: true },
    { key: "department", title: "Department", sortable: true },
    { key: "salary_range", title: "Salary Range", sortable: true },
    { key: "loan_limit", title: "Loan Limit", sortable: true },
    { key: "active_loans", title: "Active Loans", sortable: true },
    { key: "total_borrowed", title: "Total Borrowed", sortable: true },
    {
      key: "status",
      title: "Status",
      sortable: true,
      render: (value: string) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            value === "Active"
              ? "bg-green-100 text-green-800"
              : value === "Inactive"
                ? "bg-red-100 text-red-800"
                : "bg-yellow-100 text-yellow-800"
          }`}
        >
          {value}
        </span>
      ),
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-8 fade-in">
        {/* Header */}
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Partner Employees</h1>
            <p className="text-gray-600 mt-2">Employee customer segment analytics and management</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Export Report
            </button>
            <button className="px-6 py-3 gradient-bg text-white rounded-xl font-medium hover:opacity-90 transition-opacity">
              Add Employee
            </button>
          </div>
        </div>

        {/* Date Filter */}
        <DateFilter className="w-full" />

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <EnhancedStatCard
            title="Total Employees"
            value="1,847"
            change="+12.5% from last month"
            changeType="positive"
            color="orange"
            subtitle="Partner employees"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                />
              </svg>
            }
          />
          <EnhancedStatCard
            title="Active Borrowers"
            value="923"
            change="+8.2% from last month"
            changeType="positive"
            color="blue"
            subtitle="With active loans"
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
            title="Average Loan Size"
            value="KES 42K"
            change="+5.8% from last month"
            changeType="positive"
            color="green"
            subtitle="Per employee"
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
            title="Default Rate"
            value="1.2%"
            change="-0.3% from last month"
            changeType="positive"
            color="purple"
            subtitle="Lowest risk segment"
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
          <ChartWrapper type="line" data={employeeGrowthData} title="Employee Growth Trend" height={400} />
          <ChartWrapper type="doughnut" data={employeesByCompanyData} title="Employees by Company" height={400} />
        </div>

        {/* Data Table */}
        <ReportTable
          title="Partner Employees Directory"
          columns={columns}
          data={employeesData}
          exportable={true}
          searchable={true}
        />
      </div>
    </DashboardLayout>
  )
}
