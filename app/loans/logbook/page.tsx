"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import DateFilter from "@/components/ui/date-filter"
import ChartWrapper from "@/components/charts/chart-wrapper"
import EnhancedStatCard from "@/components/ui/enhanced-stat-card"
import ReportTable from "@/components/ui/report-table"

export default function LogbookLoansPage() {
  // Logbook Loans specific data
  const logbookVolumeData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Loan Amount (KES)",
        data: [2800000, 3200000, 3000000, 3500000, 3300000, 3800000],
        borderColor: "#ff6900",
        backgroundColor: "rgba(255, 105, 0, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const vehicleTypeData = {
    labels: ["Personal Cars", "Commercial Vehicles", "Motorcycles", "Trucks", "Others"],
    datasets: [
      {
        data: [45, 25, 15, 10, 5],
        backgroundColor: ["#A33DA1", "#ff6900", "#3b82f6", "#10b981", "#f59e0b"],
        borderWidth: 0,
      },
    ],
  }

  const logbookData = [
    {
      loan_id: "LB001234",
      customer_name: "Peter Kamau",
      vehicle_make: "Toyota Corolla",
      vehicle_year: "2018",
      loan_amount: "KES 800,000",
      vehicle_value: "KES 1,200,000",
      ltv_ratio: "67%",
      repayment_period: "24 months",
      status: "Active",
      disbursement_date: "2024-01-10",
    },
    {
      loan_id: "LB001235",
      customer_name: "Mary Wanjiku",
      vehicle_make: "Nissan X-Trail",
      vehicle_year: "2020",
      loan_amount: "KES 1,200,000",
      vehicle_value: "KES 1,800,000",
      ltv_ratio: "67%",
      repayment_period: "36 months",
      status: "Active",
      disbursement_date: "2024-01-15",
    },
  ]

  const columns = [
    { key: "loan_id", title: "Loan ID", sortable: true },
    { key: "customer_name", title: "Customer Name", sortable: true },
    { key: "vehicle_make", title: "Vehicle Make", sortable: true },
    { key: "vehicle_year", title: "Year", sortable: true },
    { key: "loan_amount", title: "Loan Amount", sortable: true },
    { key: "vehicle_value", title: "Vehicle Value", sortable: true },
    { key: "ltv_ratio", title: "LTV Ratio", sortable: true },
    { key: "repayment_period", title: "Repayment Period", sortable: true },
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
    { key: "disbursement_date", title: "Disbursement Date", sortable: true },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-8 fade-in">
        {/* Header */}
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Logbook Loans</h1>
            <p className="text-gray-600 mt-2">Vehicle-secured lending solutions</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Export Report
            </button>
            <button className="px-6 py-3 gradient-bg text-white rounded-xl font-medium hover:opacity-90 transition-opacity">
              New Logbook Loan
            </button>
          </div>
        </div>

        {/* Date Filter */}
        <DateFilter className="w-full" />

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <EnhancedStatCard
            title="Total Portfolio"
            value="KES 38.9M"
            change="+16.3% from last month"
            changeType="positive"
            color="orange"
            subtitle="Active logbook loans"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12a3 3 0 006 0m0 0a3 3 0 006 0m0 0v9a2 2 0 01-2 2H5a2 2 0 01-2-2V3a2 2 0 012-2h4l2 2h4a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            }
          />
          <EnhancedStatCard
            title="Active Loans"
            value="142"
            change="+11.8% from last month"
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
            title="Average LTV"
            value="65%"
            change="+1.2% from last month"
            changeType="positive"
            color="green"
            subtitle="Loan to value ratio"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            }
          />
          <EnhancedStatCard
            title="Recovery Rate"
            value="92.1%"
            change="+2.5% from last month"
            changeType="positive"
            color="purple"
            subtitle="Asset recovery success"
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
          <ChartWrapper type="line" data={logbookVolumeData} title="Monthly Logbook Loan Volume" height={400} />
          <ChartWrapper type="doughnut" data={vehicleTypeData} title="Distribution by Vehicle Type" height={400} />
        </div>

        {/* Data Table */}
        <ReportTable
          title="Logbook Loans Portfolio"
          columns={columns}
          data={logbookData}
          exportable={true}
          searchable={true}
        />
      </div>
    </DashboardLayout>
  )
}
