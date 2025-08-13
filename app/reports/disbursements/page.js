"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { Badge, Button, Select, TextInput, Skeleton, Tooltip, ActionIcon } from "@mantine/core";
import { IconBox, IconFileExcel, IconFolderOpen, IconMoneybag, IconMaximize, IconMinimize } from "@tabler/icons-react";
import { useEffect, useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { useSession } from "next-auth/react";
import store from "@/store/store";
import { formatNumber, getDateFilterFrom, getDateFilterTo } from "@/lib/shared/data-formatters";
import { getDisbursements } from "@/store/reports/reports-slice";
import Pagination from "@/components/layout/pagination";
import { showNotification } from "@mantine/notifications";
import StatCard from "@/components/ui/stat-card";
import ChartWrapper from "@/components/charts/chart-wrapper";

export default function DisbursementReport() {
  const { data: session, status } = useSession();
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState(getDateFilterFrom());
  const [endDate, setEndDate] = useState(getDateFilterTo());
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [product, setProduct] = useState(null);
  const [partnerName, setPartnerName] = useState(null);
  const [isLoadingExcel, setIsLoadingExcel] = useState(false);
  const [channel, setChannel] = useState(null);
  const [department, setDepartment] = useState(null);
  const [isApplyingFilters, setIsApplyingFilters] = useState(false);
  const [expandedChart, setExpandedChart] = useState(null);  const itemStatus = useSelector((state) => state.report.getDisbursementsStatus);
  const items = useSelector((state) => state.report.getDisbursements);

  // Apply filters function
  const applyFilters = async () => {
    setIsApplyingFilters(true);
    const params = { 
      accessToken: session.user.session_id, 
      page, 
      page_size: pageSize,
      filter: searchTerm, 
      product, 
      partnerName: partnerName, 
      channel, 
      department 
    };
    if (startDate) params.startDate = new Date(startDate).toISOString().split('T')[0];
    if (endDate) params.endDate = new Date(endDate).toISOString().split('T')[0];

    await store.dispatch(getDisbursements(params));
    setIsApplyingFilters(false);
  };

  // Prepare query params
  useEffect(() => {
    if (!session || status !== "authenticated") return;
    applyFilters();
  }, [session, status, page, pageSize]);

  // Handle page size change
  const handlePageSizeChange = (newPageSize) => {
    setPageSize(newPageSize);
    setPage(1); // Reset to first page when changing page size
  };

  const exportExcel = async () => {
    try {
      setIsLoadingExcel(true);
      const params = new URLSearchParams();
      if (startDate) params.append("start_date", startDate);
      if (endDate) params.append("end_date", endDate);
      params.append("sid", session.user.session_id);
      if (searchTerm) params.append("searchParam", searchTerm);
      if (product) params.append("loan_type", product);
      if (partnerName) params.append("partnerName", partnerName);
      if (channel) params.append("payment_method", channel);
      if (department) params.append("department", department);
      params.append("download", true);

      const urlPath = `/partner_lending.services.reports.portfolio.loan_disbursement_report?${params.toString()}`;
      const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);
      if (!response.ok) throw new Error();

      const blob = await response.blob();
      const cd = response.headers.get("content-disposition");
      let filename = "Loan Portfolio.xlsx";
      if (cd) {
        const match = cd.match(/filename[^;=]*=("?)([^";]*)/);
        if (match) filename = match[2].endsWith('.xlsx') ? match[2] : `${match[2]}.xlsx`;
      }

      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();

      showNotification({ title: 'Success', message: 'Download Successful', color: 'green' });
    } catch {
      showNotification({ title: 'Error', message: 'Download failed!', color: 'red' });
    } finally {
      setIsLoadingExcel(false);
    }
  };

  const headers = useMemo(() => [
    '#Loan', 'Customer', 'Phone', 'Email', 'Payroll', 'Partner', 'Department', 'Loan Date', 'Disbursement Date', 'Principal', 'Disbursed', 'Payable', 'Channel', 'Method', 'Product', 'Reference', 'Status'
  ], []);

  const renderStatCard = (key, title, value, change, color, icon) =>
    itemStatus == "loading" ? (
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

  // Calculate totals from disbursements data
  const calculateTotals = () => {
    if (!items?.message?.disbursements) return {};
    
    const disbursements = items.message.disbursements;
    const totalDisbursed = disbursements.reduce((sum, item) => sum + (item.total_disbursed_amount || 0), 0);
    const totalPayable = disbursements.reduce((sum, item) => sum + (item.total_payable_amount || 0), 0);
    const totalPrincipal = disbursements.reduce((sum, item) => sum + (item.principle || 0), 0);
    const totalLoans = disbursements.length;
    const averageLoanSize = totalLoans > 0 ? totalDisbursed / totalLoans : 0;
    
    // Get breakdown data from API response
    const breakdown = items.message.breakdown || {};
    const totalDisbursedFromBreakdown = items.message.meta?.total_records || totalLoans;
    
    return {
      totalDisbursed,
      totalPayable,
      totalPrincipal,
      totalLoans,
      averageLoanSize,
      totalRecords: totalDisbursedFromBreakdown,
      breakdown
    };
  };

  const totals = calculateTotals();

  // Chart configurations
  const palette = [
    "#a33da1", "#ff6900", "#3b82f6", "#f472b6",
    "#10b981", "#ef4444", "#df8180", "#a78bfa",
    "#f59e0b", "#34d399",
  ];
  const getColors = (n) => palette.slice(0, n);

  // Prepare chart data
  const chartData = useMemo(() => {
    if (!totals.breakdown) return {};

    const charts = {};

    // Partner Doughnut Chart
    if (totals.breakdown.by_partner) {
      const partnerLabels = totals.breakdown.by_partner.map(item => `${item.label} (${item.total_loans || 0} loans)`);
      const partnerAmounts = totals.breakdown.by_partner.map(item => item.total_disbursed || 0);
      
      charts.partnerDoughnut = {
        labels: partnerLabels,
        datasets: [
          {
            data: partnerAmounts,
            backgroundColor: getColors(partnerLabels.length),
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
                  const pct = total > 0 ? ((val / total) * 100).toFixed(2) : "0.00";
                  return `${ctx.label}: KES ${formatNumber(val)} (${pct}%)`;
                },
              },
            },
          },
        },
      };
    }

    // Product Pie Chart
    if (totals.breakdown.by_product) {
      const productLabels = totals.breakdown.by_product.map(item => `${item.label} (${item.total_loans || 0} loans)`);
      const productAmounts = totals.breakdown.by_product.map(item => item.total_disbursed || 0);
      
      charts.productPie = {
        labels: productLabels,
        datasets: [
          {
            data: productAmounts,
            backgroundColor: getColors(productLabels.length),
            borderRadius: 10,
          },
        ],
        options: {
          plugins: {
            tooltip: {
              callbacks: {
                label: (ctx) => {
                  const total = productAmounts.reduce((a, b) => a + b, 0);
                  const val = ctx.raw;
                  const pct = total > 0 ? ((val / total) * 100).toFixed(2) : "0.00";
                  return `${ctx.label}: KES ${formatNumber(val)} (${pct}%)`;
                },
              },
            },
          },
        },
      };
    }

    return charts;
  }, [totals.breakdown]);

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
      {itemStatus === 'loading' ? (
        <Skeleton height={expandedChart === key ? 500 : 350} radius="md" />
      ) : (
        <ChartWrapper type={type} data={data} height={expandedChart === key ? 500 : 350} options={opts} />
      )}
    </div>
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header & Filters */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Disbursements Report</h1>
              <p className="text-gray-600 mt-1">Comprehensive overview of your disbursements</p>
            </div>
            <Button color="#a33da1" onClick={exportExcel} loading={isLoadingExcel} leftSection={<IconFileExcel size={18} />} radius="md" variant="filled" className="w-full lg:w-auto mt-2 lg:mt-0">
              Export
            </Button>
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div>
              <TextInput
                label="Phone No"
                placeholder="Search here..."
                radius="md"
                variant="filled"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <TextInput
                label="From"
                type="date"
                radius="md"
                variant="filled"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                
              />
            </div>
            <div>
              <TextInput
                label="To"
                type="date"
                radius="md"
                variant="filled"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                
              />
            </div>

            <div>
              <Select
                label="Partner"
                data={[
                  { value: 'Ledger.ke Ltd', label: 'Ledger.ke Ltd' },
                  { value: 'RMS', label: 'RMS' },
                  { value: 'NAIVAS LIMITED', label: 'NAIVAS LIMITED' },
                  { value: 'JOANTO FARM GATE LIMITED', label: 'JOANTO FARM GATE LIMITED' },
                  { value: 'ACHIEVO LIMITED', label: 'ACHIEVO LIMITED' },
                  { value: 'MONVID INSURANCE AGENCY', label: 'MONVID INSURANCE AGENCY' },
                  { value: 'CLEANSHELF SUPERMARKET', label: 'CLEANSHELF SUPERMARKET' },
                  { value: 'Be ENERGY LIMITED', label: 'Be ENERGY LIMITED' },
                  { value: 'MAJID AL FUTTAIM RETAIL', label: 'MAJID AL FUTTAIM RETAIL' },
                  { value: 'PRIME MATTRESS LIMITED', label: 'PRIME MATTRESS LIMITED' },
                  { value: 'Elevate Test', label: 'Elevate Test' },
                  { value: 'WHATHEPOP COMPANY LIMITED', label: 'WHATHEPOP COMPANY LIMITED' },
                  { value: 'Sobetra Kenya', label: 'Sobetra Kenya' },
                ]}
                placeholder="Select Partner"
                radius="md"
                searchable
                variant="filled"
                clearable
                value={partnerName}
                onChange={setPartnerName}

              />
            </div>

            <div>
              <Select
                label="Department"
                data={[
                  { value: 'GOODNIGHT', label: 'GOODNIGHT' },
                { value: 'STORE', label: 'STORE' },
                { value: 'Be ENERGY LIMITED', label: 'Be ENERGY LIMITED' },
                { value: 'NAIVAS', label: 'NAIVAS' },
                { value: 'HYGIENE', label: 'HYGIENE' },
                { value: 'LOSS CONTROL', label: 'LOSS CONTROL' },
                { value: 'RSD', label: 'RSD' },
                { value: 'MONVID INSURANCE AGENCY', label: 'MONVID INSURANCE AGENCY' },
                { value: 'RETAIL', label: 'RETAIL' },
                { value: 'WEST KENYA', label: 'WEST KENYA' },
                { value: 'Ledger.ke Ltd', label: 'Ledger.ke Ltd' },
                { value: 'Admin & Mngt', label: 'Admin & Mngt' },
                { value: 'TIMSALES', label: 'TIMSALES' },
                  
                ]}
                placeholder="Select Department"
                radius="md"
                variant="filled"
                clearable
                searchable
                value={department}
                onChange={setDepartment}

              />
            </div>
            <div>
              <Select
                label="Channel"
                data={[
                  { value: 'M-pesa', label: 'M-pesa' },
                  { value: 'Bank', label: 'Bank' },
                ]}
                placeholder="Select Channel"
                radius="md"
                variant="filled"
                clearable
                value={channel}
                onChange={setChannel}

              />
            </div>
            <div>
              <Select
                label="Product"
                data={[
                  { value: 'Invoice Discounting', label: 'Invoice Discounting' },
                  { value: 'Salary Advance', label: 'Salary Advance' },
                  { value: 'Business Advance', label: 'Business Advance' },
                  { value: 'Revolving Fund', label: 'Revolving Fund' },
                  { value: 'Logbook Loan', label: 'Logbook Loan' },
                ]}
                placeholder="Select Product"
                radius="md"
                variant="filled"
                clearable
                value={product}
                onChange={setProduct}
                
              />
            </div>
            <div className="flex items-end">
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

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {renderStatCard(
            "total_disbursed",
            "Total Disbursed",
            `KES ${formatNumber(items?.message?.total_mpesa_disbursable + items?.message?.total_bank_disbursable || 0)}`,
            `From ${formatNumber(items?.message?.total_mpesa_loans + items?.message?.total_bank_loans || 0)} total loans`,
            "green",
            <IconMoneybag size={24} />
          )}
          {renderStatCard(
            "total_payable",
            "Total M-Pesa",
            `KES ${formatNumber(items?.message?.total_mpesa_disbursable || 0)}`,
            `From ${formatNumber(items?.message?.total_mpesa_loans || 0)} Loans`,
            "blue",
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
            "total_principal",
            "Total Bank",
            `KES ${formatNumber(items?.message?.total_bank_disbursable || 0)}`,
            `From ${formatNumber(items?.message?.total_bank_loans || 0)} Loans`,
            "purple",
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
            "average_loan",
            "Total Loans",
            `${formatNumber(items?.message?.meta?.total_records || 0)}`,
            `For the given duration`,
            "orange",
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          )}
        </div>

        {/* Breakdown Stats */}
        {totals.breakdown && Object.keys(totals.breakdown).length > 0 && (
          <div className="space-y-6">
            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Partner Doughnut Chart */}
              {chartData.partnerDoughnut && renderChart(
                "partnerDoughnut", 
                "doughnut", 
                chartData.partnerDoughnut, 
                "Disbursements by Partner", 
                chartData.partnerDoughnut.options
              )}
              
              {/* Product Pie Chart */}
              {chartData.productPie && renderChart(
                "productPie", 
                "pie", 
                chartData.productPie, 
                "Disbursements by Product", 
                chartData.productPie.options
              )}
            </div>
          </div>
        )}


        {/* Report Table */}
        <div className="grid grid-cols-1 lg:grid-cols-1 bg-white rounded-xl shadow-md  p-4">
          <div className="overflow-x-auto scrollbar-hide touch-auto">
            <table className="w-full text-sm text-left text-gray-700">
              <thead className="bg-gray-50 text-xs rounded-xl uppercase text-gray-500 border-b">
                <tr>
                  {headers.map((head) => (
                    <th key={head} className="px-4 py-2">{head}</th>
                  ))}
                </tr>
              </thead>
             <tbody>
                {itemStatus === 'loading' ? (
                  Array.from({ length: 10 }).map((_, i) => (
                    <tr key={i} className="border-b">
                      {headers.map((_, idx) => (
                        <td key={idx} className="px-4 py-2">
                          <Skeleton height={16} />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : items?.message?.disbursements?.length > 0 ? (
                  items.message.disbursements.map((item) => (
                    <tr key={Math.random()} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-2 font-medium">{item.loan_id}</td>
                      <td className="px-4 py-2 font-medium">{item.customer_name}</td>
                      <td className="px-4 py-2">{item.customer_phone ?? '-'}</td>
                      <td className="px-4 py-2">{item.customer_email ?? '-'}</td>
                      <td className="px-4 py-2">{item.employee_payroll ?? '-'}</td>
                      <td className="px-4 py-2">{item.partner_name ?? '-'}</td>
                      <td className="px-4 py-2">{item.department ?? '-'}</td>
                      <td className="px-4 py-2">{item.loan_date ?? '-'}</td>
                      <td className="px-4 py-2">{item.disbursement_date ?? '-'}</td>
                      <td className="px-4 py-2">KES {formatNumber(item.principle ?? 0)}</td>
                      <td className="px-4 py-2">KES {formatNumber(item.total_disbursed_amount ?? 0)}</td>
                      <td className="px-4 py-2">KES {formatNumber(item.total_payable_amount ?? 0)}</td>
                      <td className="px-4 py-2">{item.payment_method ?? '-'}</td>
                      <td className="px-4 py-2">{item.disbursement_method ?? '-'}</td>
                      <td className="px-4 py-2">{item.loan_type ?? '-'}</td>
                      <td className="px-4 py-2">{item.payment_reference ?? '-'}</td>
                      <td className="px-4 py-2">
                        <Badge fullWidth color="green">
                          Success
                        </Badge>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={headers.length} className="text-center py-10">
                      <div className="flex flex-col items-center justify-center text-gray-500">
                        <IconFolderOpen size={58} />
                        <p className="mt-2 text-sm">No Records Found</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>
          <div className="mt-4">
            <Pagination
              page={page}
              pageSize={pageSize}
              totalItems={items?.message?.meta?.total_records}
              onPageChange={setPage}
              onPageSizeChange={handlePageSizeChange}
            />
          </div>
        </div>



      </div>
    </DashboardLayout>
  );
}
