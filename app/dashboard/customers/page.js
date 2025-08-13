"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import StatCard from "@/components/ui/stat-card";
import ChartWrapper from "@/components/charts/chart-wrapper";
import {
  formatNumber,
  getDateFilterFrom,
  getDateFilterTo,
} from "@/lib/shared/data-formatters";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useSession } from "next-auth/react";
import { getDashboardCustomer } from "@/store/dashboard/dashboard-slice";
import store from "@/store/store";
import {
  TextInput,
  Skeleton,
  Tooltip,
  ActionIcon,
  Button,
} from "@mantine/core";
import { IconMaximize, IconMinimize } from "@tabler/icons-react";

export default function CustomersPage() {
  const { data: session, status } = useSession();
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState(getDateFilterFrom());
  const [endDate, setEndDate] = useState(getDateFilterTo());
  const [expandedChart, setExpandedChart] = useState(null);
  const [isApplyingFilters, setIsApplyingFilters] = useState(false);

  const itemStatus = useSelector((s) => s.dashboard.getDashboardCustomerStatus);
  const loading = itemStatus === "loading";
  const items = useSelector((s) => s.dashboard.getDashboardCustomer);

  // Apply filters function
  const applyFilters = async () => {
    setIsApplyingFilters(true);
    const params = { accessToken: session.user.session_id };
    if (startDate && endDate) {
      params.startDate = startDate;
      params.endDate = endDate;
    }
    await store.dispatch(getDashboardCustomer(params));
    setIsApplyingFilters(false);
  };

  useEffect(() => {
    if (!session || status !== "authenticated") return;
    applyFilters();
  }, [session, status]);

  const segments = items?.message?.customer_segment_data || { labels: [], data: [] };
  const categories = items?.message?.customer_category_data || { labels: [], data: [] };
  const loyalty = items?.message?.loyalty_segment || { labels: [], data: [] };
  const growth = items?.message?.growth_trends || { labels: [], datasets: { all: { data: [] }, active: { data: [] } } };

  const customerGrowthData = {
    labels: growth.labels,
    datasets: [
      {
        label: "New Customers",
        data: growth.datasets.all.data,
        borderColor: "#ff6900",
        backgroundColor: "rgba(255,105,0,0.1)",
        fill: true,
        tension: 0.4,
        borderRadius: 10,
      },
      {
        label: "Active Customers",
        data: growth.datasets.active.data,
        borderColor: "#6b46c1",
        backgroundColor: "rgba(107,70,193,0.1)",
        fill: true,
        tension: 0.4,
        borderRadius: 10,
      },
    ],
  };

  const customerCategoryData = {
    labels: categories.labels,
    datasets: [
      {
        data: categories.data,
        backgroundColor: ["#6b46c1", "#ff6900", "#3b82f6", "#10b981"],
        borderRadius: 10,
        borderWidth: 0,
      },
    ],
  };

  const customerPartners = {
    labels: segments.labels,
    datasets: [
      {
        label: "Customer by Partner",
        data: segments.data,
        backgroundColor: ["#6b46c1", "#ff6900", "#3b82f6", "#10b981", "#f59e0b"],
        borderRadius: 10,
      },
    ],
  };

  const customerLoyaltyData = {
    labels: loyalty.labels,
    datasets: [
      {
        data: loyalty.data,
        backgroundColor: ["#ff6900", "#6b46c1", "#10b981", "#ff6900"],
        borderRadius: 10,
        borderWidth: 0,
      },
    ],
  };

  const toggleExpand = (key) => {
    setExpandedChart(expandedChart === key ? null : key);
  };

  const renderChart = (key, type, data, title, src="amount") => (
    <div
      key={key}
      className={`relative bg-white rounded-xl p-4 shadow-sm ${
        expandedChart === key ? "col-span-full" : ""
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <Tooltip label={expandedChart === key ? "Collapse" : "Expand"} color="orange">
          <ActionIcon variant="subtle" color="purple" onClick={() => toggleExpand(key)}>
            {expandedChart === key ? <IconMinimize size={18} /> : <IconMaximize size={18} />}
          </ActionIcon>
        </Tooltip>
      </div>
      {loading ? (
        <Skeleton height={expandedChart === key ? 500 : 350} radius="md" />
      ) : (
        <ChartWrapper type={type} data={data} height={expandedChart === key ? 500 : 350} src={src} />
      )}
    </div>
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 bg-white rounded-xl p-4 shadow-sm">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Customer Insights</h1>
            <p className="text-gray-600 mt-2">Comprehensive overview of your LMS</p>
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

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading ? (
            Array(4)
              .fill(0)
              .map((_, i) => (
                <div key={i} className="bg-white rounded-xl p-4 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <Skeleton height={14} width="60%" radius="xl" />
                    <div className="bg-gray-100 p-2 rounded-full">
                      <Skeleton width={32} height={32} radius="xl" />
                    </div>
                  </div>
                  <Skeleton height={24} width="80%" radius="xl" />
                  <Skeleton height={14} width="50%" radius="xl" />
                </div>
              ))
          ) : (
            <>
              <StatCard
                title="Total Customers"
                value={formatNumber(items?.message?.total_customers || 0)}
                change="Overall customer base"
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
                title="Active Customers"
                value={formatNumber(items?.message?.active_loan_customers || 0)}
                change="Customers with loans"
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
                title="New Customers"
                value={formatNumber(items?.message?.new_customers || 0)}
                change="New registrations"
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
                title="Churning Customers"
                value={formatNumber(items?.message?.churning_customers || 0)}
                change="Dormant customers"
                changeType="positive"
                color="red"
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
            </>
          )}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {renderChart("growth", "line", customerGrowthData, "New vs Active Customers", "number")}
          {renderChart("categories", "doughnut", customerCategoryData, "Customer Categories")}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {renderChart("partners", "bar", customerPartners, "Customer by Partner")}
          {renderChart("loyalty", "pie", customerLoyaltyData, "Customer Age Analysis")}
        </div>
      </div>
    </DashboardLayout>
  );
}
