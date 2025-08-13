"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import StatCard from "@/components/ui/stat-card";
import ChartWrapper from "@/components/charts/chart-wrapper";
import {
  formatNumber,
  getDateFilterFrom,
  getDateFilterTo,
} from "@/lib/shared/data-formatters";
import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useSession } from "next-auth/react";
import { getDashboardLoans } from "@/store/dashboard/dashboard-slice";
import store from "@/store/store";
import { TextInput, Skeleton, Tooltip, ActionIcon, Button } from "@mantine/core";
import { IconMaximize, IconMinimize, IconMoneybag } from "@tabler/icons-react";

export default function LoansPage() {
  const { data: session, status } = useSession();
  const [startDate, setStartDate] = useState(getDateFilterFrom());
  const [endDate, setEndDate] = useState(getDateFilterTo());
  const [expandedChart, setExpandedChart] = useState(null);
  const [isApplyingFilters, setIsApplyingFilters] = useState(false);

  const items = useSelector((s) => s.dashboard.getDashboardLoans);
  const loading =
    useSelector((s) => s.dashboard.getDashboardLoansStatus) === "loading" ||
    !items?.message;

  const summary = items?.message?.summary || {};
  const partnerSummary = items?.message?.partner_summary || {};
  const loanTypeSummary = items?.message?.loan_type_summary || {};
  const breakdown = items?.message?.breakdown || {};

  // Apply filters function
  const applyFilters = async () => {
    setIsApplyingFilters(true);
    const params = {
      accessToken: session.user.session_id,
      startDate: startDate,
      endDate: endDate
    };
    await store.dispatch(getDashboardLoans(params));
    setIsApplyingFilters(false);
  };

  useEffect(() => {
    if (!session || status !== "authenticated") return;
    applyFilters();
  }, [session, status]);

  // summary metrics
  const activeTotal = summary.Active?.total || 0;
  const activeCount = summary.Active?.count || 0;
  const settledTotal = summary.Settled?.total || 0;
  const settledCount = summary.Settled?.count || 0;
  const defaultedTotal = summary.Defaulted?.total || 0;
  const defaultedCount = summary.Defaulted?.count || 0;
  const unknownTotal = summary.Unknown?.total || 0;

  const totalCount = activeCount + settledCount + defaultedCount;
  const defaultRate =
    totalCount > 0 ? ((defaultedCount / totalCount) * 100).toFixed(2) : "0.00";

  // colors
  const palette = [
    "#10b981", "#f472b6", "#3b82f6", "#6b46c1",
    "#ff6900", "#ef4444", "#df8180", "#a78bfa",
    "#f59e0b", "#34d399",
  ];
  const getColors = (n) => palette.slice(0, n);
  const statusColor = { Active: "#6b46c1", Settled: "#10b981", Defaulted: "#ef4444" };

  // partners
  const partners = useMemo(() => Object.keys(partnerSummary), [partnerSummary]);
  const partnerAmounts = partners.map((p) => partnerSummary[p]?.Active?.total || 0);
  const partnerStatuses = {
    Active: partners.map((p) => partnerSummary[p]?.Active?.total || 0),
    Settled: partners.map((p) => partnerSummary[p]?.Settled?.total || 0),
    Defaulted: partners.map((p) => partnerSummary[p]?.Defaulted?.total || 0),
  };

  // loan types
  const types = useMemo(() => Object.keys(loanTypeSummary), [loanTypeSummary]);
  const typeAmounts = types.map((t) => loanTypeSummary[t]?.Active?.total || 0);
  const typeStatuses = {
    Active: types.map((t) => loanTypeSummary[t]?.Active?.total || 0),
    Settled: types.map((t) => loanTypeSummary[t]?.Settled?.total || 0),
    Defaulted: types.map((t) => loanTypeSummary[t]?.Defaulted?.total || 0),
  };

  // breakdown grouped
  const breakdownTypes = useMemo(
    () =>
      [
        ...new Set(
          partners.flatMap((p) => Object.keys(breakdown[p] || {}))
        ),
      ],
    [breakdown, partners]
  );
  const breakdownData = useMemo(
    () =>
      breakdownTypes.map((bt) => ({
        label: bt,
        data: partners.map((p) => breakdown[p]?.[bt]?.Active?.total || 0),
      })),
    [breakdownTypes, breakdown, partners]
  );

  // chart configs
  const charts = {
    // Bar chart per partner: one dataset per partner so legend matches bar color
    partnerBar: {
      labels: partners,
      datasets: partners.map((p, i) => ({
        label: p,
        data: partners.map((_, j) => (i === j ? partnerAmounts[i] : 0)),
        backgroundColor: palette[i % palette.length],
        borderRadius: 10,
      })),
    },
    partnerStacked: {
      labels: partners,
      datasets: ["Active", "Settled", "Due"].map((status) => ({
        label: status,
        data: partnerStatuses[status],
        backgroundColor: statusColor[status],
        borderRadius: 10,
      })),
      options: {
        plugins: {
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const status = ctx.dataset.label;
                const idx = ctx.dataIndex;
                const amount = ctx.dataset.data[idx];
                const count = partnerSummary[partners[idx]]?.[status]?.count || 0;
                return `${status}: KES ${formatNumber(amount)} (${count} loans)`;
              },
            },
          },
        },
      },
    },
    partnerDoughnut: {
      labels: partners,
      datasets: [
        {
          data: partnerAmounts,
          backgroundColor: getColors(partners.length),
          borderRadius: 10,
        },
      ],
      options: {
        plugins: {
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const total = partnerAmounts.reduce((a, b) => a + b, 0);
                const val = ctx.raw;
                const pct = ((val / total) * 100).toFixed(2);
                return `${ctx.label}: KES ${formatNumber(val)} (${pct}%)`;
              },
            },
          },
        },
      },
    },
    // Bar chart per loan type
    typeBar: {
      labels: types,
      datasets: types.map((t, i) => ({
        label: t,
        data: types.map((_, j) => (i === j ? typeAmounts[i] : 0)),
        backgroundColor: palette[i % palette.length],
        borderRadius: 10,
      })),
    },
    typeStacked: {
      labels: types,
      datasets: ["Active", "Settled", "Due"].map((status) => ({
        label: status,
        data: typeStatuses[status],
        backgroundColor: statusColor[status],
        borderRadius: 10,
      })),
      options: {
        plugins: {
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const status = ctx.dataset.label;
                const idx = ctx.dataIndex;
                const amount = ctx.dataset.data[idx];
                const count = loanTypeSummary[types[idx]]?.[status]?.count || 0;
                return `${status}: KES ${formatNumber(amount)} (${count} loans)`;
              },
            },
          },
        },
      },
    },
    typeDoughnut: {
      labels: types,
      datasets: [
        {
          data: typeAmounts,
          backgroundColor: getColors(types.length),
          borderRadius: 10,
        },
      ],
      options: {
        plugins: {
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const total = typeAmounts.reduce((a, b) => a + b, 0);
                const val = ctx.raw;
                const pct = ((val / total) * 100).toFixed(2);
                return `${ctx.label}: KES ${formatNumber(val)} (${pct}%)`;
              },
            },
          },
        },
      },
    },
    breakdownGrouped: {
      labels: partners,
      datasets: breakdownData.map((d, i) => ({
        label: d.label,
        data: d.data,
        backgroundColor: palette[i % palette.length],
        borderRadius: 10,
      })),
    },
    statusDoughnut: {
      labels: ["Active", "Settled", "Due", "Unknown"],
      datasets: [
        {
          data: [activeTotal, settledTotal, defaultedTotal, unknownTotal],
          backgroundColor: ["#3b82f6", "#10b981", "#ef4444", "#a8a8a8"],
          borderRadius: 10,
        },
      ],
      options: {
        plugins: {
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const vals = [activeTotal, settledTotal, defaultedTotal, unknownTotal];
                const total = vals.reduce((a, b) => a + b, 0);
                const val = vals[ctx.dataIndex];
                const pct = ((val / total) * 100).toFixed(2);
                return `${ctx.label}: KES ${formatNumber(val)} (${pct}%)`;
              },
            },
          },
        },
      },
    },
    statusBar: {
      labels: ["Active", "Settled", "Due", "Unknown"],
      datasets: [
        {
          label: "Total (KES)",
          data: [activeTotal, settledTotal, defaultedTotal, unknownTotal],
          backgroundColor: ["#3b82f6", "#10b981", "#ef4444", "#a8a8a8"],
          borderRadius: 10,
        },
      ],
    },
  };

  const toggleExpand = (key) => {
    setExpandedChart(expandedChart === key ? null : key);
  };

  const renderChart = (key, type, data, title, opts = {}) => (
    <div
      key={key}
      className={`relative bg-white rounded-xl p-4 shadow-sm ${
        expandedChart === key ? "col-span-full" : ""
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        <Tooltip color="orange" label={expandedChart === key ? "Collapse" : "Expand"}>
          <ActionIcon color="purple" variant="subtle" onClick={() => toggleExpand(key)}>
            {expandedChart === key ? <IconMinimize size={18} /> : <IconMaximize size={18} />}
          </ActionIcon>
        </Tooltip>
      </div>
      {loading ? (
        <Skeleton height={expandedChart === key ? 500 : 350} radius="md" />
      ) : (
        <ChartWrapper type={type} data={data} height={expandedChart === key ? 500 : 350} options={opts} />
      )}
    </div>
  );

  const renderStatCard = (key, title, value, change, color, icon) =>
    loading ? (
      <div key={Math.random()} className="bg-white rounded-xl p-4 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <Skeleton height={14} width="60%" radius="xl" />
          <div className="bg-gray-100 p-2 rounded-full">
            <Skeleton width={32} height={32} radius="xl" />
          </div>
        </div>
        <Skeleton height={24} width="80%" radius="xl" />
        <Skeleton height={14} width="50%" radius="xl" />
      </div>
    ) : (
      <StatCard key={Math.random()} title={title} value={value} change={change} changeType="positive" color={color} icon={icon} />
    );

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
          {renderStatCard(
            "active",
            "Active Loans",
            `KES ${formatNumber(activeTotal)}`,
            `From ${formatNumber(activeCount)} loans`,
            "orange",
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                      />
                    </svg>
          )}
          {renderStatCard(
            "settled",
            "Settled Loans",
            `KES ${formatNumber(settledTotal)}`,
            `From ${formatNumber(settledCount)} loans`,
            "green",
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                      />
                    </svg>
          )}
          {renderStatCard(
            "defaulted",
            "Due Loans",
            `KES ${formatNumber(defaultedTotal)}`,
            `From ${formatNumber(defaultedCount)} loans`,
            "purple",
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                      />
                    </svg>
          )}
          {renderStatCard(
            "rate",
            "Default Rate",
            `${defaultRate}%`,
            "for the specified period",
            "red",
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
          )}

        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {renderChart("partnerBar", "bar", charts.partnerBar, "Loan Amount by Partner")}
          {renderChart("partnerStacked", "bar", charts.partnerStacked, "Status by Partner", charts.partnerStacked.options)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {renderChart("partnerDoughnut", "doughnut", charts.partnerDoughnut, "Share by Partner", charts.partnerDoughnut.options)}
          {renderChart("breakdownGrouped", "bar", charts.breakdownGrouped, "Distribution: Partner vs Type")}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {renderChart("typeBar", "bar", charts.typeBar, "Amount by Loan Type")}
          {renderChart("typeStacked", "bar", charts.typeStacked, "Status by Loan Type", charts.typeStacked.options)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {renderChart("typeDoughnut", "doughnut", charts.typeDoughnut, "Share by Loan Type", charts.typeDoughnut.options)}
          {renderChart("statusDoughnut", "doughnut", charts.statusDoughnut, "Overall Status", charts.statusDoughnut.options)}
        </div>
      </div>
    </DashboardLayout>
  );
}
