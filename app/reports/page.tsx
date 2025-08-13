"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import DateFilter from "@/components/ui/date-filter"
import ReportTable from "@/components/ui/report-table"
import { useState } from "react"

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState("loan-portfolio")

  const reportCategories = [
    {
      id: "operational",
      name: "Credit Reports",
      reports: [
        { id: "loan-portfolio", name: "Loan Portfolio", description: "Portfolio analysis" },
        { id: "disbursement", name: "Disbursements", description: "Disbursement tracking" },
        { id: "repayments", name: "Repayments", description: "Payment analysis" },
        { id: "unallocated", name: "Unallocated", description: "Unallocated payments" },
        { id: "reconciliation", name: "Reconciliation", description: "Pending reconciliation" },
        { id: "arrears", name: "Arrears", description: "Overdue analysis" },
        { id: "performance", name: "Performance", description: "Performance metrics" },
        { id: "tat", name: "TAT Report", description: "Processing time" },
        { id: "missed-deduction", name: "Missed Deduction", description: "Deduction failures" },
        { id: "customer-service", name: "Customer Service", description: "Support metrics" },
        { id: "running-balance", name: "Running Balance", description: "Balance tracking" },
        { id: "invoice-tracking", name: "Invoice Tracking", description: "Invoice status" },
      ],
    },
    {
      id: "financial",
      name: "Finance Reports",
      reports: [
        { id: "balance-sheet", name: "Balance Sheet", description: "Assets & liabilities" },
        { id: "profit-loss", name: "P&L Statement", description: "Income & expenses" },
        { id: "trial-balance", name: "Trial Balance", description: "Account balances" },
        { id: "cashflow", name: "Cash Flow", description: "Cash analysis" },
        { id: "finance", name: "Finance Report", description: "Financial performance" },
      ],
    },
    {
      id: "monthly",
      name: "Revenue & Profitability",
      reports: [
        { id: "monthly-summary", name: "Summary", description: "Monthly overview" },
        { id: "monthly-disbursement", name: "Disbursements", description: "Monthly disbursements" },
        { id: "monthly-collection", name: "Collections", description: "Monthly collections" },
        { id: "monthly-arrears", name: "Arrears", description: "Monthly overdue" },
      ],
    },
  ]

  // Sample data for different reports
  const loanPortfolioData = [
    {
      loan_id: "LN001234",
      customer_name: "John Doe",
      product_type: "Salary Advance",
      principal_amount: "KES 50,000",
      outstanding_balance: "KES 35,000",
      interest_rate: "15%",
      disbursement_date: "2024-01-15",
      maturity_date: "2024-07-15",
      status: "Active",
      days_outstanding: 45,
    },
    {
      loan_id: "LN001235",
      customer_name: "Jane Smith",
      product_type: "Business Advance",
      principal_amount: "KES 100,000",
      outstanding_balance: "KES 75,000",
      interest_rate: "18%",
      disbursement_date: "2024-01-10",
      maturity_date: "2024-12-10",
      status: "Active",
      days_outstanding: 50,
    },
  ]

  const balanceSheetData = [
    {
      account: "Cash and Cash Equivalents",
      category: "Current Assets",
      amount: "KES 15,250,000",
      percentage: "12.5%",
    },
    {
      account: "Loan Portfolio",
      category: "Current Assets",
      amount: "KES 127,500,000",
      percentage: "85.2%",
    },
    {
      account: "Customer Deposits",
      category: "Current Liabilities",
      amount: "KES 8,750,000",
      percentage: "5.8%",
    },
    {
      account: "Retained Earnings",
      category: "Equity",
      amount: "KES 45,200,000",
      percentage: "30.1%",
    },
  ]

  const getReportData = () => {
    switch (selectedReport) {
      case "balance-sheet":
        return balanceSheetData
      default:
        return loanPortfolioData
    }
  }

  const getReportColumns = () => {
    switch (selectedReport) {
      case "balance-sheet":
        return [
          { key: "account", title: "Account", sortable: true },
          { key: "category", title: "Category", sortable: true },
          { key: "amount", title: "Amount", sortable: true },
          { key: "percentage", title: "Percentage", sortable: true },
        ]
      default:
        return [
          { key: "loan_id", title: "Loan ID", sortable: true },
          { key: "customer_name", title: "Customer Name", sortable: true },
          { key: "product_type", title: "Product Type", sortable: true },
          { key: "principal_amount", title: "Principal Amount", sortable: true },
          { key: "outstanding_balance", title: "Outstanding Balance", sortable: true },
          { key: "interest_rate", title: "Interest Rate", sortable: true },
          { key: "disbursement_date", title: "Disbursement Date", sortable: true },
          { key: "maturity_date", title: "Maturity Date", sortable: true },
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
          { key: "days_outstanding", title: "Days Outstanding", sortable: true },
        ]
    }
  }

  const getCurrentReport = () => {
    for (const category of reportCategories) {
      const report = category.reports.find((r) => r.id === selectedReport)
      if (report) return report
    }
    return reportCategories[0].reports[0]
  }

  const getCurrentCategory = () => {
    return reportCategories.find((c) => c.reports.some((r) => r.id === selectedReport))?.id || "operational"
  }

  return (
    <DashboardLayout>
      <div className="space-y-8 fade-in">
        {/* Header */}
      

        {/* Date Filter */}
        <DateFilter className="w-full" />

        {/* Modern Report Interface */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden w-full max-w-full">
  {/* Category Tabs */}
  <div className="border-b border-gray-200 bg-gray-50 overflow-x-auto scrollbar-hide touch-auto">
    <nav className="flex sm:flex-wrap space-x-6 sm:space-x-8 px-4 sm:px-6 min-w-max sm:min-w-full" aria-label="Tabs">
      {reportCategories.map((category) => (
        <button
          key={category.id}
          className={`py-4 px-1 whitespace-nowrap border-b-2 font-medium text-sm transition-colors ${
            getCurrentCategory() === category.id
              ? "border-purple-500 text-purple-600"
              : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
          }`}
        >
          {category.name}
        </button>
      ))}
    </nav>
  </div>

  {/* Report Selection */}
  <div className="p-4 sm:p-6">
    {reportCategories.map((category) => (
      <div key={category.id} className={`${getCurrentCategory() === category.id ? "block" : "hidden"}`}>
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{category.name} Reports</h3>
          <p className="text-sm text-gray-600">Select a report to view detailed analytics and data</p>
        </div>

        {/* Horizontal Scrollable Report Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-1">
          <div className="flex space-x-3 pb-4 overflow-x-auto scrollbar-hide touch-auto">
            {category.reports.map((report) => (
              <button
                key={report.id}
                onClick={() => setSelectedReport(report.id)}
                className={`flex-shrink-0 px-4 py-3 rounded-xl border text-left transition-all duration-200 min-w-[200px] ${
                  selectedReport === report.id
                    ? "border-purple-500 bg-gradient-to-r from-purple-50 to-orange-50 shadow-md"
                    : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                <h4
                  className={`font-semibold mb-1 ${
                    selectedReport === report.id ? "text-purple-900" : "text-gray-900"
                  }`}
                >
                  {report.name}
                </h4>
                <p className={`text-xs ${selectedReport === report.id ? "text-purple-700" : "text-gray-600"}`}>
                  {report.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    ))}
  </div>
</div>


        {/* Report Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Records</p>
                <p className="text-2xl font-bold text-gray-900">{getReportData().length.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Report Generated</p>
                <p className="text-2xl font-bold text-gray-900">Just Now</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Data Accuracy</p>
                <p className="text-2xl font-bold text-gray-900">99.8%</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Export Options</p>
                <p className="text-2xl font-bold text-gray-900">3</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Report Table */}
        <ReportTable
          title={getCurrentReport().name}
          columns={getReportColumns()}
          data={getReportData()}
          exportable={true}
          searchable={true}
        />

        {/* Advanced Filters */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Advanced Filters</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Product Type</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option>All Products</option>
                <option>Salary Advance</option>
                <option>Business Advance</option>
                <option>Invoice Discounting</option>
                <option>Logbook Loans</option>
                <option>Revolving Fund</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Customer Category</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option>All Categories</option>
                <option>Partner Employees</option>
                <option>Partner Suppliers</option>
                <option>Partners</option>
                <option>Individual Clients</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option>All Statuses</option>
                <option>Active</option>
                <option>Completed</option>
                <option>Overdue</option>
                <option>Due</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Amount Range</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option>All Amounts</option>
                <option>&lt; KES 50,000</option>
                <option>KES 50,000 - 100,000</option>
                <option>KES 100,000 - 500,000</option>
                <option>&gt; KES 500,000</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end mt-4">
            <button className="px-6 py-2 gradient-bg text-white rounded-xl hover:opacity-90 transition-opacity">
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
