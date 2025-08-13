"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import StatCard from "@/components/ui/stat-card"
import ChartWrapper from "@/components/charts/chart-wrapper"

export default function DisbursementsPage() {
  // Disbursement analytics data
  const disbursementVolumeData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "Disbursement Volume (KES)",
        data: [
          3200000, 3800000, 3500000, 4200000, 3900000, 4800000, 4300000, 4600000, 4100000, 4900000, 4500000, 5200000,
        ],
        borderColor: "#ff6900",
        backgroundColor: "rgba(255, 105, 0, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const disbursementByProductData = {
    labels: ["Salary Advance", "Invoice Discounting", "Business Advance", "Logbook Loans", "Revolving Fund"],
    datasets: [
      {
        label: "Amount Disbursed (Millions)",
        data: [15.2, 22.8, 18.5, 28.3, 12.1],
        backgroundColor: ["#ff6900", "#6b46c1", "#3b82f6", "#10b981", "#f59e0b"],
        borderRadius: 8,
      },
    ],
  }

  const disbursementStatusData = {
    labels: ["Completed", "Pending", "In Progress", "Failed"],
    datasets: [
      {
        data: [78, 12, 8, 2],
        backgroundColor: ["#10b981", "#f59e0b", "#3b82f6", "#ef4444"],
        borderWidth: 0,
      },
    ],
  }

  const weeklyDisbursementData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [
      {
        label: "This Month (KES)",
        data: [1200000, 1450000, 1320000, 1680000],
        backgroundColor: "#ff6900",
        borderRadius: 8,
      },
      {
        label: "Last Month (KES)",
        data: [1100000, 1350000, 1250000, 1580000],
        backgroundColor: "#6b46c1",
        borderRadius: 8,
      },
    ],
  }

  const disbursementChannelData = {
    labels: ["M-Pesa", "Bank Transfer", "Cash Pickup", "Airtel Money"],
    datasets: [
      {
        data: [55, 30, 10, 5],
        backgroundColor: ["#ff6900", "#6b46c1", "#3b82f6", "#10b981"],
        borderWidth: 0,
      },
    ],
  }

  const processingTimeData = {
    labels: ["< 1 Hour", "1-4 Hours", "4-24 Hours", "1-3 Days", "3+ Days"],
    datasets: [
      {
        label: "Processing Time Distribution (%)",
        data: [45, 30, 15, 8, 2],
        backgroundColor: ["#10b981", "#3b82f6", "#f59e0b", "#ff6900", "#ef4444"],
        borderRadius: 8,
      },
    ],
  }

  const disbursementSizeData = {
    labels: ["< 25K", "25K - 50K", "50K - 100K", "100K - 250K", "250K+"],
    datasets: [
      {
        data: [25, 30, 25, 15, 5],
        backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#ff6900", "#6b46c1"],
        borderWidth: 0,
      },
    ],
  }

  const hourlyDisbursementData = {
    labels: ["8AM", "10AM", "12PM", "2PM", "4PM", "6PM"],
    datasets: [
      {
        label: "Disbursements Count",
        data: [45, 78, 92, 85, 67, 23],
        borderColor: "#ff6900",
        backgroundColor: "rgba(255, 105, 0, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const disbursementAccuracyData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Accuracy Rate (%)",
        data: [96, 97, 95, 98, 97, 99],
        backgroundColor: "#10b981",
        borderRadius: 8,
      },
    ],
  }

  const customerSegmentDisbursementData = {
    labels: ["Partner Employees", "Partner Suppliers", "Partners", "Individual Clients"],
    datasets: [
      {
        label: "Average Disbursement (KES)",
        data: [45000, 125000, 280000, 35000],
        backgroundColor: ["#ff6900", "#6b46c1", "#3b82f6", "#10b981"],
        borderRadius: 8,
      },
    ],
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Disbursement Analytics</h1>
            <p className="text-gray-600 mt-1">Comprehensive loan disbursement tracking and analysis</p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-3">
            <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Export Report
            </button>
            <button className="gradient-bg text-white px-6 py-2 rounded-xl font-medium hover:opacity-90 transition-opacity">
              New Disbursement
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Disbursed"
            value="KES 52.3M"
            change="+16.8% from last month"
            changeType="positive"
            color="orange"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            }
          />
          <StatCard
            title="Success Rate"
            value="97.8%"
            change="+1.2% from last month"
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
            title="Avg Processing Time"
            value="2.3 Hours"
            change="-15% from last month"
            changeType="positive"
            color="blue"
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
          <StatCard
            title="Pending Amount"
            value="KES 3.2M"
            change="-8.5% from last month"
            changeType="positive"
            color="purple"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper type="line" data={disbursementVolumeData} title="Monthly Disbursement Volume" height={350} />
          <ChartWrapper type="bar" data={disbursementByProductData} title="Disbursement by Product Type" height={350} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper type="pie" data={disbursementStatusData} title="Disbursement Status Overview" height={350} />
          <ChartWrapper type="bar" data={weeklyDisbursementData} title="Weekly Disbursement Comparison" height={350} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper
            type="doughnut"
            data={disbursementChannelData}
            title="Disbursement Channel Distribution"
            height={350}
          />
          <ChartWrapper type="bar" data={processingTimeData} title="Processing Time Analysis" height={350} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper
            type="polarArea"
            data={disbursementSizeData}
            title="Disbursement Size Distribution"
            height={350}
          />
          <ChartWrapper type="line" data={hourlyDisbursementData} title="Hourly Disbursement Pattern" height={350} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper type="bar" data={disbursementAccuracyData} title="Monthly Accuracy Rate" height={350} />
          <ChartWrapper
            type="bar"
            data={customerSegmentDisbursementData}
            title="Disbursement by Customer Segment"
            height={350}
          />
        </div>
      </div>
    </DashboardLayout>
  )
}
