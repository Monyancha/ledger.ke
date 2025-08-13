"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { Badge, Button, Select, TextInput, Skeleton } from "@mantine/core";
import { IconBox, IconFileExcel, IconFolderOpen, IconMoneybag, IconClock } from "@tabler/icons-react";
import { useEffect, useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { useSession } from "next-auth/react";
import store from "@/store/store";
import { formatNumber, getDateFilterFrom, getDateFilterTo } from "@/lib/shared/data-formatters";
import { getInvoices } from "@/store/reports/reports-slice";
import Pagination from "@/components/layout/pagination";
import { showNotification } from "@mantine/notifications";
import StatCard from "@/components/ui/stat-card";

export default function InvoicesReport() {
  const { data: session, status } = useSession();
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState(getDateFilterFrom());
  const [endDate, setEndDate] = useState(getDateFilterTo());
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [product, setProduct] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [isLoadingExcel, setIsLoadingExcel] = useState(false);
  const [partnerName, setPartnerName] = useState(null);
  const [department, setDepartment] = useState(null);
  const [isApplyingFilters, setIsApplyingFilters] = useState(false);
  const [workflowState, setWorkflowState] = useState(null);
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [grnNumber, setGrnNumber] = useState("");
  const [lpoNumber, setLpoNumber] = useState("");
  const [loanId, setLoanId] = useState("");


  const itemStatus = useSelector((state) => state.report.getInvoicesStatus);
  const items = useSelector((state) => state.report.getInvoices);

  const loading = itemStatus === "loading" || !items?.message;

  // Calculate summary stats - recalculate when items change
  const totalRecords = useMemo(() => items?.message?.meta?.total_records || 0, [items]);
  const totalInvoiceAmount = useMemo(() => 
    items?.message?.records?.reduce((sum, record) => sum + (record.invoice_amount || 0), 0) || 0, 
    [items?.message?.records]
  );
  const totalPaidAmount = useMemo(() => 
    items?.message?.records?.reduce((sum, record) => sum + (record.paid_amount || 0), 0) || 0, 
    [items?.message?.records]
  );
  const totalOutstandingAmount = useMemo(() => 
    items?.message?.records?.reduce((sum, record) => sum + ((record.invoice_amount || 0) - (record.paid_amount || 0)), 0) || 0, 
    [items?.message?.records]
  );
  const uniqueLoans = useMemo(() => {
    const loanIds = new Set(items?.message?.records?.map(record => record.loan_id) || []);
    return loanIds.size;
  }, [items?.message?.records]);
  const avgInvoiceAmount = useMemo(() => 
    items?.message?.records?.length > 0 
      ? (totalInvoiceAmount / items?.message?.records?.length).toFixed(0)
      : 0, 
    [totalInvoiceAmount, items?.message?.records]
  );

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
      page_size: pageSize,
      filter: searchTerm,
      product, 
      partnerName, 
      department,
      workflow_state: workflowState,
      invoice_number: invoiceNumber,
      grn_number: grnNumber,
      lpo_number: lpoNumber,
      loan_id: loanId
    };
    if (startDate) params.startDate = new Date(startDate).toISOString().split('T')[0];
    if (endDate) params.endDate = new Date(endDate).toISOString().split('T')[0];

    await store.dispatch(getInvoices(params));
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
      if (loanId) params.append("loan", loanId);
      if (workflowState) params.append("workflow_state", workflowState);
      if (invoiceNumber) params.append("invoice_number", invoiceNumber);
      if (grnNumber) params.append("grn_number", grnNumber);
      if (lpoNumber) params.append("lpo_number", lpoNumber);
      if (partnerName) params.append("partner_name", partnerName);
      if (department) params.append("department", department);
      params.append("download", true);

      const urlPath = `/partner_lending.services.reports.idf_invoices_report.loan_invoice_report_api?${params.toString()}`;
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
    'Loan ID', 'Customer', 'Phone', 'Email', 'Business Reg', 'Invoice Number', 'Date Received', 'Invoice Amount', 'Invoice Branch', 'Due Date', 'Paid Amount', 'Outstanding', 'GRN Number', 'Delivery Note', 'LPO Number', 'Workflow State', 'Approval Status'
  ], []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header & Filters */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Invoices Report</h1>
              <p className="text-gray-600 mt-1">Comprehensive overview of your invoice financing portfolio</p>
            </div>
            <Button color="#a33da1" onClick={exportExcel} loading={isLoadingExcel} leftSection={<IconFileExcel size={18} />} radius="md" variant="filled" className="w-full lg:w-auto mt-2 lg:mt-0">
              Export
            </Button>
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div>
              <TextInput
                label="Search Customer"
                placeholder="Search by phone..."
                radius="md"
                variant="filled"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            
           
            
            </div>
            <div>
              <TextInput
                label="Loan ID"
                placeholder="Enter loan id..."
                radius="md"
                variant="filled"
                value={loanId}
                onChange={(e) => setLoanId(e.target.value)}
              />
            </div>
            <div>
              <TextInput
                label="Invoice Number"
                placeholder="Enter invoice number..."
                radius="md"
                variant="filled"
                value={invoiceNumber}
                onChange={(e) => setInvoiceNumber(e.target.value)}
              />
            </div>
            <div>
              <TextInput
                label="GRN Number"
                placeholder="Enter GRN number..."
                radius="md"
                variant="filled"
                value={grnNumber}
                onChange={(e) => setGrnNumber(e.target.value)}
              />
            </div>
            <div>
              <TextInput
                label="LPO Number"
                placeholder="Enter LPO number..."
                radius="md"
                variant="filled"
                value={lpoNumber}
                onChange={(e) => setLpoNumber(e.target.value)}
              />
            </div>
            {/* <div>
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
            </div> */}
            <div>
              <Select
                label="Workflow State"
                data={[
                  { value: 'Active Loans', label: 'Active Loans' },
                  { value: 'Requests', label: 'Requests' },
                ]}
                placeholder="Select State"
                radius="md"
                variant="filled"
                clearable
                value={workflowState}
                onChange={setWorkflowState}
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
            
            {/* <div>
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
            </div> */}
            {/* <div>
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
            </div> */}
            {/* <div>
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
            </div> */}
          </div>
        </div>

       

        {/* Trend Analysis */}
        {items?.message?.trend && (
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Monthly Trend Analysis</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {items.message.trend.labels.map((label, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{label}</p>
                      <p className="text-2xl font-bold text-gray-900">KES {formatNumber(items.message.trend.amounts[index])}</p>
                      <p className="text-sm text-gray-500">{items.message.trend.counts[index]} Records</p>
                    </div>
                    <IconClock size={32} className="text-green-500" />
                  </div>
                </div>
              ))}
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
                ) : items?.message?.records?.length > 0 ? (
                  items.message.records.map((item, index) => (
                    <tr key={`${item.loan_id}-${item.invoice_number}-${index}`} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-2 font-medium">{item.loan_id}</td>
                      <td className="px-4 py-2 font-medium">{item.customer_name}</td>
                      <td className="px-4 py-2">{item.customer_phone ?? '-'}</td>
                      <td className="px-4 py-2">{item.customer_email ?? '-'}</td>
                      <td className="px-4 py-2">{item.business_registration ?? '-'}</td>
                      <td className="px-4 py-2">{item.invoice_number ?? '-'}</td>
                      <td className="px-4 py-2">{item.date_received ?? '-'}</td>
                      <td className="px-4 py-2">KES {formatNumber(item.invoice_amount)}</td>
                      <td className="px-4 py-2">{item.invoice_branch ?? '-'}</td>
                      <td className="px-4 py-2">{item.due_date ?? '-'}</td>
                      <td className="px-4 py-2">KES {formatNumber(item.paid_amount)}</td>
                      <td className="px-4 py-2">KES {formatNumber((item.invoice_amount || 0) - (item.paid_amount || 0))}</td>
                      <td className="px-4 py-2">{item.grn_number ?? '-'}</td>
                      <td className="px-4 py-2">{item.delivery_note_number ?? '-'}</td>
                      <td className="px-4 py-2">{item.lpo_number ?? '-'}</td>
                      <td className="px-4 py-2">
                        <Badge fullWidth color={item.workflow_state === 'Approved' ? 'green' : item.workflow_state === 'Pending' ? 'yellow' : 'red'} variant="filled">
                          {item.workflow_state}
                        </Badge>
                      </td>
                      <td className="px-4 py-2">
                        <Badge fullWidth color={item.approval_status === 'Approved' ? 'green' : item.approval_status === 'Pending' ? 'yellow' : 'red'} variant="filled">
                          {item.approval_status}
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
