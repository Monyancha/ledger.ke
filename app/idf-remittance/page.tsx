"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import DateFilter from "@/components/ui/date-filter"
import ReportTable from "@/components/ui/report-table"
import ChartWrapper from "@/components/charts/chart-wrapper"
import EnhancedStatCard from "@/components/ui/enhanced-stat-card"
import { useState } from "react"

export default function IDFRemittancePage() {
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null)
  const [showRemittanceModal, setShowRemittanceModal] = useState(false)

  // Sample remittance data
  const remittanceData = [
    {
      id: 1,
      customer_name: "ABC Company Ltd",
      customer_code: "ABC001",
      total_loans: 15,
      paid_amount: "KES 2,450,000",
      pending_amount: "KES 850,000",
      overdue_amount: "KES 320,000",
      remittable_amount: "KES 1,280,000",
      last_remittance: "2024-01-15",
      status: "Active",
    },
    {
      id: 2,
      customer_name: "XYZ Industries",
      customer_code: "XYZ002",
      total_loans: 8,
      paid_amount: "KES 1,200,000",
      pending_amount: "KES 450,000",
      overdue_amount: "KES 180,000",
      remittable_amount: "KES 570,000",
      last_remittance: "2024-01-12",
      status: "Active",
    },
  ]

  const loanAnalysisData = {
    labels: ["Paid", "Pending", "Overdue", "Remittable"],
    datasets: [
      {
        data: [45, 25, 15, 15],
        backgroundColor: ["#10b981", "#f59e0b", "#ef4444", "#6b46c1"],
        borderWidth: 0,
      },
    ],
  }

  const monthlyRemittanceData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Remittance Amount (KES)",
        data: [2800000, 3200000, 2900000, 3500000, 3100000, 3800000],
        borderColor: "#ff6900",
        backgroundColor: "rgba(255, 105, 0, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const customerRemittanceData = {
    labels: ["ABC Company", "XYZ Industries", "DEF Corp", "GHI Ltd", "JKL Group"],
    datasets: [
      {
        label: "Remittance Amount (KES)",
        data: [1280000, 570000, 890000, 650000, 420000],
        backgroundColor: "#6b46c1",
        borderRadius: 8,
      },
    ],
  }

  const approvalWorkflowData = {
    labels: ["Pending Review", "Approved", "Rejected", "Processing"],
    datasets: [
      {
        data: [35, 45, 10, 10],
        backgroundColor: ["#f59e0b", "#10b981", "#ef4444", "#3b82f6"],
        borderWidth: 0,
      },
    ],
  }

  const remittanceColumns = [
    { key: "customer_name", title: "Customer Name", sortable: true },
    { key: "customer_code", title: "Customer Code", sortable: true },
    { key: "total_loans", title: "Total Loans", sortable: true },
    { key: "paid_amount", title: "Paid Amount", sortable: true },
    { key: "pending_amount", title: "Pending Amount", sortable: true },
    { key: "overdue_amount", title: "Overdue Amount", sortable: true },
    { key: "remittable_amount", title: "Remittable Amount", sortable: true },
    { key: "last_remittance", title: "Last Remittance", sortable: true },
    {
      key: "status",
      title: "Status",
      render: (value: string) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            value === "Active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
          }`}
        >
          {value}
        </span>
      ),
    },
    {
      key: "actions",
      title: "Actions",
      render: (value: any, row: any) => (
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedCustomer(row)}
            className="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs hover:bg-blue-700"
          >
            View Details
          </button>
          <button
            onClick={() => setShowRemittanceModal(true)}
            className="px-3 py-1 bg-purple-600 text-white rounded-lg text-xs hover:bg-purple-700"
          >
            Process
          </button>
        </div>
      ),
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6 fade-in">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">IDF Remittance Management</h1>
            <p className="text-gray-600 mt-1">Manage customer remittances and loan allocations</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button className="px-6 py-2 bg-white border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Export Report
            </button>
            <button
              onClick={() => setShowRemittanceModal(true)}
              className="px-6 py-2 gradient-bg text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
            >
              New Remittance
            </button>
          </div>
        </div>

        {/* Date Filter */}
        <DateFilter className="w-full" />

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <EnhancedStatCard
            title="Total Remittable"
            value="KES 18.5M"
            change="+12.3% from last month"
            changeType="positive"
            color="purple"
            subtitle="Available for remittance"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
            }
          />
          <EnhancedStatCard
            title="Pending Approval"
            value="KES 5.2M"
            change="+8.1% from last week"
            changeType="neutral"
            color="orange"
            subtitle="Awaiting approval"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
          />
          <EnhancedStatCard
            title="Processed Today"
            value="KES 2.8M"
            change="+15.7% from yesterday"
            changeType="positive"
            color="green"
            subtitle="Successfully processed"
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
            title="Active Customers"
            value="47"
            change="+3 new this month"
            changeType="positive"
            color="blue"
            subtitle="With remittable amounts"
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
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <ChartWrapper type="doughnut" data={loanAnalysisData} title="Loan Status Analysis" height={350} />
          <ChartWrapper type="line" data={monthlyRemittanceData} title="Monthly Remittance Trend" height={350} />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <ChartWrapper type="bar" data={customerRemittanceData} title="Top Customers by Remittance" height={350} />
          <ChartWrapper type="pie" data={approvalWorkflowData} title="Approval Workflow Status" height={350} />
        </div>

        {/* Remittance Table */}
        <ReportTable
          title="Customer Remittance Overview"
          columns={remittanceColumns}
          data={remittanceData}
          exportable={true}
          searchable={true}
        />

        {/* Workflow Steps */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Remittance Workflow</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900">1. Review</h4>
              <p className="text-sm text-gray-600">Analyze customer loan portfolio</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900">2. Calculate</h4>
              <p className="text-sm text-gray-600">Determine remittable amount</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900">3. Approve</h4>
              <p className="text-sm text-gray-600">Management approval process</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900">4. Process</h4>
              <p className="text-sm text-gray-600">Execute remittance payment</p>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Details Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">{selectedCustomer.customer_name} - Loan Analysis</h3>
              <button onClick={() => setSelectedCustomer(null)} className="p-2 hover:bg-gray-100 rounded-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm text-green-600 font-medium">Paid Amount</p>
                <p className="text-xl font-bold text-green-800">{selectedCustomer.paid_amount}</p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <p className="text-sm text-yellow-600 font-medium">Pending Amount</p>
                <p className="text-xl font-bold text-yellow-800">{selectedCustomer.pending_amount}</p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <p className="text-sm text-red-600 font-medium">Overdue Amount</p>
                <p className="text-xl font-bold text-red-800">{selectedCustomer.overdue_amount}</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <p className="text-sm text-purple-600 font-medium">Remittable Amount</p>
                <p className="text-xl font-bold text-purple-800">{selectedCustomer.remittable_amount}</p>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <h4 className="font-semibold text-gray-900 mb-4">Allocation Options</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Allocate to Product</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                    <option>IDF Loans</option>
                    <option>Business Advance</option>
                    <option>Revolving Fund</option>
                    <option>Logbook Loans</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Amount to Allocate</label>
                  <input
                    type="text"
                    placeholder="Enter amount"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>
              <button className="mt-4 px-4 py-2 gradient-bg text-white rounded-lg hover:opacity-90">
                Process Allocation
              </button>
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setSelectedCustomer(null)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Close
              </button>
              <button className="px-4 py-2 gradient-bg text-white rounded-lg hover:opacity-90">
                Process Remittance
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Remittance Processing Modal */}
      {showRemittanceModal && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Process New Remittance</h3>
              <button onClick={() => setShowRemittanceModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Customer</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                    <option>Select customer</option>
                    <option>ABC Company Ltd</option>
                    <option>XYZ Industries</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Remittance Amount</label>
                  <input
                    type="text"
                    placeholder="Enter amount"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Allocation Details</label>
                <textarea
                  rows={4}
                  placeholder="Enter allocation details and notes"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowRemittanceModal(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 gradient-bg text-white rounded-lg hover:opacity-90">
                  Submit for Approval
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
