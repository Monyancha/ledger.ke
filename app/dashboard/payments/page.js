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
import { getDashboardPayments } from "@/store/dashboard/dashboard-slice";
import store from "@/store/store";
import {
  TextInput,
  Skeleton,
  Tooltip,
  ActionIcon,
  Button,
} from "@mantine/core";
import { IconMaximize, IconMinimize } from "@tabler/icons-react";

export default function PaymentsPage() {
  const { data: session, status } = useSession();
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState(getDateFilterFrom());
  const [endDate, setEndDate] = useState(getDateFilterTo());
  const [expandedChart, setExpandedChart] = useState(null);
  const [isApplyingFilters, setIsApplyingFilters] = useState(false);

  const paymentStatus = useSelector((s) => s.dashboard.getDashboardPaymentsStatus);
  const loading = paymentStatus === "loading";
  const items = useSelector((s) => s.dashboard.getDashboardPayments);

  // Apply filters function
  const applyFilters = async () => {
    setIsApplyingFilters(true);
    const params = { accessToken: session.user.session_id };
    if (startDate && endDate) {
      params.startDate = startDate;
      params.endDate = endDate;
    }
    await store.dispatch(getDashboardPayments(params));
    setIsApplyingFilters(false);
  };

  useEffect(() => {
    if (!session || status !== "authenticated") return;
    applyFilters();
  }, [session, status]);

  // Data extraction
  const graphData = items?.message?.daily_payments || { labels: [], collections: [], disbursements: [] };
  const disbMethods = items?.message?.disbursement_methods || { labels: [], data: [] };
  const collMethods = items?.message?.collection_methods || { labels: [], data: [] };
  const payStatus = items?.message?.payment_status || { labels: [], data: [] };

  // Chart data
  const paymentVolumeData = {
    labels: graphData.labels,
    datasets: [
      {
        label: "Collections (KES)",
        data: graphData.collections,
        borderColor: "#ff6900",
        backgroundColor: "rgba(255,105,0,0.1)",
        tension: 0.4,
        fill: true,
      },
      {
        label: "Disbursements (KES)",
        data: graphData.disbursements,
        borderColor: "#6b46c1",
        backgroundColor: "rgba(107,70,193,0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const paymentMethodData = {
    labels: disbMethods.labels,
    datasets: [
      {
        data: disbMethods.data,
        backgroundColor: ["#ff6900", "#6b46c1", "#3b82f6", "#10b981", "#f59e0b"],
        borderWidth: 0,
        borderRadius: 10,
      },
    ],
  };

  const collectionPaymentMethodData = {
    labels: collMethods.labels,
    datasets: [
      {
        data: collMethods.data,
        backgroundColor: ["#3b82f6", "#10b981", "#ff6900", "#6b46c1", "#f59e0b"],
        borderWidth: 0,
        borderRadius: 10,
      },
    ],
  };

  const paymentStatusData = {
    labels: payStatus.labels,
    datasets: [
      {
        data: payStatus.data,
        backgroundColor: ["#ef4444", "#f59e0b", "#6b46c1", "#10b981"],
        borderWidth: 0,
        borderRadius: 10,
      },
    ],
  };

  const toggleExpand = (key) => {
    setExpandedChart(expandedChart === key ? null : key);
  };

  const renderChart = (key, type, data, title) => (
    <div
      key={key}
      className={`relative bg-white p-4 shadow-sm ${
        expandedChart === key ? "col-span-full" : ""
      } rounded-xl`}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <Tooltip label={expandedChart === key ? "Collapse" : "Expand"} color="orange">
          <ActionIcon variant="subtle" color="purple" onClick={() => toggleExpand(key)}>
            {expandedChart === key ? (
              <IconMinimize size={18} />
            ) : (
              <IconMaximize size={18} />
            )}
          </ActionIcon>
        </Tooltip>
      </div>
      {loading ? (
        <Skeleton height={expandedChart === key ? 500 : 350} radius="md" />
      ) : (
        <div className="rounded-xl overflow-hidden">
          <ChartWrapper
            type={type}
            data={data}
            height={expandedChart === key ? 500 : 350}
          />
        </div>
      )}
    </div>
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 bg-white rounded-xl p-4 shadow-sm">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Payments Analysis</h1>
            <p className="text-gray-600 mt-2">
              Comprehensive overview of your Disbursements and Collections
            </p>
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
                title="Total Disbursements"
                value={`KES ${formatNumber(items?.message?.total_disbursements || 0)}`}
                change="for the specified period"
                changeType="positive"
                color="orange"
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                    />
                  </svg>
                }
              />
              <StatCard
                title="Total Collections"
                value={`KES ${formatNumber(items?.message?.total_collections || 0)}`}
                change="for the specified period"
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
                title="C2B Failed Payments"
                value={`KES ${formatNumber(items?.message?.c2b_failed_payments || 0)}`}
                change={`KES ${formatNumber(items?.message?.c2b_pending_payments || 0)} pending`}
                changeType="positive"
                color="purple"
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"
                    />
                  </svg>
                }
              />
              <StatCard
                title="B2C Failed Payments"
                value={`KES ${formatNumber(items?.message?.b2c_failed_payments || 0)}`}
                change={`KES ${formatNumber(items?.message?.b2c_reconciled_payments || 0)} reconciled`}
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
            </>
          )}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {renderChart("volume", "line", paymentVolumeData, "Disbursements vs Collections")}
          {renderChart("disbMethod", "doughnut", paymentMethodData, "Disbursements Method Distribution")}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {renderChart("collMethod", "doughnut", collectionPaymentMethodData, "Collection Method Distribution")}
          {renderChart("status", "pie", paymentStatusData, "Payment Status Overview")}
        </div>
      </div>
    </DashboardLayout>
  );
}
