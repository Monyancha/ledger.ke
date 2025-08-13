"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import DateFilter from "@/components/ui/date-filter"
import ReportTable from "@/components/ui/report-table"
import { useState } from "react"

export default function EmailTemplatesPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)

  const emailTemplates = [
    {
      id: 1,
      name: "Loan Approval Notification",
      subject: "Your Loan Application Has Been Approved",
      category: "Disbursement",
      status: "Active",
      usage_count: 847,
      open_rate: "72.5%",
      click_rate: "18.3%",
      created_date: "2024-01-15",
    },
    {
      id: 2,
      name: "Payment Reminder",
      subject: "Payment Due Reminder - Loan #{loan_id}",
      category: "Collections",
      status: "Active",
      usage_count: 2156,
      open_rate: "68.2%",
      click_rate: "25.1%",
      created_date: "2024-01-10",
    },
    {
      id: 3,
      name: "Welcome Email",
      subject: "Welcome to Ledger.ke",
      category: "Onboarding",
      status: "Active",
      usage_count: 456,
      open_rate: "85.7%",
      click_rate: "42.3%",
      created_date: "2024-01-08",
    },
  ]

  const emailLogs = [
    {
      id: 1,
      customer_name: "John Doe",
      email: "john.doe@example.com",
      template: "Loan Approval Notification",
      subject: "Your Loan Application Has Been Approved",
      status: "Delivered",
      opened: "Yes",
      clicked: "Yes",
      sent_date: "2024-01-18 09:30:00",
    },
    {
      id: 2,
      customer_name: "Jane Smith",
      email: "jane.smith@example.com",
      template: "Payment Reminder",
      subject: "Payment Due Reminder - Loan #LN001234",
      status: "Delivered",
      opened: "Yes",
      clicked: "No",
      sent_date: "2024-01-18 14:15:00",
    },
  ]

  const templateColumns = [
    { key: "name", title: "Template Name", sortable: true },
    { key: "subject", title: "Subject", sortable: true },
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
    { key: "open_rate", title: "Open Rate", sortable: true },
    { key: "click_rate", title: "Click Rate", sortable: true },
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
          <button className="px-3 py-1 bg-green-600 text-white rounded-lg text-xs hover:bg-green-700">Preview</button>
        </div>
      ),
    },
  ]

  const logsColumns = [
    { key: "customer_name", title: "Customer", sortable: true },
    { key: "email", title: "Email", sortable: true },
    { key: "template", title: "Template", sortable: true },
    { key: "subject", title: "Subject", sortable: true },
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
    {
      key: "opened",
      title: "Opened",
      sortable: true,
      render: (value: string) => (
        <span className={`font-medium ${value === "Yes" ? "text-green-600" : "text-gray-400"}`}>{value}</span>
      ),
    },
    {
      key: "clicked",
      title: "Clicked",
      sortable: true,
      render: (value: string) => (
        <span className={`font-medium ${value === "Yes" ? "text-blue-600" : "text-gray-400"}`}>{value}</span>
      ),
    },
    { key: "sent_date", title: "Sent Date", sortable: true },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-8 fade-in">
        {/* Header */}
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Email Template Management</h1>
            <p className="text-gray-600 mt-2">Create and manage email templates with rich content</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Import Templates
            </button>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-6 py-3 gradient-bg text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
            >
              Create Template
            </button>
          </div>
        </div>

        {/* Date Filter */}
        <DateFilter className="w-full" />

        {/* Email Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Templates</p>
                <p className="text-2xl font-bold text-gray-900">18</p>
                <p className="text-sm text-green-600">+2 this month</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Emails Sent Today</p>
                <p className="text-2xl font-bold text-gray-900">456</p>
                <p className="text-sm text-green-600">+12% from yesterday</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Average Open Rate</p>
                <p className="text-2xl font-bold text-gray-900">68.5%</p>
                <p className="text-sm text-green-600">+3.2% improvement</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Click Through Rate</p>
                <p className="text-2xl font-bold text-gray-900">24.7%</p>
                <p className="text-sm text-green-600">+1.8% improvement</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Templates Table */}
        <ReportTable
          title="Email Templates"
          columns={templateColumns}
          data={emailTemplates}
          exportable={true}
          searchable={true}
        />

        {/* Email Logs Table */}
        <ReportTable
          title="Email Delivery Logs"
          columns={logsColumns}
          data={emailLogs}
          exportable={true}
          searchable={true}
        />

        {/* Available Parameters */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Available Email Parameters</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "{customer_name}",
              "{customer_email}",
              "{loan_id}",
              "{amount}",
              "{due_date}",
              "{balance}",
              "{interest_rate}",
              "{company_name}",
              "{support_email}",
              "{website_url}",
              "{payment_link}",
              "{unsubscribe_link}",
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
          <div className="bg-white rounded-2xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">
                {selectedTemplate ? "Edit Email Template" : "Create New Email Template"}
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

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    <option value="Onboarding">Onboarding</option>
                    <option value="Notifications">Notifications</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Subject</label>
                <input
                  type="text"
                  defaultValue={selectedTemplate?.subject || ""}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Enter email subject with parameters like {customer_name}"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Content</label>
                <div className="border border-gray-300 rounded-lg">
                  <div className="border-b border-gray-300 p-3 bg-gray-50">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-50"
                      >
                        Bold
                      </button>
                      <button
                        type="button"
                        className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-50"
                      >
                        Italic
                      </button>
                      <button
                        type="button"
                        className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-50"
                      >
                        Link
                      </button>
                      <button
                        type="button"
                        className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-50"
                      >
                        Image
                      </button>
                    </div>
                  </div>
                  <textarea
                    rows={12}
                    className="w-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                    placeholder="Enter your email content with HTML formatting and parameters..."
                    defaultValue={`Dear {customer_name},

We are pleased to inform you that your loan application has been approved.

Loan Details:
- Loan ID: {loan_id}
- Amount: {amount}
- Interest Rate: {interest_rate}

The funds will be disbursed to your account within 24 hours.

Best regards,
Ledger.ke Team

---
If you have any questions, please contact us at {support_email}
To unsubscribe, click here: {unsubscribe_link}`}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateModal(false)
                    setSelectedTemplate(null)
                  }}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button type="button" className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700">
                  Preview
                </button>
                <button type="submit" className="px-6 py-2 gradient-bg text-white rounded-lg hover:opacity-90">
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
