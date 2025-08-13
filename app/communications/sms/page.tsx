"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import DateFilter from "@/components/ui/date-filter"
import ReportTable from "@/components/ui/report-table"
import { useState } from "react"

export default function SMSTemplatesPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)

  const smsTemplates = [
    {
      id: 1,
      name: "Loan Approval",
      content:
        "Dear {customer_name}, your loan of KES {amount} has been approved. Funds will be disbursed to {phone_number} within 24 hours. Thank you for choosing Ledger.ke.",
      category: "Disbursement",
      status: "Active",
      usage_count: 1247,
      created_date: "2024-01-15",
    },
    {
      id: 2,
      name: "Payment Reminder",
      content:
        "Hello {customer_name}, your loan payment of KES {amount} is due on {due_date}. Please pay via M-Pesa Paybill 123456, Account: {loan_id}. Thank you.",
      category: "Collections",
      status: "Active",
      usage_count: 3456,
      created_date: "2024-01-10",
    },
    {
      id: 3,
      name: "Overdue Notice",
      content:
        "Dear {customer_name}, your loan payment of KES {amount} is overdue by {days_overdue} days. Please settle immediately to avoid penalties. Contact us on 0700123456.",
      category: "Collections",
      status: "Active",
      usage_count: 892,
      created_date: "2024-01-08",
    },
  ]

  const smsLogs = [
    {
      id: 1,
      customer_name: "John Doe",
      phone_number: "254700123456",
      template: "Payment Reminder",
      message:
        "Hello John Doe, your loan payment of KES 15,000 is due on 2024-01-20. Please pay via M-Pesa Paybill 123456, Account: LN001234. Thank you.",
      status: "Delivered",
      sent_date: "2024-01-18 09:30:00",
      cost: "KES 2.50",
    },
    {
      id: 2,
      customer_name: "Jane Smith",
      phone_number: "254701234567",
      template: "Loan Approval",
      message:
        "Dear Jane Smith, your loan of KES 50,000 has been approved. Funds will be disbursed to 254701234567 within 24 hours. Thank you for choosing Ledger.ke.",
      status: "Delivered",
      sent_date: "2024-01-18 14:15:00",
      cost: "KES 3.00",
    },
    {
      id: 3,
      customer_name: "Peter Kamau",
      phone_number: "254702345678",
      template: "Overdue Notice",
      message:
        "Dear Peter Kamau, your loan payment of KES 25,000 is overdue by 5 days. Please settle immediately to avoid penalties. Contact us on 0700123456.",
      status: "Failed",
      sent_date: "2024-01-18 16:45:00",
      cost: "KES 0.00",
    },
  ]

  const templateColumns = [
    { key: "name", title: "Template Name", sortable: true },
    { key: "category", title: "Category", sortable: true },
    {
      key: "status",
      title: "Status",
      sortable: true,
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
    { key: "usage_count", title: "Usage Count", sortable: true },
    { key: "created_date", title: "Created Date", sortable: true },
    {
      key: "actions",
      title: "Actions",
      render: (value: any, row: any) => (
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedTemplate(row)}
            className="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs hover:bg-blue-700"
          >
            Edit
          </button>
          <button className="px-3 py-1 bg-green-600 text-white rounded-lg text-xs hover:bg-green-700">Test</button>
        </div>
      ),
    },
  ]

  const logsColumns = [
    { key: "customer_name", title: "Customer", sortable: true },
    { key: "phone_number", title: "Phone Number", sortable: true },
    { key: "template", title: "Template", sortable: true },
    {
      key: "status",
      title: "Status",
      sortable: true,
      render: (value: string) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            value === "Delivered"
              ? "bg-green-100 text-green-800"
              : value === "Failed"
                ? "bg-red-100 text-red-800"
                : "bg-yellow-100 text-yellow-800"
          }`}
        >
          {value}
        </span>
      ),
    },
    { key: "sent_date", title: "Sent Date", sortable: true },
    { key: "cost", title: "Cost", sortable: true },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6 fade-in">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">SMS Template Management</h1>
            <p className="text-gray-600 mt-1">Create and manage SMS templates with dynamic parameters</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button className="px-6 py-2 bg-white border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Import Templates
            </button>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-6 py-2 gradient-bg text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
            >
              Create Template
            </button>
          </div>
        </div>

        {/* Date Filter */}
        <DateFilter className="w-full" />

        {/* SMS Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Templates</p>
                <p className="text-2xl font-bold text-gray-900">24</p>
                <p className="text-sm text-green-600">+3 this month</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">SMS Sent Today</p>
                <p className="text-2xl font-bold text-gray-900">1,247</p>
                <p className="text-sm text-green-600">+18% from yesterday</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Delivery Rate</p>
                <p className="text-2xl font-bold text-gray-900">94.2%</p>
                <p className="text-sm text-green-600">+2.1% improvement</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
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
                <p className="text-sm font-medium text-gray-600">Total Cost</p>
                <p className="text-2xl font-bold text-gray-900">KES 3,124</p>
                <p className="text-sm text-red-600">+KES 245 today</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Templates Table */}
        <ReportTable
          title="SMS Templates"
          columns={templateColumns}
          data={smsTemplates}
          exportable={true}
          searchable={true}
        />

        {/* SMS Logs Table */}
        <ReportTable
          title="SMS Delivery Logs"
          columns={logsColumns}
          data={smsLogs}
          exportable={true}
          searchable={true}
        />

        {/* Available Parameters */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Parameters</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "{customer_name}",
              "{phone_number}",
              "{amount}",
              "{due_date}",
              "{loan_id}",
              "{days_overdue}",
              "{balance}",
              "{next_payment}",
              "{interest_rate}",
              "{company_name}",
              "{support_phone}",
              "{paybill_number}",
            ].map((param, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <code className="text-sm font-mono text-purple-600">{param}</code>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Create/Edit Template Modal */}
      {(showCreateModal || selectedTemplate) && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">
                {selectedTemplate ? "Edit Template" : "Create New Template"}
              </h3>
              <button
                onClick={() => {
                  setShowCreateModal(false)
                  setSelectedTemplate(null)
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Template Name</label>
                <input
                  type="text"
                  defaultValue={selectedTemplate?.name || ""}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Enter template name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  defaultValue={selectedTemplate?.category || ""}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="">Select category</option>
                  <option value="Disbursement">Disbursement</option>
                  <option value="Collections">Collections</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Notifications">Notifications</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message Content</label>
                <textarea
                  rows={6}
                  defaultValue={selectedTemplate?.content || ""}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Enter your SMS message with parameters like {customer_name}, {amount}, etc."
                />
                <p className="text-xs text-gray-500 mt-1">Character count: 0/160</p>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateModal(false)
                    setSelectedTemplate(null)
                  }}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 gradient-bg text-white rounded-lg hover:opacity-90">
                  {selectedTemplate ? "Update Template" : "Create Template"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
