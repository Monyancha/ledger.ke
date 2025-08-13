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
import { getDashboardLoans, getDashboardLoansComparison } from "@/store/dashboard/dashboard-slice";
import store from "@/store/store";
import { TextInput, Select, Button, Card, Badge, Group, Stack, Text, Skeleton, Checkbox, Tooltip, ActionIcon } from "@mantine/core";
import { 
  IconMaximize, 
  IconMinimize, 
  IconMoneybag, 
  IconTrendingUp, 
  IconTrendingDown, 
  IconEqual,
  IconCalendarStats,
  IconRefresh 
} from "@tabler/icons-react";

export default function MTDPage() {
  // Financial year selection
  const currentYear = new Date().getFullYear();
  // Assume FY runs July-June, so FY2024 is July 2024 - June 2025
  const fyOptions = [];
  for (let y = currentYear - 5; y <= currentYear + 1; y++) {
    fyOptions.push({ value: String(y), label: `FY ${y} - ${y + 1}` });
  }
  
  const [financialYear, setFinancialYear] = useState(String(currentYear));
  const [period, setPeriod] = useState("MTD");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [previousPeriodData, setPreviousPeriodData] = useState(null);
  const [expandedChart, setExpandedChart] = useState(null);
  const [isApplyingFilters, setIsApplyingFilters] = useState(false);
  
  // Comparison feature states
  const [enableComparison, setEnableComparison] = useState(true);
  const [comparisonFinancialYear, setComparisonFinancialYear] = useState(String(currentYear - 1));
  const [comparisonPeriod, setComparisonPeriod] = useState("QTD3"); // Changed from MTD to QTD3
  const [comparisonStartDate, setComparisonStartDate] = useState("");
  const [comparisonEndDate, setComparisonEndDate] = useState("");
  
  const { data: session, status } = useSession();

  // Auto-calculate dates based on financial year and period
  const calculateDates = (fy, periodType) => {
    const fyStartYear = parseInt(fy);
    const today = new Date();
    const fyStart = new Date(fyStartYear, 6, 1); // July 1
    const fyEnd = new Date(fyStartYear + 1, 5, 30); // June 30

    let s, end;
    switch (periodType) {
      case "MTD":
        s = new Date(today.getFullYear(), today.getMonth(), 1);
        end = today;
        break;
      case "QTD1":
        s = new Date(fyStartYear, 6, 1); // July 1
        end = new Date(fyStartYear, 8, 30); // Sep 30
        break;
      case "QTD2":
        s = new Date(fyStartYear, 9, 1); // Oct 1
        end = new Date(fyStartYear, 11, 31); // Dec 31
        break;
      case "QTD3":
        s = new Date(fyStartYear + 1, 0, 1); // Jan 1
        end = new Date(fyStartYear + 1, 2, 31); // Mar 31
        break;
      case "QTD4":
        s = new Date(fyStartYear + 1, 3, 1); // Apr 1
        end = new Date(fyStartYear + 1, 5, 30); // Jun 30
        break;
      case "YTD":
        s = fyStart;
        end = today > fyEnd ? fyEnd : today;
        break;
      default:
        // For custom, don't auto-calculate
        return null;
    }
    return {
      startDate: s.toISOString().slice(0, 10),
      endDate: end.toISOString().slice(0, 10)
    };
  };

  // Calculate previous period dates for comparison
  const calculatePreviousPeriodDates = (fy, periodType) => {
    const fyStartYear = parseInt(fy);
    
    switch (periodType) {
      case "MTD":
        const prevMonth = new Date();
        prevMonth.setMonth(prevMonth.getMonth() - 1);
        return {
          startDate: new Date(prevMonth.getFullYear(), prevMonth.getMonth(), 1).toISOString().slice(0, 10),
          endDate: new Date(prevMonth.getFullYear(), prevMonth.getMonth() + 1, 0).toISOString().slice(0, 10)
        };
      case "QTD1":
        return {
          startDate: new Date(fyStartYear - 1, 6, 1).toISOString().slice(0, 10),
          endDate: new Date(fyStartYear - 1, 8, 30).toISOString().slice(0, 10)
        };
      case "QTD2":
        return {
          startDate: new Date(fyStartYear - 1, 9, 1).toISOString().slice(0, 10),
          endDate: new Date(fyStartYear - 1, 11, 31).toISOString().slice(0, 10)
        };
      case "QTD3":
        return {
          startDate: new Date(fyStartYear, 0, 1).toISOString().slice(0, 10),
          endDate: new Date(fyStartYear, 2, 31).toISOString().slice(0, 10)
        };
      case "QTD4":
        return {
          startDate: new Date(fyStartYear, 3, 1).toISOString().slice(0, 10),
          endDate: new Date(fyStartYear, 5, 30).toISOString().slice(0, 10)
        };
      case "YTD":
        return {
          startDate: new Date(fyStartYear - 1, 6, 1).toISOString().slice(0, 10),
          endDate: new Date(fyStartYear, 5, 30).toISOString().slice(0, 10)
        };
      default:
        return null;
    }
  };

  // Initialize dates on mount
  useEffect(() => {
    const dates = calculateDates(financialYear, period);
    if (dates) {
      setStartDate(dates.startDate);
      setEndDate(dates.endDate);
      console.log("Main period dates set:", dates);
    }
    // Initialize comparison dates
    const compDates = calculateDates(comparisonFinancialYear, comparisonPeriod);
    if (compDates) {
      setComparisonStartDate(compDates.startDate);
      setComparisonEndDate(compDates.endDate);
      console.log("Comparison period dates set:", compDates);
    }
  }, []);

  // Auto-update main dates when financial year or period changes
  useEffect(() => {
    if (period !== "Custom") {
      const dates = calculateDates(financialYear, period);
      if (dates) {
        setStartDate(dates.startDate);
        setEndDate(dates.endDate);
      }
    }
  }, [financialYear, period]);

  // Auto-update comparison dates when comparison financial year or period changes
  useEffect(() => {
    if (comparisonPeriod !== "Custom") {
      const compDates = calculateDates(comparisonFinancialYear, comparisonPeriod);
      if (compDates) {
        setComparisonStartDate(compDates.startDate);
        setComparisonEndDate(compDates.endDate);
        console.log("Updated comparison dates:", compDates, `for FY ${comparisonFinancialYear}, Period ${comparisonPeriod}`);
      }
    }
    // Note: Redux state will be cleared when new comparison data is fetched
  }, [comparisonFinancialYear, comparisonPeriod]);

  const items = useSelector((s) => s.dashboard.getDashboardLoans);
  const loading =
    useSelector((s) => s.dashboard.getDashboardLoansStatus) === "loading" ||
    !items?.message;

  // Comparison data from Redux
  const comparisonItems = useSelector((s) => s.dashboard.getDashboardLoansComparison);
  const comparisonLoading = useSelector((s) => s.dashboard.getDashboardLoansComparisonStatus) === "loading";
  const comparisonData = comparisonItems?.message;

  const summary = items?.message?.summary || {};
  const partnerSummary = items?.message?.partner_summary || {};
  const loanTypeSummary = items?.message?.loan_type_summary || {};
  const breakdown = items?.message?.breakdown || {};

  // Separate function to fetch comparison data - COMPLETELY INDEPENDENT
  const fetchComparisonData = async () => {
    if (!enableComparison || !comparisonStartDate || !comparisonEndDate || !session) {
      console.log("Cannot fetch comparison data:", { 
        enableComparison, 
        comparisonStartDate, 
        comparisonEndDate, 
        hasSession: !!session 
      });
      return;
    }

    try {
      const compParams = {
        accessToken: session.user.session_id,
        startDate: comparisonStartDate,
        endDate: comparisonEndDate
      };
      console.log("=== FETCHING COMPARISON DATA INDEPENDENTLY ===");
      console.log("Comparison parameters:", compParams);
      console.log("Comparison date range:", { comparisonStartDate, comparisonEndDate });
      console.log("Main period dates:", { startDate, endDate });
      
      // Verify the dates are actually different
      if (comparisonStartDate === startDate && comparisonEndDate === endDate) {
        console.log("🚨 ERROR: Comparison dates are identical to main dates!");
        console.log("   This will result in identical data. Please select different comparison periods.");
        alert("Warning: Comparison dates are the same as main period dates. Please select a different comparison period.");
        return;
      }
      
      const compResult = await store.dispatch(getDashboardLoansComparison(compParams));
      console.log("=== COMPARISON DATA RESULT ===");
      console.log("Full comparison result:", compResult);
      console.log("Comparison payload:", compResult.payload);
      console.log("Comparison message:", compResult.payload?.message);
      console.log("Comparison summary:", compResult.payload?.message?.summary);
      console.log("Comparison details:", compResult.payload?.message?.details);
      
      if (compResult.payload?.message) {
        console.log("✅ Comparison data set successfully");
        console.log("✅ Two independent API calls completed:");
        console.log("   1. Main period:", startDate, "to", endDate);
        console.log("   2. Comparison period:", comparisonStartDate, "to", comparisonEndDate);
        
        // Debug: Compare the actual values
        console.log("=== DATA COMPARISON DEBUG ===");
        const currentSummary = items?.message?.summary || {};
        const compSummary = compResult.payload.message.summary || {};
        
        console.log("Current period data:");
        console.log("  Active:", currentSummary.Active?.total || 0);
        console.log("  Settled:", currentSummary.Settled?.total || 0);
        console.log("  Defaulted:", currentSummary.Defaulted?.total || 0);
        
        console.log("Comparison period data:");
        console.log("  Active:", compSummary.Active?.total || 0);
        console.log("  Settled:", compSummary.Settled?.total || 0);
        console.log("  Defaulted:", compSummary.Defaulted?.total || 0);
        
        // Check if data is actually different
        const currentActive = currentSummary.Active?.total || 0;
        const compActive = compSummary.Active?.total || 0;
        const currentSettled = currentSummary.Settled?.total || 0;
        const compSettled = compSummary.Settled?.total || 0;
        
        if (currentActive === compActive && currentSettled === compSettled) {
          console.log("⚠️ WARNING: Current and comparison data appear to be identical!");
          console.log("   This might indicate the API is returning the same data for both periods.");
          console.log("   Check if the date parameters are being processed correctly by the API.");
        } else {
          console.log("✅ Data appears to be different between periods.");
        }
      } else {
        console.log("❌ No comparison data in result");
      }
    } catch (error) {
      console.error("❌ Error fetching comparison data:", error);
    }
  };

  // Apply filters function - ONLY for main data
  const applyFilters = async (fetchPrevious = false) => {
    setIsApplyingFilters(true);
    const params = {
      accessToken: session.user.session_id,
      startDate: startDate,
      endDate: endDate
    };
    
    try {
      console.log("=== FETCHING MAIN DATA ===");
      console.log("Main data parameters:", params);
      await store.dispatch(getDashboardLoans(params));
      
      // Fetch previous period data for comparison if needed
      if (fetchPrevious && period !== "Custom") {
        const prevDates = calculatePreviousPeriodDates(financialYear, period);
        if (prevDates) {
          const prevParams = {
            accessToken: session.user.session_id,
            startDate: prevDates.startDate,
            endDate: prevDates.endDate
          };
          console.log("Fetching previous period data:", prevParams);
          const prevResult = await store.dispatch(getDashboardLoans(prevParams));
          setPreviousPeriodData(prevResult.payload?.message);
        }
      }
    } catch (error) {
      console.error("Error fetching main data:", error);
    } finally {
      setIsApplyingFilters(false);
    }
  };

  // Auto-apply filters when main dates change (but not on initial load)
  useEffect(() => {
    if (!session || status !== "authenticated" || !startDate || !endDate) return;
    
    const timeoutId = setTimeout(() => {
      applyFilters(true);
    }, 500); // Debounce for 500ms
    
    return () => clearTimeout(timeoutId);
  }, [startDate, endDate, session, status]);

  // summary metrics
  const activeTotal = summary.Active?.total || 0;
  const activeCount = summary.Active?.count || 0;
  const settledTotal = summary.Settled?.total || 0;
  const settledCount = summary.Settled?.count || 0;
  const defaultedTotal = summary.Defaulted?.total || 0;
  const defaultedCount = summary.Defaulted?.count || 0;
  const unknownTotal = summary.Unknown?.total || 0;

  const totalCount = activeCount + settledCount + defaultedCount;
  const totalDisbursed = activeTotal + settledTotal + defaultedTotal;
  const defaultRate =
    totalCount > 0 ? ((defaultedCount / totalCount) * 100).toFixed(2) : "0.00";

  // Previous period metrics for comparison
  const prevSummary = previousPeriodData?.summary || {};
  const prevActiveTotal = prevSummary.Active?.total || 0;
  const prevActiveCount = prevSummary.Active?.count || 0;
  const prevSettledTotal = prevSummary.Settled?.total || 0;
  const prevSettledCount = prevSummary.Settled?.count || 0;
  const prevDefaultedTotal = prevSummary.Defaulted?.total || 0;
  const prevDefaultedCount = prevSummary.Defaulted?.count || 0;
  const prevTotalDisbursed = prevActiveTotal + prevSettledTotal + prevDefaultedTotal;

  // Calculate growth percentages
  const calculateGrowth = (current, previous) => {
    if (previous === 0) return current > 0 ? 100 : 0;
    return ((current - previous) / previous * 100).toFixed(1);
  };

  const growthMetrics = {
    activeTotal: enableComparison && comparisonData ? 
      calculateGrowth(activeTotal, comparisonData.summary?.Active?.total || 0) :
      calculateGrowth(activeTotal, prevActiveTotal),
    activeCount: enableComparison && comparisonData ? 
      calculateGrowth(activeCount, comparisonData.summary?.Active?.count || 0) :
      calculateGrowth(activeCount, prevActiveCount),
    settledTotal: enableComparison && comparisonData ? 
      calculateGrowth(settledTotal, comparisonData.summary?.Settled?.total || 0) :
      calculateGrowth(settledTotal, prevSettledTotal),
    settledCount: enableComparison && comparisonData ? 
      calculateGrowth(settledCount, comparisonData.summary?.Settled?.count || 0) :
      calculateGrowth(settledCount, prevSettledCount),
    defaultedTotal: enableComparison && comparisonData ? 
      calculateGrowth(defaultedTotal, comparisonData.summary?.Defaulted?.total || 0) :
      calculateGrowth(defaultedTotal, prevDefaultedTotal),
    defaultedCount: enableComparison && comparisonData ? 
      calculateGrowth(defaultedCount, comparisonData.summary?.Defaulted?.count || 0) :
      calculateGrowth(defaultedCount, prevDefaultedCount),
    totalDisbursed: enableComparison && comparisonData ? 
      calculateGrowth(totalDisbursed, 
        (comparisonData.summary?.Active?.total || 0) + 
        (comparisonData.summary?.Settled?.total || 0) + 
        (comparisonData.summary?.Defaulted?.total || 0)) :
      calculateGrowth(totalDisbursed, prevTotalDisbursed),
  };

  // Growth comparison component
  const GrowthIndicator = ({ value, isPositiveGood = true }) => {
    const numValue = parseFloat(value);
    const isPositive = numValue > 0;
    const isNeutral = numValue === 0;
    
    let color, icon, label;
    
    if (isNeutral) {
      color = "gray";
      icon = <IconEqual size={14} />;
      label = "No change";
    } else if ((isPositive && isPositiveGood) || (!isPositive && !isPositiveGood)) {
      color = "green";
      icon = <IconTrendingUp size={14} />;
      label = `+${Math.abs(numValue)}%`;
    } else {
      color = "red";
      icon = <IconTrendingDown size={14} />;
      label = `${numValue}%`;
    }

    return (
      <Badge 
        size="sm" 
        color={color} 
        variant="light" 
        leftSection={icon}
        className="font-medium"
      >
        {label}
      </Badge>
    );
  };

  // colors
  const palette = [
    "#a33da1", // Vibrant purple (primary)
    "#ff6900", // Vibrant orange (primary)
    "#00cfff", // Bright cyan
    "#ff2e63", // Vivid pink-red
    "#f9ed32", // Vibrant yellow
    "#43e97b", // Bright green
    "#ff6f61", // Coral
    "#3b82f6", // Blue
    "#f472b6", // Pink
    "#6b46c1", // Deep purple
    "#10b981", // Teal
    "#ef4444", // Red
    "#a78bfa", // Light purple
    "#f59e0b", // Amber
    "#34d399", // Mint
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
    // ...existing code...
    partnerBar: {
      labels: partners,
      datasets: partners.map((p, i) => ({
        label: p,
        data: partners.map((_, j) => (i === j ? partnerAmounts[i] : 0)),
        backgroundColor: palette[i % palette.length],
        borderRadius: 10,
      })),
    },
    // ...existing code...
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
    // ...existing code...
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
    // ...existing code...
    typeBar: {
      labels: types,
      datasets: types.map((t, i) => ({
        label: t,
        data: types.map((_, j) => (i === j ? typeAmounts[i] : 0)),
        backgroundColor: palette[i % palette.length],
        borderRadius: 10,
      })),
    },
    // ...existing code...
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
    // ...existing code...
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
    // ...existing code...
    breakdownGrouped: {
      labels: partners,
      datasets: breakdownData.map((d, i) => ({
        label: d.label,
        data: d.data,
        backgroundColor: palette[i % palette.length],
        borderRadius: 10,
      })),
    },
    // ...existing code...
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
    // ...existing code...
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

  // Enhanced chart rendering with comparison data
  const renderChart = (key, type, data, title, opts = {}) => {
    // Add comparison data to charts if available
    let enhancedData = data;
    let enhancedTitle = title;
    
    if (enableComparison && comparisonData && type === "bar") {
      const compPartnerSummary = comparisonData.partner_summary || {};
      const compLoanTypeSummary = comparisonData.loan_type_summary || {};
      
      // For partner charts
      if (key.includes("partner") && Object.keys(compPartnerSummary).length > 0) {
        enhancedTitle = `${title} (Current vs Comparison)`;
        
        if (key === "partnerBar") {
          const compPartners = Object.keys(compPartnerSummary);
          const compPartnerAmounts = compPartners.map((p) => compPartnerSummary[p]?.Active?.total || 0);
          
          enhancedData = {
            ...data,
            datasets: [
              ...data.datasets,
              {
                label: "Comparison Period",
                data: partners.map(p => compPartnerSummary[p]?.Active?.total || 0),
                backgroundColor: "rgba(163, 61, 161, 0.5)",
                borderColor: "#a33da1",
                borderWidth: 1,
                borderRadius: 5,
              }
            ]
          };
        }
      }
      
      // For loan type charts
      if (key.includes("type") && Object.keys(compLoanTypeSummary).length > 0) {
        enhancedTitle = `${title} (Current vs Comparison)`;
        
        if (key === "typeBar") {
          enhancedData = {
            ...data,
            datasets: [
              ...data.datasets,
              {
                label: "Comparison Period",
                data: types.map(t => compLoanTypeSummary[t]?.Active?.total || 0),
                backgroundColor: "rgba(163, 61, 161, 0.5)",
                borderColor: "#a33da1",
                borderWidth: 1,
                borderRadius: 5,
              }
            ]
          };
        }
      }
    }

    return (
      <div
        key={key}
        className={`relative bg-white rounded-xl p-4 shadow-sm ${
          expandedChart === key ? "col-span-full" : ""
        }`}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-900">{enhancedTitle}</h2>
          <Tooltip color="orange" label={expandedChart === key ? "Collapse" : "Expand"}>
            <ActionIcon color="purple" variant="subtle" onClick={() => toggleExpand(key)}>
              {expandedChart === key ? <IconMinimize size={18} /> : <IconMaximize size={18} />}
            </ActionIcon>
          </Tooltip>
        </div>
        {loading ? (
          <Skeleton height={expandedChart === key ? 500 : 350} radius="md" />
        ) : (
          <ChartWrapper type={type} data={enhancedData} height={expandedChart === key ? 500 : 350} options={opts} />
        )}
      </div>
    );
  };

  const renderStatCard = (key, title, value, change, color, icon, growth = null, isPositiveGood = true) => {
    // Get comparison value if comparison is enabled and data is available
    let comparisonValue = null;
    let comparisonPercentage = null;
    
    console.log("renderStatCard debug:", { 
      key, 
      enableComparison, 
      hasComparisonData: !!comparisonData, 
      comparisonSummary: comparisonData?.summary 
    });
    
    if (enableComparison && comparisonData) {
      // Extract current value as number
      const currentVal = parseFloat(value.replace(/[^\d.-]/g, '')) || 0;
      
      console.log(`Comparison debug for ${key}:`, { 
        currentVal, 
        comparisonData: comparisonData,
        comparisonSummary: comparisonData?.summary,
        mainDataSummary: summary
      });
      
      let compVal = 0;
      
      // Check if comparison data has the expected structure
      if (comparisonData.summary) {
        const compSummary = comparisonData.summary;
        
        switch (key) {
          case "active":
            compVal = compSummary.Active?.total || 0;
            console.log(`Active comparison: Current=${currentVal}, Comparison=${compVal}`);
            break;
          case "settled":
            compVal = compSummary.Settled?.total || 0;
            console.log(`Settled comparison: Current=${currentVal}, Comparison=${compVal}`);
            break;
          case "defaulted":
            compVal = compSummary.Defaulted?.total || 0;
            console.log(`Defaulted comparison: Current=${currentVal}, Comparison=${compVal}`);
            break;
          case "totalDisbursed":
            const compActiveTotal = compSummary.Active?.total || 0;
            const compSettledTotal = compSummary.Settled?.total || 0;
            const compDefaultedTotal = compSummary.Defaulted?.total || 0;
            compVal = compActiveTotal + compSettledTotal + compDefaultedTotal;
            console.log(`Total Disbursed comparison: Current=${currentVal}, Comparison=${compVal} (${compActiveTotal}+${compSettledTotal}+${compDefaultedTotal})`);
            break;
        }
      } else if (comparisonData.details) {
        // Alternative data structure - try to extract from details
        const details = comparisonData.details;
        switch (key) {
          case "active":
            compVal = details.filter(loan => loan.status === 'Active').reduce((sum, loan) => sum + (loan.principal || 0), 0);
            break;
          case "settled":
            compVal = details.filter(loan => loan.status === 'Settled').reduce((sum, loan) => sum + (loan.principal || 0), 0);
            break;
          case "defaulted":
            compVal = details.filter(loan => loan.status === 'Defaulted').reduce((sum, loan) => sum + (loan.principal || 0), 0);
            break;
          case "totalDisbursed":
            compVal = details.reduce((sum, loan) => sum + (loan.principal || 0), 0);
            break;
        }
        console.log(`Extracted from details for ${key}: ${compVal}`);
      }
      
      console.log(`Final comparison for ${key}:`, { 
        currentVal, 
        compVal, 
        difference: currentVal - compVal,
        areDifferent: currentVal !== compVal 
      });
      
      if (compVal !== null && !isNaN(compVal)) {
        comparisonValue = compVal;
        
        // Calculate percentage change with better precision
        if (compVal === 0 && currentVal === 0) {
          comparisonPercentage = "0.0";
        } else if (compVal === 0) {
          comparisonPercentage = currentVal > 0 ? "100.0" : "0.0";
        } else {
          const percentChange = ((currentVal - compVal) / compVal * 100);
          comparisonPercentage = percentChange.toFixed(1);
        }
        
        console.log(`Percentage calculation for ${key}:`, {
          formula: `((${currentVal} - ${compVal}) / ${compVal}) * 100`,
          result: comparisonPercentage
        });
        
        // Ensure we detect even small differences
        if (comparisonPercentage === "0.0" && currentVal !== compVal) {
          const smallDiff = currentVal > compVal ? "0.1" : "-0.1";
          comparisonPercentage = smallDiff;
          console.log(`Adjusted for small difference: ${smallDiff}`);
        }
      }
    }

    return loading ? (
      <div key={Math.random()} className="bg-white rounded-xl p-4 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <Skeleton height={14} width="60%" radius="md" />
          <div className="bg-gray-100 p-2 rounded-full">
            <Skeleton width={32} height={32} radius="md" />
          </div>
        </div>
        <Skeleton height={24} width="80%" radius="md" />
        <Skeleton height={14} width="50%" radius="md" />
        {growth && <Skeleton height={20} width="40%" radius="md" />}
      </div>
    ) : (
      <Card key={Math.random()} className="bg-white rounded-xl p-4 shadow-sm">
        <Stack gap="xs">
          <Group justify="space-between" align="flex-start">
            <Text size="sm" c="dimmed" fw={500}>{title}</Text>
            <div className={`bg-${color}-50 p-2 rounded-xl`}>
              <div className={`text-${color}-600`}>
                {icon}
              </div>
            </div>
          </Group>
          <Text size="xl" fw={700} c="dark">{value}</Text>
          <Group justify="space-between" align="center">
            <Text size="xs" c="dimmed">{change}</Text>
            {growth && ((enableComparison && comparisonData) || previousPeriodData) && (
              <GrowthIndicator value={growth} isPositiveGood={isPositiveGood} />
            )}
          </Group>
          
          {/* Comparison Section */}
          {enableComparison && (
            <div className="border-t pt-2 mt-2">
              {comparisonValue !== null ? (
                <Group justify="space-between" align="center">
                  <div>
                    <Text size="xs" c="dimmed">
                      Comparison Period: KES {formatNumber(comparisonValue)}
                    </Text>
                    <Text size="xs" c={
                      comparisonPercentage >= 0 ? 
                        (isPositiveGood ? "green" : "red") : 
                        (isPositiveGood ? "red" : "green")
                    } fw={500}>
                      {comparisonPercentage >= 0 ? "+" : ""}{comparisonPercentage}% change
                    </Text>
                  </div>
                  {comparisonPercentage !== null && (
                    <Badge 
                      size="sm" 
                      color={
                        comparisonPercentage >= 0 ? 
                          (isPositiveGood ? "green" : "red") : 
                          (isPositiveGood ? "red" : "green")
                      }
                      variant="light"
                    >
                      {comparisonPercentage >= 0 ? "↗" : "↘"} {Math.abs(comparisonPercentage)}%
                    </Badge>
                  )}
                </Group>
              ) : (
                <Text size="xs" c="orange" ta="center">
                  ⚠ No comparison data available
                </Text>
              )}
            </div>
          )}
        </Stack>
      </Card>
    );
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-purple-100 p-2 rounded-xl">
                  <IconCalendarStats size={24} className="text-purple-600" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">MTD Analysis</h1>
                  <p className="text-gray-600">
                    {period === "Custom" ? "Custom Period" : 
                     period === "MTD" ? "Month to Date Analysis" :
                     period === "YTD" ? "Year to Date Overview" :
                     `Quarter ${period.slice(-1)} Analysis`}
                  </p>
                </div>
              </div>
              {startDate && endDate && (
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Text size="sm" c="dimmed">
                    Period: {new Date(startDate).toLocaleDateString()} - {new Date(endDate).toLocaleDateString()}
                  </Text>
                  {previousPeriodData && (
                    <Badge size="xs" color="green" variant="light">
                      Growth comparison enabled
                    </Badge>
                  )}
                  {enableComparison && comparisonData && (
                    <Badge size="xs" color="purple" variant="light">
                      Period comparison active
                    </Badge>
                  )}
                </div>
              )}
            </div>
            <div className="flex gap-2">
              <Button 
                color="#a33da1" 
                variant="light"
                onClick={() => applyFilters(true)} 
                loading={isApplyingFilters} 
                leftSection={<IconRefresh size={16} />}
                radius="md"
                size="sm"
              >
                Refresh
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {/* Financial Year Select */}
            <div className="flex flex-col w-full">
              <label className="text-sm font-medium text-gray-700 mb-1">Financial Year:</label>
              <Select
                data={fyOptions}
                value={financialYear}
                onChange={setFinancialYear}
                radius="md"
                variant="filled"
                leftSection={<IconCalendarStats size={16} />}
              />
            </div>
            
            {/* Period Select */}
            <div className="flex flex-col w-full">
              <label className="text-sm font-medium text-gray-700 mb-1">Period:</label>
              <Select
                data={[
                  { value: "MTD", label: "MTD (Month to Date)" },
                  { value: "QTD1", label: "QTD 1 (Jul-Sep)" },
                  { value: "QTD2", label: "QTD 2 (Oct-Dec)" },
                  { value: "QTD3", label: "QTD 3 (Jan-Mar)" },
                  { value: "QTD4", label: "QTD 4 (Apr-Jun)" },
                  { value: "YTD", label: "YTD (Year to Date)" },
                  { value: "Custom", label: "Custom Range" },
                ]}
                value={period}
                onChange={setPeriod}
                radius="md"
                variant="filled"
              />
            </div>
            
            {/* Date Inputs */}
            <div className="flex flex-col w-full">
              <label className="text-sm font-medium text-gray-700 mb-1">From:</label>
              <TextInput
                type="date"
                radius="md"
                variant="filled"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                disabled={period !== "Custom"}
                className={period !== "Custom" ? "opacity-60" : ""}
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
                disabled={period !== "Custom"}
                className={period !== "Custom" ? "opacity-60" : ""}
              />
            </div>
            
            <div className="flex flex-col justify-end">
              <Button 
                color="#a33da1" 
                onClick={() => applyFilters(true)} 
                loading={isApplyingFilters} 
                radius="md" 
                variant="filled" 
                className="w-full"
                leftSection={<IconRefresh size={16} />}
              >
                Apply Filters
              </Button>
            </div>
          </div>

          {/* Comparison Section */}
          <div className="mt-4 p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-3 mb-4">
              <Checkbox
                label="Enable Comparison"
                checked={enableComparison}
                onChange={(event) => setEnableComparison(event.currentTarget.checked)}
                size="sm"
                color="#a33da1"
              />
              <Text size="sm" c="dimmed">Compare current period with another period</Text>
            </div>
            
            {enableComparison && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
                {/* Comparison Financial Year Select */}
                <div className="flex flex-col w-full">
                  <label className="text-sm font-medium text-gray-700 mb-1">Comparison FY:</label>
                  <Select
                    data={fyOptions}
                    value={comparisonFinancialYear}
                    onChange={setComparisonFinancialYear}
                    radius="md"
                    variant="filled"
                    leftSection={<IconCalendarStats size={16} />}
                  />
                </div>
                
                {/* Comparison Period Select */}
                <div className="flex flex-col w-full">
                  <label className="text-sm font-medium text-gray-700 mb-1">Comparison Period:</label>
                  <Select
                    data={[
                      { value: "MTD", label: "MTD (Month to Date)" },
                      { value: "QTD1", label: "QTD 1 (Jul-Sep)" },
                      { value: "QTD2", label: "QTD 2 (Oct-Dec)" },
                      { value: "QTD3", label: "QTD 3 (Jan-Mar)" },
                      { value: "QTD4", label: "QTD 4 (Apr-Jun)" },
                      { value: "YTD", label: "YTD (Year to Date)" },
                      { value: "Custom", label: "Custom Range" },
                    ]}
                    value={comparisonPeriod}
                    onChange={setComparisonPeriod}
                    radius="md"
                    variant="filled"
                  />
                </div>
                
                {/* Comparison Date Inputs */}
                <div className="flex flex-col w-full">
                  <label className="text-sm font-medium text-gray-700 mb-1">Comparison From:</label>
                  <TextInput
                    type="date"
                    radius="md"
                    variant="filled"
                    value={comparisonStartDate}
                    onChange={(e) => setComparisonStartDate(e.target.value)}
                    disabled={comparisonPeriod !== "Custom"}
                    className={comparisonPeriod !== "Custom" ? "opacity-60" : ""}
                  />
                </div>
                
                <div className="flex flex-col w-full">
                  <label className="text-sm font-medium text-gray-700 mb-1">Comparison To:</label>
                  <TextInput
                    type="date"
                    radius="md"
                    variant="filled"
                    value={comparisonEndDate}
                    onChange={(e) => setComparisonEndDate(e.target.value)}
                    disabled={comparisonPeriod !== "Custom"}
                    className={comparisonPeriod !== "Custom" ? "opacity-60" : ""}
                  />
                </div>

                <div className="flex flex-col justify-end">
                  {comparisonData && (
                    <Text size="xs" c="green" mt={4}>
                      ✓ Comparison data featched
                    </Text>
                  )}
                  {/* {enableComparison && !comparisonData && !comparisonLoading && (
                    <Text size="xs" c="orange" mt={4}>
                      ⚠ No comparison data
                    </Text>
                  )} */}
                  <Button 
                    color="#a33da1" 
                    onClick={fetchComparisonData} 
                    loading={comparisonLoading} 
                    radius="md" 
                    variant="outline" 
                    className="w-full"
                    leftSection={<IconRefresh size={16} />}
                  >
                    Fetch Comparison Data
                  </Button>
                  
                  {comparisonLoading && (
                    <Text size="xs" c="blue" mt={4}>
                      ⏳ Loading comparison data...
                    </Text>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {renderStatCard(
            "active",
            "Active Loans",
            `KES ${formatNumber(activeTotal)}`,
            `From ${formatNumber(activeCount)} loans`,
            "blue",
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              />
            </svg>,
            growthMetrics.activeTotal,
            true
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
            </svg>,
            growthMetrics.settledTotal,
            true
          )}
          {renderStatCard(
            "defaulted",
            "Overdue Loans",
            `KES ${formatNumber(defaultedTotal)}`,
            `From ${formatNumber(defaultedCount)} loans`,
            "red",
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.314 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>,
            growthMetrics.defaultedTotal,
            false
          )}
          {renderStatCard(
            "totalDisbursed",
            "Total Disbursed",
            `KES ${formatNumber(totalDisbursed)}`,
            `From ${formatNumber(totalCount)} loans`,
            "purple",
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
              />
            </svg>,
            growthMetrics.totalDisbursed,
            true
          )}
        </div>

        {/* Performance Insights */}
        {(previousPeriodData || (enableComparison && comparisonData)) && (
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 shadow-sm border border-purple-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-purple-100 p-2 rounded-xl">
                <IconTrendingUp size={20} className="text-purple-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Performance Insights</h3>
                <p className="text-sm text-gray-600">
                  {enableComparison && comparisonData ? 
                    "Compared to selected comparison period" : 
                    `Compared to previous ${period.toLowerCase()} period`}
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-white/70 backdrop-blur-sm">
                <Stack gap="xs">
                  <Group justify="space-between">
                    <Text size="sm" fw={500} c="dimmed">Portfolio Growth</Text>
                    <GrowthIndicator value={growthMetrics.activeTotal} isPositiveGood={true} />
                  </Group>
                  <Text size="lg" fw={700}>
                    KES {formatNumber(Math.abs(activeTotal - (enableComparison && comparisonData ? 
                      (comparisonData.summary?.Active?.total || 0) : 
                      prevActiveTotal)))}
                  </Text>
                  <Text size="xs" c="dimmed">
                    {activeTotal > (enableComparison && comparisonData ? 
                      (comparisonData.summary?.Active?.total || 0) : 
                      prevActiveTotal) ? 'Increase' : 'Decrease'} in active portfolio
                  </Text>
                </Stack>
              </Card>
              
              <Card className="bg-white/70 backdrop-blur-sm">
                <Stack gap="xs">
                  <Group justify="space-between">
                    <Text size="sm" fw={500} c="dimmed">Loan Volume</Text>
                    <GrowthIndicator value={growthMetrics.activeCount} isPositiveGood={true} />
                  </Group>
                  <Text size="lg" fw={700}>
                    {Math.abs(activeCount - (enableComparison && comparisonData ? 
                      (comparisonData.summary?.Active?.count || 0) : 
                      prevActiveCount))} loans
                  </Text>
                  <Text size="xs" c="dimmed">
                    {activeCount > (enableComparison && comparisonData ? 
                      (comparisonData.summary?.Active?.count || 0) : 
                      prevActiveCount) ? 'More' : 'Fewer'} active loans
                  </Text>
                </Stack>
              </Card>
              
              <Card className="bg-white/70 backdrop-blur-sm">
                <Stack gap="xs">
                  <Group justify="space-between">
                    <Text size="sm" fw={500} c="dimmed">Recovery Performance</Text>
                    <GrowthIndicator value={growthMetrics.settledTotal} isPositiveGood={true} />
                  </Group>
                  <Text size="lg" fw={700}>
                    KES {formatNumber(Math.abs(settledTotal - (enableComparison && comparisonData ? 
                      (comparisonData.summary?.Settled?.total || 0) : 
                      prevSettledTotal)))}
                  </Text>
                  <Text size="xs" c="dimmed">
                    {settledTotal > (enableComparison && comparisonData ? 
                      (comparisonData.summary?.Settled?.total || 0) : 
                      prevSettledTotal) ? 'Improvement' : 'Decline'} in collections
                  </Text>
                </Stack>
              </Card>
            </div>
          </div>
        )}

        {/* Quick Summary */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-100 p-2 rounded-xl">
              <IconMoneybag size={20} className="text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Portfolio Summary</h3>
              <p className="text-sm text-gray-600">
                {period === "Custom" ? "Custom period" : 
                 period === "MTD" ? "This month" :
                 period === "YTD" ? "This financial year" :
                 `Quarter ${period.slice(-1)} of FY ${financialYear}`} overview
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-xl">
              <Text size="xs" c="dimmed" className="uppercase tracking-wide font-medium">Total Portfolio</Text>
              <Text size="lg" fw={700} c="blue">
                KES {formatNumber(activeTotal + settledTotal + defaultedTotal)}
              </Text>
            </div>
            
            <div className="text-center p-3 bg-green-50 rounded-xl">
              <Text size="xs" c="dimmed" className="uppercase tracking-wide font-medium">Collection Rate</Text>
              <Text size="lg" fw={700} c="green">
                {totalCount > 0 ? ((settledCount / totalCount) * 100).toFixed(1) : 0}%
              </Text>
            </div>
            
            <div className="text-center p-3 bg-purple-50 rounded-xl">
              <Text size="xs" c="dimmed" className="uppercase tracking-wide font-medium">Avg Loan Size</Text>
              <Text size="lg" fw={700} c="purple">
                KES {activeCount > 0 ? formatNumber(activeTotal / activeCount) : 0}
              </Text>
            </div>
            
            <div className="text-center p-3 bg-orange-50 rounded-xl">
              <Text size="xs" c="dimmed" className="uppercase tracking-wide font-medium">Total Loans</Text>
              <Text size="lg" fw={700} c="orange">
                {formatNumber(totalCount)}
              </Text>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {renderChart("partnerDoughnut", "doughnut", charts.partnerDoughnut, "Partner Portfolio", charts.partnerDoughnut.options)}
          {renderChart("partnerBar", "bar", charts.partnerBar, "Disbursements per Partner")}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {renderChart("partnerStacked", "bar", charts.partnerStacked, "Partner Breakdown", charts.partnerStacked.options)}
          {renderChart("statusDoughnut", "doughnut", charts.statusDoughnut, "Portfolio Status Distribution", charts.statusDoughnut.options)}

        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {renderChart("typeBar", "bar", charts.typeBar, "Product Analysis")}
          {renderChart("typeStacked", "bar", charts.typeStacked, "Product Status Overview", charts.typeStacked.options)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {renderChart("typeDoughnut", "doughnut", charts.typeDoughnut, "Product Market Share", charts.typeDoughnut.options)}
          {renderChart("breakdownGrouped", "bar", charts.breakdownGrouped, "Partner vs Product Breakdown")}

        </div>
      </div>
    </DashboardLayout>
  );
}
