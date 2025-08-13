"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import DateFilter from "@/components/ui/date-filter"
import ChartWrapper from "@/components/charts/chart-wrapper"
import EnhancedStatCard from "@/components/ui/enhanced-stat-card"
import { useState } from "react"
import { TextInput, Button } from "@mantine/core"
import { getDateFilterFrom, getDateFilterTo } from "@/lib/shared/data-formatters"

export default function RevenuePage() {
  const [startDate, setStartDate] = useState(getDateFilterFrom());
  const [endDate, setEndDate] = useState(getDateFilterTo());
  const [isApplyingFilters, setIsApplyingFilters] = useState(false);

  // Apply filters function
  const applyFilters = async () => {
    setIsApplyingFilters(true);
    // Add your revenue data fetching logic here with startDate and endDate
    console.log("Applying filters with dates:", startDate, endDate);
    // Simulate API call
    setTimeout(() => {
      setIsApplyingFilters(false);
    }, 1000);
  };
  // Advanced analytics data
  const profitabilityData = {
    labels: ["Salary Advance", "Invoice Discounting", "Business Advance", "Logbook Loans", "Revolving Fund"],
    datasets: [
      {
        label: "Revenue (KES)",
        data: [2800000, 4200000, 3500000, 2100000, 1400000],
        backgroundColor: "#10b981",
        borderRadius: 8,
      },
      {
        label: "Costs (KES)",
        data: [1200000, 1800000, 1500000, 900000, 600000],
        backgroundColor: "#ef4444",
        borderRadius: 8,
      },
    ],
  }

  const customerLifetimeValueData = {
    labels: ["Partner Employees", "Partner Suppliers", "Partners", "Individual Clients"],
    datasets: [
      {
        label: "Average CLV (KES)",
        data: [185000, 320000, 580000, 125000],
        backgroundColor: ["#ff6900", "#6b46c1", "#3b82f6", "#10b981"],
        borderRadius: 8,
      },
    ],
  }

  const riskAnalysisData = {
    labels: ["Low Risk", "Medium Risk", "High Risk", "Very High Risk"],
    datasets: [
      {
        data: [45, 35, 15, 5],
        backgroundColor: ["#10b981", "#f59e0b", "#ff6900", "#ef4444"],
        borderWidth: 0,
      },
    ],
  }

  const trendsData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Growth Rate (%)",
        data: [12, 15, 18, 22, 19, 25],
        borderColor: "#ff6900",
        backgroundColor: "rgba(255, 105, 0, 0.1)",
        tension: 0.4,
        fill: true,
      },
      {
        label: "Market Share (%)",
        data: [8, 9, 11, 13, 14, 16],
        borderColor: "#6b46c1",
        backgroundColor: "rgba(107, 70, 193, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  return (
    <DashboardLayout>
      <div className="space-y-8 fade-in">
        {/* Header */}
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 bg-white rounded-xl p-4 shadow-sm">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Revenue Analytics</h1>
            <p className="text-gray-600 mt-2">Deep insights and predictive analytics</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex flex-col w-full">
              <label className="text-sm font-medium text-gray-700 mb-1">From:</label>
              <TextInput
                type="date"
                radius="md"
                variant="filled"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="flex flex-col w-full">
              <label className="text-sm font-medium text-gray-700 mb-1">To:</label>
              <TextInput
                type="date"
                radius="md"
                variant="filled"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
            <div className="flex flex-col justify-end">
              <Button 
                color="#a33da1" 
                onClick={applyFilters} 
                loading={isApplyingFilters} 
                radius="md" 
                variant="filled" 
                className="w-full"
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Date Filter - Remove this since we have date filters in header */}
        {/* <DateFilter className="w-full" /> */}

        {/* Analytics KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <EnhancedStatCard
            title="ROI"
            value="24.5%"
            change="+3.2% from last quarter"
            changeType="positive"
            color="green"
            subtitle="Return on Investment"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            }
          />
          <EnhancedStatCard
            title="Customer Acquisition Cost"
            value="KES 2,450"
            change="-8.5% from last month"
            changeType="positive"
            color="blue"
            subtitle="Cost per new customer"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                />
              </svg>
            }
          />
          <EnhancedStatCard
            title="Churn Rate"
            value="3.2%"
            change="-1.1% from last month"
            changeType="positive"
            color="orange"
            subtitle="Customer churn rate"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
            }
          />
          <EnhancedStatCard
            title="Predictive Score"
            value="87.3"
            change="+2.1 points this week"
            changeType="positive"
            color="purple"
            subtitle="AI risk prediction"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            }
          />
        </div>

        {/* Analytics Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <ChartWrapper type="bar" data={profitabilityData} title="Product Profitability Analysis" height={400} />
          <ChartWrapper
            type="bar"
            data={customerLifetimeValueData}
            title="Customer Lifetime Value by Segment"
            height={400}
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <ChartWrapper type="doughnut" data={riskAnalysisData} title="Portfolio Risk Distribution" height={400} />
          <ChartWrapper type="line" data={trendsData} title="Growth & Market Share Trends" height={400} />
        </div>

        {/* Insights Section */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">AI-Powered Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-blue-50 rounded-xl">
              <h4 className="font-semibold text-blue-900 mb-2">Revenue Optimization</h4>
              <p className="text-blue-800 text-sm">
                Invoice Discounting shows 23% higher profitability. Consider increasing allocation by 15% next quarter.
              </p>
            </div>
            <div className="p-6 bg-green-50 rounded-xl">
              <h4 className="font-semibold text-green-900 mb-2">Risk Mitigation</h4>
              <p className="text-green-800 text-sm">
                Partner Suppliers segment shows lowest default rate (1.2%). Expand marketing efforts in this segment.
              </p>
            </div>
            <div className="p-6 bg-orange-50 rounded-xl">
              <h4 className="font-semibold text-orange-900 mb-2">Customer Retention</h4>
              <p className="text-orange-800 text-sm">
                Customers with 3+ products have 45% lower churn. Implement cross-selling campaigns.
              </p>
            </div>
            <div className="p-6 bg-purple-50 rounded-xl">
              <h4 className="font-semibold text-purple-900 mb-2">Market Expansion</h4>
              <p className="text-purple-800 text-sm">
                Logbook loans show untapped potential in Mombasa region. Consider regional expansion strategy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
