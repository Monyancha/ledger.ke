"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import StatCard from "@/components/ui/stat-card"
import ChartWrapper from "@/components/charts/chart-wrapper"
import {
  formatNumber,
  getDateFilterFrom,
  getDateFilterTo,
} from "@/lib/shared/data-formatters";
import { useEffect, useMemo, useState } from "react"
import { useSelector } from "react-redux";
import { useSession } from "next-auth/react";
import { getDashboardCustomer } from "@/store/dashboard/dashboard-slice";
import store from "@/store/store";
import { TextInput } from "@mantine/core"

export default function CustomersPage() {
  const { data: session, status } = useSession();
    const [searchTerm, setSearchTerm] = useState("");
    const [startDate, setStartDate] = useState(getDateFilterFrom());
    const [endDate, setEndDate] = useState(getDateFilterTo());
    const [pdfLoading, setPdfLoading] = useState({});
    const [isLoadingPdf, setIsLoadingPdf] = useState(false);
  
  
    const itemStatus = useSelector((state) => state.dashboard.getDashboardCustomerStatus);
    const items = useSelector((state) => state.dashboard.getDashboardCustomer);
  
    useEffect(() => {
      if (!session || status !== "authenticated") {
        return;
      }
  
      const params = {};
  
      params["accessToken"] = session?.user?.session_id;
  
      // add date filters
      if (!startDate && !endDate) {
        store.dispatch(getDashboardCustomer(params));
        return;
      }
      if (!startDate || !endDate) {
        return;
      }
  
      if (startDate) {
        params["startDate"] = new Date(startDate)?.toISOString()?.split('T')[0];
      }
      
      if (endDate) {
        params["endDate"] = new Date(endDate)?.toISOString()?.split('T')[0];
      }
  
      store.dispatch(getDashboardCustomer(params));
    }, [session, status, searchTerm, startDate, endDate]);
  
  
    console.log("Dashboard items:", items);

  // Customer analytics data
  const customerGrowthData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "New Customers",
        data: [45, 52, 48, 61, 55, 67, 58, 64, 59, 72, 68, 75],
        borderColor: "#ff6900",
        backgroundColor: "rgba(255, 105, 0, 0.1)",
        tension: 0.4,
        fill: true,
      },
      {
        label: "Active Customers",
        data: [1200, 1252, 1300, 1361, 1416, 1483, 1541, 1605, 1664, 1736, 1804, 1879],
        borderColor: "#6b46c1",
        backgroundColor: "rgba(107, 70, 193, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const customerCategoryData = {
    labels: ["Partner Employees", "Partner Suppliers", "Partners", "Individual Clients"],
    datasets: [
      {
        data: [45, 30, 15, 10],
        backgroundColor: ["#ff6900", "#6b46c1", "#3b82f6", "#10b981"],
        borderWidth: 0,
      },
    ],
  }

  const customerAgeGroupData = {
    labels: ["Feb", "Mar", "36-45", "46-55", "55+"],
    datasets: [
      {
        label: "Customer Onboardings",
        data: [15, 35, 30, 15, 5],
        backgroundColor: ["#3b82f6", "#ff6900", "#6b46c1", "#10b981", "#f59e0b"],
        borderRadius: 8,
      },
    ],
  }

  const customerLoyaltyData = {
    labels: ["New (< 6 months)", "Regular (6-12 months)", "Loyal (1-2 years)", "VIP (2+ years)"],
    datasets: [
      {
        data: [25, 35, 25, 15],
        backgroundColor: ["#ef4444", "#f59e0b", "#10b981", "#ff6900"],
        borderWidth: 0,
      },
    ],
  }

  const customerEngagementData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "App Logins",
        data: [1250, 1380, 1420, 1650, 1580, 1720],
        borderColor: "#ff6900",
        backgroundColor: "rgba(255, 105, 0, 0.1)",
        tension: 0.4,
        fill: true,
      },
      {
        label: "Support Tickets",
        data: [45, 38, 52, 41, 48, 35],
        borderColor: "#ef4444",
        backgroundColor: "rgba(239, 68, 68, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const customerSatisfactionData = {
    labels: ["Very Satisfied", "Satisfied", "Neutral", "Dissatisfied", "Very Dissatisfied"],
    datasets: [
      {
        data: [40, 35, 15, 7, 3],
        backgroundColor: ["#10b981", "#3b82f6", "#f59e0b", "#ff6900", "#ef4444"],
        borderWidth: 0,
      },
    ],
  }

  const customerLocationData = {
    labels: ["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret", "Thika", "Machakos", "Others"],
    datasets: [
      {
        label: "Customer Distribution by Location",
        data: [850, 320, 180, 150, 120, 95, 85, 200],
        backgroundColor: "#6b46c1",
        borderRadius: 8,
      },
    ],
  }

  const customerLifetimeValueData = {
    labels: ["< 50K", "50K - 100K", "100K - 250K", "250K - 500K", "500K+"],
    datasets: [
      {
        data: [20, 30, 25, 15, 10],
        backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#ff6900", "#6b46c1"],
        borderWidth: 0,
      },
    ],
  }

  const customerRetentionData = {
    labels: ["Q1", "Q2", "Q3", "Q4"],
    datasets: [
      {
        label: "Retention Rate (%)",
        data: [85, 88, 82, 90],
        backgroundColor: "#10b981",
        borderRadius: 8,
      },
    ],
  }

  const customerAcquisitionData = {
    labels: ["Referrals", "Digital Marketing", "Partner Network", "Direct Sales", "Others"],
    datasets: [
      {
        data: [35, 25, 20, 15, 5],
        backgroundColor: ["#ff6900", "#6b46c1", "#3b82f6", "#10b981", "#f59e0b"],
        borderWidth: 0,
      },
    ],
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 bg-white rounded-xl p-4 shadow-sm">
                  <div>
                    <h1 className="text-xl font-bold text-gray-900">Loan Portfolio</h1>
                    <p className="text-gray-600 mt-2">Comprehensive overview of your LMS</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex flex-col w-full">
                      <label className="text-sm font-medium text-gray-700 mb-1">From:</label>
                      <TextInput type="date" radius="md" variant="filled" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                    </div>
                    <div className="flex flex-col w-full">
                      <label className="text-sm font-medium text-gray-700 mb-1">To:</label>
                      <TextInput type="date" radius="md" variant="filled" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                    </div>
                  </div>
                </div>


        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Customers"
            value="2,847"
            change="+12.5% from last month"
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
            title="Active This Month"
            value="1,923"
            change="+8.2% from last month"
            changeType="positive"
            color="purple"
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
            title="New This Month"
            value="156"
            change="+15.3% from last month"
            changeType="positive"
            color="green"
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
          <StatCard
            title="Avg. Lifetime Value"
            value="KES 185K"
            change="+7.1% from last month"
            changeType="positive"
            color="blue"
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
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper type="line" data={customerGrowthData} title="Customer Growth Trend" height={350} />
          <ChartWrapper type="doughnut" data={customerCategoryData} title="Customer Categories" height={350} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper type="bar" data={customerAgeGroupData} title="Customer Age Distribution" height={350} />
          <ChartWrapper type="pie" data={customerLoyaltyData} title="Customer Loyalty Segments" height={350} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper type="line" data={customerEngagementData} title="Customer Engagement Metrics" height={350} />
          <ChartWrapper
            type="polarArea"
            data={customerSatisfactionData}
            title="Customer Satisfaction Survey"
            height={350}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper type="bar" data={customerLocationData} title="Geographic Distribution" height={350} />
          <ChartWrapper type="doughnut" data={customerLifetimeValueData} title="Customer Lifetime Value" height={350} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper type="bar" data={customerRetentionData} title="Quarterly Retention Rate" height={350} />
          <ChartWrapper type="pie" data={customerAcquisitionData} title="Customer Acquisition Channels" height={350} />
        </div>
      </div>
    </DashboardLayout>
  )
}
