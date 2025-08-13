"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import DateFilter from "@/components/ui/date-filter"
import ChartWrapper from "@/components/charts/chart-wrapper"
import EnhancedStatCard from "@/components/ui/enhanced-stat-card"
import ReportTable from "@/components/ui/report-table"

export default function BusinessAdvancePage() {
  // Business Advance specific data
  const businessAdvanceVolumeData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Advance Amount (KES)",
        data: [4200000, 4800000, 4500000, 5200000, 4900000, 5500000],
        borderColor: "#A33DA1",
        backgroundColor: "rgba(163, 61, 161, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const businessSectorData = {
    labels: ["Manufacturing", "Retail", "Services", "Agriculture", "Technology"],
    datasets: [
      {
        data: [30, 25, 20, 15, 10],
        backgroundColor: ["#A33DA1", "#ff6900", "#3b82f6", "#10b981", "#f59e0b"],
        borderWidth: 0,
      },
    ],
  }

  const businessAdvanceData = [
    {
      loan_id: "BA001234",
      business_name: "Tech Solutions Ltd",
      business_type: "Technology",
      advance_amount: "KES 500,000",
      purpose: "Working Capital",
      repayment_period: "12 months",
      interest_rate: "18%",
      status: "Active",
      disbursement_date: "2024-01-15",
    },
    {
      loan_id: "BA001235",
      business_name: "Green Farm Co",
      business_type: "Agriculture",
      advance_amount: "KES 300,000",
      purpose: "Equipment Purchase",
      repayment_period: "18 months",
      interest_rate: "16%",
      status: "Active",
      disbursement_date: "2024-01-20",
    },
  ]

  const columns = [
    { key: "loan_id", title: "Loan ID", sortable: true },
    { key: "business_name", title: "Business Name", sortable: true },
    { key: "business_type", title: "Business Type", sortable: true },
    { key: "advance_amount", title: "Advance Amount", sortable: true },
    { key: "purpose", title: "Purpose", sortable: true },
    { key: "repayment_period", title: "Repayment Period", sortable: true },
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
            <h1 className="text-4xl font-bold text-gray-900">Business Advance</h1>
            <p className="text-gray-600 mt-2">Business financing and working capital solutions</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Export Report
            </button>
            <button className="px-6 py-3 gradient-bg text-white rounded-xl font-medium hover:opacity-90 transition-opacity">
              New Business Advance
            </button>
          </div>
        </div>

        {/* Date Filter */}
        <DateFilter className="w-full" />

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <EnhancedStatCard
            title="Total Portfolio"
            value="KES 52.3M"
            change="+19.7% from last month"
            changeType="positive"
            color="purple"
            subtitle="Active business advances"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            }
          />
          <EnhancedStatCard
            title="Active Advances"
            value="186"
            change="+14.2% from last month"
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
            value="KES 281K"
            change="+8.5% from last month"
            changeType="positive"
            color="green"
            subtitle="Average advance amount"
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
            value="3.2%"
            change="-0.8% from last month"
            changeType="positive"
            color="orange"
            subtitle="Portfolio at risk"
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
          <ChartWrapper
            type="line"
            data={businessAdvanceVolumeData}
            title="Monthly Business Advance Volume"
            height={400}
          />
          <ChartWrapper
            type="doughnut"
            data={businessSectorData}
            title="Distribution by Business Sector"
            height={400}
          />
        </div>

        {/* Data Table */}
        <ReportTable
          title="Business Advance Portfolio"
          columns={columns}
          data={businessAdvanceData}
          exportable={true}
          searchable={true}
        />
      </div>
    </DashboardLayout>
  )
}
