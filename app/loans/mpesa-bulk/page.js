"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import StatCard from "@/components/ui/stat-card"
import ChartWrapper from "@/components/charts/chart-wrapper"
import { IconCircleCheck } from "@tabler/icons-react"
import { Badge, Button, Select, TextInput, Skeleton } from "@mantine/core";
import { IconBox, IconFileExcel, IconFolderOpen, IconEye } from "@tabler/icons-react";
import { useSession } from "next-auth/react"
import { useEffect, useState, useMemo } from "react";
import { useSelector } from "react-redux"
import { formatNumber, getDateFilterFrom, getDateFilterTo, formatDate } from "@/lib/shared/data-formatters";
import Pagination from "@/components/layout/pagination";
import { showNotification } from "@mantine/notifications";
import Link from "next/link";
import store from "@/store/store";
import { getLoanList } from "@/store/loan/loanSlice";
import { getPaymentList } from "@/store/payment/paymentSlice";
import MpesaBulkModal from "@/components/loan/mpesa-bulk-modal";

export default function MpesaBulkPage() {
  const { data: session, status } = useSession();
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState(getDateFilterFrom());
  const [endDate, setEndDate] = useState(getDateFilterTo());
  const [page, setPage] = useState(1);
  const [product, setProduct] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [isLoadingExcel, setIsLoadingExcel] = useState(false);
  const [partnerName, setPartnerName] = useState(null);
  const [department, setDepartment] = useState(null);
  const [isApplyingFilters, setIsApplyingFilters] = useState(false);
  const [loanId, setLoanId] = useState("");

  // Function to get workflow state color
  const getWorkflowStateColor = (state) => {
    switch (state) {
      case 'Approved':
        return 'green';
      case 'Rejected':
        return 'red';
      case 'Pending':
        return 'yellow';
      case 'Pending Amendment':
        return 'orange';
      case 'Pending Credit HOD Approval':
        return 'blue';
      case 'Pending Director Approval':
        return 'purple';
      case 'Pending Finance HOD Approval':
        return 'cyan';
      case 'Pending Offer Acceptance':
        return 'teal';
      case 'Pending Partner Accounts Approval':
        return 'indigo';
      case 'Pending Partner HR Approval':
        return 'pink';
      case 'Request Amendment':
        return 'orange';
      default:
        return 'gray';
    }
  };

  // Function to get payment status color
  const getPaymentStatusColor = (status) => {
    if (!status) return 'gray';
    
    switch (status.toString()) {
      case '200':
      case '700':
        return 'green';
      case '500':
      case '400':
        return 'red';
      case '100':
        return 'yellow';
      default:
        return 'gray';
    }
  };

  // Function to get transaction status color
  const getTransactionStatusColor = (status) => {
    if (!status) return 'gray';
    
    switch (status.toLowerCase()) {
      case 'success':
        return 'green';
      case 'failed':
      case 'error':
        return 'red';
      case 'pending':
        return 'yellow';
      default:
        return 'gray';
    }
  };


  const itemStatus = useSelector((state) => state.payment.getPaymentListStatus);
  const items = useSelector((state) => state.payment.getPaymentList);

  // Use API data directly
  const displayItems = items;

  // Apply filters function
  const applyFilters = async () => {
    setIsApplyingFilters(true);
    const params = { accessToken: session.user.session_id, page };
    // Add other parameters based on the file content
    await store.dispatch(getReportData(params));
    setIsApplyingFilters(false);
  };

  // Prepare query params
  useEffect(() => {
    if (!session || status !== "authenticated") return;
    applyFilters();
  }, [session, status, page]);





  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header & Filters */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Mpesa Bulk</h1>
              <p className="text-gray-600 mt-1">Comprehensive overview of all Mpesa Bulk transactions</p>
            </div>
            {/* <Button color="#a33da1" onClick={exportExcel} loading={isLoadingExcel} leftSection={<IconFileExcel size={18} />} radius="md" variant="filled" className="w-full lg:w-auto mt-2 lg:mt-0">
              Export
            </Button> */}
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
            <div>
              <TextInput
                label="Phone No"
                placeholder="Search here..."
                radius="md"
                variant="filled"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            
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
            </div></div>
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
            {/* <div>
                        <Select
                          label="Status"
                          data={[
                            { value: 'Paid', label: 'Paid' },
                            { value: 'Unpaid', label: 'Unpaid' },
                            { value: 'Partly Paid', label: 'Partly Paid' },
                          ]}
                          placeholder="Select Payment Status"
                          radius="md"
                          variant="filled"
                          clearable
                          value={paymentStatus}
                          onChange={setPaymentStatus}
                          
                        />
                      </div> */}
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
            
          </div>
        </div>



        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Disbursements"
            value={displayItems?.message?.total_records || 0}
            change="Total payments"
            changeType="positive"
            color="blue"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            }
          />
          <StatCard
            title="Disbursed Amount"
            value={`KES ${formatNumber(displayItems?.message?.summary?.total_disbursed_amount) || 0}`}
            change={`From ${displayItems?.message?.summary?.total_disbursed_count || 0} Disbursements`}
            changeType="positive"
            color="green"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                />
              </svg>
            }
          />
          <StatCard
            title="Failed Amount"
            value={`KES ${formatNumber(displayItems?.message?.summary?.failed_amount || 0) || 0}`}
            change="Failed disbursed amount"
            changeType="positive"
            color="red"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            }
          />
          <StatCard
            title="Pending Amount"
            value={`KES ${formatNumber(displayItems?.message?.summary?.pending_amount || 0) || 0}`}
            change="Total Pending amount"
            changeType="positive"
            color="orange"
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
        </div>

        {/* Loans Table */}
        <div className="grid grid-cols-1 lg:grid-cols-1 bg-white rounded-xl shadow-md p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900">Mpesa Bulk Transactions</h3>
            <MpesaBulkModal />
          </div>

          <div className="relative">
            <div className="overflow-x-auto scrollbar-hide touch-auto">
              <table className="w-full text-sm text-left text-gray-700">
                <thead className="bg-gray-50 text-xs rounded-xl uppercase text-gray-500 border-b">
                  <tr>
                    <th className="px-4 py-2">Transaction ID</th>
                    <th className="px-4 py-2">Payment Reference</th>
                    <th className="px-4 py-2">Customer Name</th>
                    <th className="px-4 py-2">Phone Number</th>
                    <th className="px-4 py-2">Loan ID</th>
                    <th className="px-4 py-2">Amount</th>
                    <th className="px-4 py-2">Payment Status</th>
                    <th className="px-4 py-2">Payment Description</th>
                    <th className="px-4 py-2">Service Provider</th>
                    <th className="px-4 py-2">Payment Method</th>
                    <th className="px-4 py-2">Transaction Type</th>
                    <th className="px-4 py-2">Transaction Status</th>
                    <th className="px-4 py-2">Transaction Time</th>
                    <th className="px-4 py-2">Flag</th>
                    <th className="lg:sticky lg:right-0 lg:z-10 lg:bg-gray-50 px-4 py-2 lg:border-l lg:shadow-sm text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {itemStatus === 'loading' ? (
                    Array.from({ length: 10 }).map((_, i) => (
                      <tr key={i} className="border-b">
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="lg:sticky lg:right-0 lg:z-10 lg:bg-white px-4 py-2 lg:border-l lg:shadow-sm text-right">
                          <div className="flex items-center gap-2">
                            <Skeleton height={24} width={60} />
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : displayItems?.message?.data?.length > 0 ? (
                    displayItems.message.data.map((transaction, index) => (
                      <tr key={transaction.source_transaction_id || transaction.payment_reference || index} className="border-b hover:bg-gray-50">
                        <td className="px-4 py-2 font-medium">{transaction.source_transaction_id || '-'}</td>
                        <td className="px-4 py-2">{transaction.payment_reference || '-'}</td>
                        <td className="px-4 py-2 font-medium">{transaction.customer_name || '-'}</td>
                        <td className="px-4 py-2">{transaction.msisdn || '-'}</td>
                        <td className="px-4 py-2">{transaction.loan_id || '-'}</td>
                        <td className="px-4 py-2">KES {formatNumber(transaction.amount || 0)}</td>
                        <td className="px-4 py-2">
                          <Badge 
                            color={getPaymentStatusColor(transaction.payment_status)} 
                            variant="filled"
                            size="sm"
                            fullWidth
                          >
                            {transaction.payment_status_description || transaction.payment_status || '-'}
                          </Badge>
                        </td>
                        <td className="px-4 py-2 max-w-xs truncate" title={transaction.payment_remarks}>
                          {transaction.payment_remarks || '-'}
                        </td>
                        <td className="px-4 py-2">{transaction.service_provider || '-'}</td>
                        <td className="px-4 py-2">
                          <Badge 
                            color="blue" 
                            variant="light"
                            size="sm"
                          >
                            {transaction.destination_payment_method || '-'}
                          </Badge>
                        </td>
                        <td className="px-4 py-2">{transaction.transaction_type || '-'}</td>
                        <td className="px-4 py-2">
                          <Badge 
                            color={getTransactionStatusColor(transaction.transaction_status)} 
                            variant="filled"
                            size="sm"
                          >
                            {transaction.transaction_status || '-'}
                          </Badge>
                        </td>
                        <td className="px-4 py-2">{transaction.transaction_timestamp ? formatDate(transaction.transaction_timestamp) : '-'}</td>
                        <td className="px-4 py-2">
                          <Badge 
                            color={transaction.flag === 'Bulk' ? 'blue' : 'gray'} 
                            variant="light"
                            size="sm"
                          >
                            {transaction.flag || '-'}
                          </Badge>
                        </td>
                        <td className="lg:sticky text-right lg:right-0 lg:z-10 lg:bg-white px-4 py-2 lg:border-l lg:shadow-sm hover:bg-gray-50 lg:hover:bg-gray-50">
                          <div className="flex items-center gap-2">
                            <Link href={`/loans/mpesa-bulk/${transaction.source_transaction_id || transaction.payment_reference || index}`}>
                              <Button leftSection={<IconEye size={18} />} size="xs" radius="md" variant="filled" color="#a33da1">View</Button>
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={15} className="text-center py-10">
                        <div className="flex flex-col items-center justify-center text-gray-500">
                          <IconFolderOpen size={58} />
                          <p className="mt-2 text-sm">No Transactions Found</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4">
            <Pagination
              page={page}
              pageSize={displayItems?.message?.page_size}
              totalItems={displayItems?.message?.total_records}
              onPageChange={setPage}
            />
          </div>
        </div>


      </div>
    </DashboardLayout>
  )
}
