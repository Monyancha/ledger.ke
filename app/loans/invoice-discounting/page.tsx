"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import DateFilter from "@/components/ui/date-filter"
import ChartWrapper from "@/components/charts/chart-wrapper"
import EnhancedStatCard from "@/components/ui/enhanced-stat-card"
import ReportTable from "@/components/ui/report-table"

export default function InvoiceDiscountingPage() {
  // Invoice Discounting specific data
  const invoiceVolumeData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Invoice Value (KES)",
        data: [5200000, 6800000, 6200000, 7500000, 6900000, 8200000],
        borderColor: "#A33DA1",
        backgroundColor: "rgba(163, 61, 161, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const invoiceStatusData = {
    labels: ["Approved", "Under Review", "Paid", "Overdue", "Rejected"],
    datasets: [
      {
        data: [35, 20, 30, 10, 5],
        backgroundColor: ["#10b981", "#f59e0b", "#3b82f6", "#ef4444", "#6b7280"],
        borderWidth: 0,
      },
    ],
  }

  const invoiceData = [
    {
      invoice_id: "INV001234",
      supplier_name: "ABC Suppliers Ltd",
      invoice_number: "INV-2024-001",
      invoice_amount: "KES 250,000",
      advance_amount: "KES 200,000",
      advance_rate: "80%",
      due_date: "2024-03-15",
      status: "Approved",
      days_to_maturity: 25,
    },
    {
      invoice_id: "INV001235",
      supplier_name: "XYZ Trading Co",
      invoice_number: "INV-2024-002",
      invoice_amount: "KES 180,000",
      advance_amount: "KES 135,000",
      advance_rate: "75%",
      due_date: "2024-03-20",
      status: "Under Review",
      days_to_maturity: 30,
    },
  ]

  const columns = [
    { key: "invoice_id", title: "Invoice ID", sortable: true },
    { key: "supplier_name", title: "Supplier Name", sortable: true },
    { key: "invoice_number", title: "Invoice Number", sortable: true },
    { key: "invoice_amount", title: "Invoice Amount", sortable: true },
    { key: "advance_amount", title: "Advance Amount", sortable: true },
    { key: "advance_rate", title: "Advance Rate", sortable: true },
    { key: "due_date", title: "Due Date", sortable: true },
    {
      key: "status",
      title: "Status",
      sortable: true,
      render: (value: string) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            value === "Approved"
              ? "bg-green-100 text-green-800"
              : value === "Under Review"
                ? "bg-yellow-100 text-yellow-800"
                : value === "Paid"
                  ? "bg-blue-100 text-blue-800"
                  : "bg-red-100 text-red-800"
          }`}
        >
          {value}
        </span>
      ),
    },
    { key: "days_to_maturity", title: "Days to Maturity", sortable: true },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-8 fade-in">
        {/* Header */}
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Invoice Discounting</h1>
            <p className="text-gray-600 mt-2">Invoice financing and supplier payment solutions</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Export Report
            </button>
            <button className="px-6 py-3 gradient-bg text-white rounded-xl font-medium hover:opacity-90 transition-opacity">
              New Invoice
            </button>
          </div>
        </div>

        {/* Date Filter */}
        <DateFilter className="w-full" />

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <EnhancedStatCard
            title="Total Portfolio"
            value="KES 67.8M"
            change="+22.1% from last month"
            changeType="positive"
            color="purple"
            subtitle="Active invoice financing"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            }
          />
          <EnhancedStatCard
            title="Active Invoices"
            value="324"
            change="+18.5% from last month"
            changeType="positive"
            color="blue"
            subtitle="Under financing"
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
            title="Average Advance Rate"
            value="78%"
            change="+2.3% from last month"
            changeType="positive"
            color="green"
            subtitle="Of invoice value"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            }
          />
          <EnhancedStatCard
            title="Collection Rate"
            value="94.5%"
            change="+1.8% from last month"
            changeType="positive"
            color="orange"
            subtitle="Successful collections"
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
          <ChartWrapper type="line" data={invoiceVolumeData} title="Monthly Invoice Volume" height={400} />
          <ChartWrapper type="doughnut" data={invoiceStatusData} title="Invoice Status Distribution" height={400} />
        </div>

        {/* Data Table */}
        <ReportTable
          title="Invoice Discounting Portfolio"
          columns={columns}
          data={invoiceData}
          exportable={true}
          searchable={true}
        />
      </div>
    </DashboardLayout>
  )
}
