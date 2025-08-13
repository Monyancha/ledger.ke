"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import DateFilter from "@/components/ui/date-filter"
import ChartWrapper from "@/components/charts/chart-wrapper"
import EnhancedStatCard from "@/components/ui/enhanced-stat-card"
import ReportTable from "@/components/ui/report-table"

export default function PartnerSuppliersPage() {
  // Partner Suppliers specific data
  const supplierGrowthData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "New Suppliers",
        data: [12, 18, 15, 22, 19, 25],
        borderColor: "#A33DA1",
        backgroundColor: "rgba(163, 61, 161, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const supplierCategoryData = {
    labels: ["Manufacturing", "Construction", "Technology", "Services", "Others"],
    datasets: [
      {
        data: [35, 25, 20, 15, 5],
        backgroundColor: ["#A33DA1", "#ff6900", "#3b82f6", "#10b981", "#f59e0b"],
        borderWidth: 0,
      },
    ],
  }

  const suppliersData = [
    {
      supplier_id: "SUP001234",
      company_name: "ABC Suppliers Ltd",
      contact_person: "John Doe",
      business_category: "Manufacturing",
      credit_limit: "KES 2,000,000",
      outstanding_balance: "KES 1,200,000",
      payment_terms: "30 days",
      status: "Active",
      registration_date: "2024-01-10",
    },
    {
      supplier_id: "SUP001235",
      company_name: "XYZ Construction",
      contact_person: "Jane Smith",
      business_category: "Construction",
      credit_limit: "KES 1,500,000",
      outstanding_balance: "KES 800,000",
      payment_terms: "45 days",
      status: "Active",
      registration_date: "2024-01-15",
    },
  ]

  const columns = [
    { key: "supplier_id", title: "Supplier ID", sortable: true },
    { key: "company_name", title: "Company Name", sortable: true },
    { key: "contact_person", title: "Contact Person", sortable: true },
    { key: "business_category", title: "Business Category", sortable: true },
    { key: "credit_limit", title: "Credit Limit", sortable: true },
    { key: "outstanding_balance", title: "Outstanding Balance", sortable: true },
    { key: "payment_terms", title: "Payment Terms", sortable: true },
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
    { key: "registration_date", title: "Registration Date", sortable: true },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-8 fade-in">
        {/* Header */}
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Partner Suppliers</h1>
            <p className="text-gray-600 mt-2">Supplier network management and analytics</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Export Report
            </button>
            <button className="px-6 py-3 gradient-bg text-white rounded-xl font-medium hover:opacity-90 transition-opacity">
              Add Supplier
            </button>
          </div>
        </div>

        {/* Date Filter */}
        <DateFilter className="w-full" />

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <EnhancedStatCard
            title="Total Suppliers"
            value="324"
            change="+18.7% from last month"
            changeType="positive"
            color="purple"
            subtitle="Partner suppliers"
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
            title="Active Suppliers"
            value="287"
            change="+15.2% from last month"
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
            title="Total Credit Extended"
            value="KES 125M"
            change="+22.3% from last month"
            changeType="positive"
            color="green"
            subtitle="Credit facilities"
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
            title="Payment Performance"
            value="94.8%"
            change="+2.1% from last month"
            changeType="positive"
            color="orange"
            subtitle="On-time payments"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            }
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <ChartWrapper type="line" data={supplierGrowthData} title="Supplier Growth Trend" height={400} />
          <ChartWrapper type="doughnut" data={supplierCategoryData} title="Suppliers by Category" height={400} />
        </div>

        {/* Data Table */}
        <ReportTable
          title="Partner Suppliers Directory"
          columns={columns}
          data={suppliersData}
          exportable={true}
          searchable={true}
        />
      </div>
    </DashboardLayout>
  )
}
