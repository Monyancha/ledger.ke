"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import DateFilter from "@/components/ui/date-filter"
import ChartWrapper from "@/components/charts/chart-wrapper"
import EnhancedStatCard from "@/components/ui/enhanced-stat-card"
import ReportTable from "@/components/ui/report-table"

export default function PartnersPage() {
  // Partners specific data
  const partnerGrowthData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "New Partners",
        data: [3, 5, 4, 7, 6, 8],
        borderColor: "#ff6900",
        backgroundColor: "rgba(255, 105, 0, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const partnerTypeData = {
    labels: ["Corporate Partners", "SME Partners", "Government Entities", "NGOs", "Others"],
    datasets: [
      {
        data: [40, 30, 15, 10, 5],
        backgroundColor: ["#A33DA1", "#ff6900", "#3b82f6", "#10b981", "#f59e0b"],
        borderWidth: 0,
      },
    ],
  }

  const partnersData = [
    {
      partner_id: "PTN001234",
      organization_name: "Kenya Airways",
      partner_type: "Corporate Partners",
      contact_person: "Sarah Johnson",
      employees_count: "4,500",
      credit_facility: "KES 50,000,000",
      active_loans: 1247,
      total_disbursed: "KES 28,500,000",
      status: "Active",
    },
    {
      partner_id: "PTN001235",
      organization_name: "Safaricom PLC",
      partner_type: "Corporate Partners",
      contact_person: "Michael Ochieng",
      employees_count: "6,200",
      credit_facility: "KES 75,000,000",
      active_loans: 1856,
      total_disbursed: "KES 42,300,000",
      status: "Active",
    },
  ]

  const columns = [
    { key: "partner_id", title: "Partner ID", sortable: true },
    { key: "organization_name", title: "Organization Name", sortable: true },
    { key: "partner_type", title: "Partner Type", sortable: true },
    { key: "contact_person", title: "Contact Person", sortable: true },
    { key: "employees_count", title: "Employees", sortable: true },
    { key: "credit_facility", title: "Credit Facility", sortable: true },
    { key: "active_loans", title: "Active Loans", sortable: true },
    { key: "total_disbursed", title: "Total Disbursed", sortable: true },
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
            <h1 className="text-4xl font-bold text-gray-900">Partners</h1>
            <p className="text-gray-600 mt-2">Strategic partnership management and analytics</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Export Report
            </button>
            <button className="px-6 py-3 gradient-bg text-white rounded-xl font-medium hover:opacity-90 transition-opacity">
              Add Partner
            </button>
          </div>
        </div>

        {/* Date Filter */}
        <DateFilter className="w-full" />

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <EnhancedStatCard
            title="Total Partners"
            value="47"
            change="+8 new this quarter"
            changeType="positive"
            color="orange"
            subtitle="Strategic partners"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            }
          />
          <EnhancedStatCard
            title="Total Employees"
            value="125,400"
            change="+12,300 this quarter"
            changeType="positive"
            color="blue"
            subtitle="Across all partners"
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
            title="Total Credit Facilities"
            value="KES 2.8B"
            change="+450M this quarter"
            changeType="positive"
            color="green"
            subtitle="Approved facilities"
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
            title="Partnership Score"
            value="8.7/10"
            change="+0.3 this quarter"
            changeType="positive"
            color="purple"
            subtitle="Average satisfaction"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                />
              </svg>
            }
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <ChartWrapper type="line" data={partnerGrowthData} title="Partner Growth Trend" height={400} />
          <ChartWrapper type="doughnut" data={partnerTypeData} title="Partners by Type" height={400} />
        </div>

        {/* Data Table */}
        <ReportTable
          title="Strategic Partners Directory"
          columns={columns}
          data={partnersData}
          exportable={true}
          searchable={true}
        />
      </div>
    </DashboardLayout>
  )
}
