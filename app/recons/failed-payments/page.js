"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { Badge, Button, Select, TextInput, Skeleton } from "@mantine/core";
import { IconBox, IconFileExcel, IconFolderOpen, IconMoneybag, IconClock } from "@tabler/icons-react";
import { useEffect, useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { useSession } from "next-auth/react";
import store from "@/store/store";
import { formatNumber, getDateFilterFrom, getDateFilterTo } from "@/lib/shared/data-formatters";
import { getFailedPayments } from "@/store/reports/reports-slice";
import Pagination from "@/components/layout/pagination";
import { showNotification } from "@mantine/notifications";
import StatCard from "@/components/ui/stat-card";
import ReconcileFailedPaymentModal from "@/components/loan/reconcile-failed-payment-modal";

export default function FailedPaymentsReport() {
  const { data: session, status } = useSession();
  const [startDate, setStartDate] = useState(getDateFilterFrom());
  const [endDate, setEndDate] = useState(getDateFilterTo());
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isLoadingExcel, setIsLoadingExcel] = useState(false);
  const [isApplyingFilters, setIsApplyingFilters] = useState(false);


  const itemStatus = useSelector((state) => state.report.getFailedPaymentsStatus);
  const items = useSelector((state) => state.report.getFailedPayments);

  const loading = itemStatus === "loading" || !items?.message;

  const renderStatCard = (key, title, value, change, color, icon) =>
    itemStatus === "loading" ? (
      <div key={key} className="bg-white rounded-xl p-4 shadow-sm space-y-4">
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
      <StatCard key={key} title={title} value={value} change={change} changeType="positive" color={color} icon={icon} />
    );

  // Apply filters function
  const applyFilters = async () => {
    setIsApplyingFilters(true);
    const params = { 
      accessToken: session.user.session_id, 
      page,
      page_size: pageSize
    };
    if (startDate) params.startDate = new Date(startDate).toISOString().split('T')[0];
    if (endDate) params.endDate = new Date(endDate).toISOString().split('T')[0];

    await store.dispatch(getFailedPayments(params));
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
      params.append("download", true);

      const urlPath = `/partner_lending.services.reports.invoiced_failed_payments.failed_invoiced_loan_payments?${params.toString()}`;
      const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);
      if (!response.ok) throw new Error();

      const blob = await response.blob();
      const cd = response.headers.get("content-disposition");
      let filename = "Invoices Report.xlsx";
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
    'Invoice ID', 'Outstanding Amount', 'Grand Total', 'Schedule Paid', 'Payment ID', 'Payment Date', 'Actual Paid', 'Payment Method', 'Payment Reference', 'Recorded By', 'Schedule Detail ID', 'Schedule Status', 'Loan ID', 'Repayment Status', 'Customer', 'Email', 'Actions'
  ], []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header & Filters */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Failed Payments Report</h1>
              <p className="text-gray-600 mt-1">Comprehensive overview of your failed payments</p>
            </div>
            <Button color="#a33da1" onClick={exportExcel} loading={isLoadingExcel} leftSection={<IconFileExcel size={18} />} radius="md" variant="filled" className="w-full lg:w-auto mt-2 lg:mt-0">
              Export
            </Button>
          </div>
          {/* <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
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
          </div> */}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {renderStatCard(
            "schedule_paid",
            "Total Schedule Paid",
            `KES ${formatNumber(items?.message?.summary?.total_schedule_paid_amount || 0)}`,
            `From ${formatNumber(items?.message?.summary?.total_schedules || 0)} schedules`,
            "green",
            <IconMoneybag size={24} />
          )}
          {renderStatCard(
            "actual_repaid",
            "Total Actual Repaid",
            `KES ${formatNumber(items?.message?.summary?.total_actual_repaid_amount || 0)}`,
            `From ${formatNumber(items?.message?.summary?.total_loan_payments || 0)} payments`,
            "blue",
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          )}
          {renderStatCard(
            "total_loans",
            "Total Loans",
            `${formatNumber(items?.message?.summary?.total_loans || 0)}`,
            `Unique loan records`,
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
            "variance",
            "Payment Variance",
            `KES ${formatNumber((items?.message?.summary?.total_actual_repaid_amount || 0) - (items?.message?.summary?.total_schedule_paid_amount || 0))}`,
            `Actual vs Scheduled difference`,
            (items?.message?.summary?.total_actual_repaid_amount || 0) >= (items?.message?.summary?.total_schedule_paid_amount || 0) ? "green" : "red",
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
                ) : items?.message?.data?.length > 0 ? (
                  items.message.data.map((item, index) => (
                    <tr key={`${item.sales_invoice_id}-${index}`} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-2 font-medium">{item.sales_invoice_id}</td>
                      <td className="px-4 py-2">KES {formatNumber(item.outstanding_amount)}</td>
                      <td className="px-4 py-2">KES {formatNumber(item.grand_total)}</td>
                      <td className="px-4 py-2">KES {formatNumber(item.schedule_paid_amount)}</td>
                      <td className="px-4 py-2">{item.loan_payment_id}</td>
                      <td className="px-4 py-2">{item.loan_payment_date ?? '-'}</td>
                      <td className="px-4 py-2">KES {formatNumber(item.actual_paid_amount)}</td>
                      <td className="px-4 py-2">{item.payment_method ?? '-'}</td>
                      <td className="px-4 py-2">{item.payment_reference ?? '-'}</td>
                      <td className="px-4 py-2">{item.recorded_by ?? '-'}</td>
                      <td className="px-4 py-2">{item.schedule_detail_id ?? '-'}</td>
                      <td className="px-4 py-2">
                        <Badge fullWidth color={item.schedule_status === 'Invoiced' ? 'blue' : 'gray'} variant="filled">
                          {item.schedule_status}
                        </Badge>
                      </td>
                      <td className="px-4 py-2">{item.loan_id}</td>
                      <td className="px-4 py-2">
                        <Badge fullWidth color={
                          item.loan_repayment_status === 'Paid' ? 'green' :
                          item.loan_repayment_status === 'Partly Paid' ? 'orange' :
                          'red'
                        }>
                          {item.loan_repayment_status}
                        </Badge>
                      </td>
                      <td className="px-4 py-2">{item.customer_name ?? '-'}</td>
                      <td className="px-4 py-2">{item.customer_email ?? '-'}</td>
                      <td className="px-4 py-2">
                        <ReconcileFailedPaymentModal item={item} />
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
              totalItems={items?.message?.summary?.total_schedules || 0}
              onPageChange={setPage}
              onPageSizeChange={handlePageSizeChange}
            />
          </div>
        </div>



      </div>
    </DashboardLayout>
  );
}
