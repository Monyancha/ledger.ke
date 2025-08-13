"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import StatCard from "@/components/ui/stat-card"
import ChartWrapper from "@/components/charts/chart-wrapper"

export default function OverduePage() {
  // Overdue loan analytics data
  const overdueVolumeData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "Overdue Amount (KES)",
        data: [
          1800000, 1650000, 1900000, 1750000, 1600000, 1450000, 1550000, 1400000, 1300000, 1200000, 1100000, 1050000,
        ],
        borderColor: "#ef4444",
        backgroundColor: "rgba(239, 68, 68, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const overdueAgingData = {
    labels: ["1-30 Days", "31-60 Days", "61-90 Days", "91-180 Days", "180+ Days"],
    datasets: [
      {
        data: [45, 25, 15, 10, 5],
        backgroundColor: ["#f59e0b", "#ff6900", "#ef4444", "#dc2626", "#7f1d1d"],
        borderWidth: 0,
      },
    ],
  }

  const overdueByProductData = {
    labels: ["Salary Advance", "Invoice Discounting", "Business Advance", "Logbook Loans", "Revolving Fund"],
    datasets: [
      {
        label: "Overdue Amount (KES)",
        data: [280000, 420000, 350000, 180000, 120000],
        backgroundColor: ["#ef4444", "#dc2626", "#b91c1c", "#991b1b", "#7f1d1d"],
        borderRadius: 8,
      },
    ],
  }

  const recoveryRateData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Recovery Rate (%)",
        data: [65, 72, 68, 78, 75, 82],
        borderColor: "#10b981",
        backgroundColor: "rgba(16, 185, 129, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const overdueCustomerSegmentData = {
    labels: ["Partner Employees", "Partner Suppliers", "Partners", "Individual Clients"],
    datasets: [
      {
        data: [35, 30, 20, 15],
        backgroundColor: ["#ef4444", "#dc2626", "#b91c1c", "#991b1b"],
        borderWidth: 0,
      },
    ],
  }

  const collectionActionData = {
    labels: ["SMS Reminder", "Phone Call", "Email Notice", "Field Visit", "Legal Action"],
    datasets: [
      {
        label: "Success Rate (%)",
        data: [25, 45, 35, 65, 85],
        backgroundColor: "#ff6900",
        borderRadius: 8,
      },
    ],
  }

  const overdueReasonData = {
    labels: ["Cash Flow Issues", "Business Challenges", "Personal Issues", "Dispute", "Others"],
    datasets: [
      {
        data: [40, 25, 20, 10, 5],
        backgroundColor: ["#ef4444", "#f59e0b", "#ff6900", "#dc2626", "#b91c1c"],
        borderWidth: 0,
      },
    ],
  }

  const weeklyOverdueData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [
      {
        label: "New Overdue (KES)",
        data: [180000, 220000, 195000, 165000],
        backgroundColor: "#ef4444",
        borderRadius: 8,
      },
      {
        label: "Recovered (KES)",
        data: [145000, 185000, 160000, 195000],
        backgroundColor: "#10b981",
        borderRadius: 8,
      },
    ],
  }

  const riskScoreDistributionData = {
    labels: ["Low Risk (1-3)", "Medium Risk (4-6)", "High Risk (7-8)", "Very High Risk (9-10)"],
    datasets: [
      {
        data: [15, 35, 35, 15],
        backgroundColor: ["#10b981", "#f59e0b", "#ff6900", "#ef4444"],
        borderWidth: 0,
      },
    ],
  }

  const collectionCostData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Collection Cost (KES)",
        data: [85000, 92000, 78000, 105000, 88000, 95000],
        borderColor: "#ff6900",
        backgroundColor: "rgba(255, 105, 0, 0.1)",
        tension: 0.4,
        fill: true,
      },
      {
        label: "Amount Recovered (KES)",
        data: [450000, 520000, 380000, 680000, 520000, 620000],
        borderColor: "#10b981",
        backgroundColor: "rgba(16, 185, 129, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Overdue Loan Management</h1>
            <p className="text-gray-600 mt-1">Monitor and manage overdue loans and recovery efforts</p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-3">
            <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Export Report
            </button>
            <button className="gradient-bg text-white px-6 py-2 rounded-xl font-medium hover:opacity-90 transition-opacity">
              Collection Action
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Overdue"
            value="KES 8.2M"
            change="-12.5% from last month"
            changeType="positive"
            color="red"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z"
                />
              </svg>
            }
          />
          <StatCard
            title="Overdue Accounts"
            value="347"
            change="-8.2% from last month"
            changeType="positive"
            color="orange"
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
          <StatCard
            title="Recovery Rate"
            value="78.5%"
            change="+5.3% from last month"
            changeType="positive"
            color="green"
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
          <StatCard
            title="Avg Days Overdue"
            value="45 Days"
            change="-3 days from last month"
            changeType="positive"
            color="purple"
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
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper type="line" data={overdueVolumeData} title="Monthly Overdue Volume Trend" height={350} />
          <ChartWrapper type="doughnut" data={overdueAgingData} title="Overdue Aging Analysis" height={350} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper type="bar" data={overdueByProductData} title="Overdue Amount by Product" height={350} />
          <ChartWrapper type="line" data={recoveryRateData} title="Monthly Recovery Rate" height={350} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper type="pie" data={overdueCustomerSegmentData} title="Overdue by Customer Segment" height={350} />
          <ChartWrapper type="bar" data={collectionActionData} title="Collection Action Effectiveness" height={350} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper type="doughnut" data={overdueReasonData} title="Primary Overdue Reasons" height={350} />
          <ChartWrapper type="bar" data={weeklyOverdueData} title="Weekly Overdue vs Recovery" height={350} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper
            type="polarArea"
            data={riskScoreDistributionData}
            title="Risk Score Distribution"
            height={350}
          />
          <ChartWrapper type="line" data={collectionCostData} title="Collection Cost vs Recovery" height={350} />
        </div>
      </div>
    </DashboardLayout>
  )
}
