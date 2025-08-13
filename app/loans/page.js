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
import { formatNumber, getDateFilterFrom, getDateFilterTo } from "@/lib/shared/data-formatters";
import Pagination from "@/components/layout/pagination";
import { showNotification } from "@mantine/notifications";
import Link from "next/link";
import store from "@/store/store";
import { getLoanList } from "@/store/loan/loanSlice";
import ApproveModal from "@/components/loan/approve-modal";
import AmendModal from "@/components/loan/amend-modal";
import RejectModal from "@/components/loan/reject-modal";
import BulkApproveModal from "@/components/loan/bulk-approval";

export default function LoansPage() {
  const { data: session, status } = useSession();
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState(() => {
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
    return oneMonthAgo.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState(getDateFilterTo());
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [product, setProduct] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [isLoadingExcel, setIsLoadingExcel] = useState(false);
  const [partnerName, setPartnerName] = useState(null);
  const [department, setDepartment] = useState(null);
  const [loanId, setLoanId] = useState("");
  const [isApplyingFilters, setIsApplyingFilters] = useState(false);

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
      case 'Pending CEO Approval':
        return 'pink';
      default:
        return 'gray';
    }
  };

  // State for real-time countdown
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every second for real-time countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Function to calculate TAT and get appropriate color
  const getTATInfo = (creationDate) => {
    if (!creationDate) return { tat: 'N/A', color: 'gray' };
    
    const now = currentTime;
    const created = new Date(creationDate);
    const diffInMs = now - created;
    
    if (diffInMs < 0) return { tat: 'N/A', color: 'gray' };
    
    const days = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffInMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diffInMs % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diffInMs % (1000 * 60)) / 1000);
    
    let tatText = '';
    let color = 'gray';
    
    // Format the countdown text
    if (days > 0) {
      tatText = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    } else if (hours > 0) {
      tatText = `${hours}h ${minutes}m ${seconds}s`;
    } else if (minutes > 0) {
      tatText = `${minutes}m ${seconds}s`;
    } else {
      tatText = `${seconds}s`;
    }
    
    // Determine color based on total time elapsed
    const totalDays = diffInMs / (1000 * 60 * 60 * 24);
    if (totalDays < 1) {
      color = 'green';
    } else if (totalDays >= 1 && totalDays <= 2) {
      color = 'orange';
    } else {
      color = 'red';
    }
    
    return { tat: tatText, color };
  };


  const itemStatus = useSelector((state) => state.loan.getLoanListStatus);
  const items = useSelector((state) => state.loan.getLoanList);

  // Apply filters function
  const applyFilters = async () => {
    setIsApplyingFilters(true);
    const params = { 
      accessToken: session.user.session_id, 
      page, 
      page_size: pageSize,
      filter: searchTerm, 
      product, 
      status: paymentStatus, 
      partnerName, 
      department 
    };
    if (startDate) params.startDate = new Date(startDate).toISOString().split('T')[0];
    if (endDate) params.endDate = new Date(endDate).toISOString().split('T')[0];

    await store.dispatch(getLoanList(params));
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





  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header & Filters */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Loan Requests</h1>
              <p className="text-gray-600 mt-1">Comprehensive overview of all loan requests</p>
            </div>
            {/* <Button color="#a33da1" onClick={exportExcel} loading={isLoadingExcel} leftSection={<IconFileExcel size={18} />} radius="md" variant="filled" className="w-full lg:w-auto mt-2 lg:mt-0">
              Export
            </Button> */}
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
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
            {(session?.user?.role !== 'Partner HR' && session?.user?.role !== 'Partner Accounts') && (
                        <>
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
            </>
                      )}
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



        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Loans"
            value={items?.message?.meta?.total_loans || 0}
            change="Total loans"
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
            title="Disbursable Amount"
            value={`KES ${formatNumber(items?.message?.total_disbursed) || 0}`}
            change={`From ${items?.message?.meta?.total_loans || 0} Loans`}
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
            title="M-Pesa Amount"
            value={`KES ${formatNumber(items?.message?.mpesa_total || 0) || 0}`}
            change="M-Pesa amount"
            changeType="positive"
            color="orange"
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
            title="Bank Amount"
            value={`KES ${formatNumber(items?.message?.bank_total || 0) || 0}`}
            change="Bank amount"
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
        </div>

        {/* Loans Table */}
        <div className="grid grid-cols-1 lg:grid-cols-1 bg-white rounded-xl shadow-md p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900">Loans List</h3>
              {(session?.user?.role == 'Director' || session?.user?.role == 'Administrator' || session?.user?.role == 'CEO') && (
                  // Bulk Approval Modal for Director
                  <BulkApproveModal total={items?.message?.meta?.total_loans} bankTotal={items?.message?.bank_total} mpesaTotal={items?.message?.mpesa_total} disbursable={items?.message?.total_disbursed} />
              )}
            </div>

          <div className="relative">
            <div className="overflow-x-auto scrollbar-hide touch-auto">
              <table className="w-full text-sm text-left text-gray-700">
                <thead className="bg-gray-50 text-xs rounded-xl uppercase text-gray-500 border-b">
                  <tr>
                    <th className="px-4 py-2">#Loan ID</th>
                    <th className="px-4 py-2">Customer</th>
                    {/* Company */}
                    <th className="px-4 py-2">Company</th>
                    <th className="px-4 py-2">Phone</th>
                    <th className="px-4 py-2">TAT</th>
                    {session?.user?.role == 'Administrator' && (
                      <th className="px-4 py-2">Status</th>
                    )}
                    <th className="px-4 py-2">Disbursement Method</th>
                    <th className="px-4 py-2">Loan Amount</th>
                    <th className="px-4 py-2">Disbursible Amount</th>
                    <th className="px-4 py-2">Total Payable</th>
                    <th className="px-4 py-2">Total Interest</th>
                    <th className="px-4 py-2">Total Principal</th>
                    {/* <th className="px-4 py-2">Email</th> */}
                    {/* <th className="px-4 py-2">ID Number</th> */}
                    {/* <th className="px-4 py-2">Age</th> */}
                    <th className="px-4 py-2">Partner</th>
                    {/* <th className="px-4 py-2">Department</th>
                    <th className="px-4 py-2">Payroll</th> */}
                    <th className="px-4 py-2">Product</th>
                    <th className="px-4 py-2">Loan Term</th>
                    <th className="px-4 py-2">Loan Date</th>
                    <th className="px-4 py-2">Interest Rate</th>
                    <th className="px-4 py-2">Customer Type</th>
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
                        {/* <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td> */}
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        {/* <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td> */}
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="px-4 py-2"><Skeleton height={16} /></td>
                        <td className="lg:sticky lg:right-0 lg:z-10 lg:bg-white px-4 py-2 lg:border-l lg:shadow-sm text-right">
                          <div className="flex items-center gap-2">
                            {/* <Skeleton height={24} width={60} />
                            <Skeleton height={24} width={60} />
                            <Skeleton height={24} width={60} /> */}
                            <Skeleton height={24} width={60} />
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : items?.message?.loans?.length > 0 ? (
                    items.message.loans.map((loan) => (
                      <tr key={loan.loan_id} className="border-b hover:bg-gray-50">
                        <td className="px-4 py-2 font-medium">{loan.loan_id}</td>
                        <td className="px-4 py-2 font-medium">{loan.customer_name}</td>
                        <td className="px-4 py-2">{loan.company ?? '-'}</td>
                        <td className="px-4 py-2">{loan.customer_phone}</td>
                        <td className="px-4 py-2">
                          {(() => {
                            const tatInfo = getTATInfo(loan.created_at || loan.loan_date);
                            return (
                              <Badge 
                                color={tatInfo.color} 
                                variant="filled"
                                size="sm"
                                fullWidth
                              >
                                {tatInfo.tat}
                              </Badge>
                            );
                          })()}
                        </td>
                        {session?.user?.role == 'Administrator' && (
                       <td className="px-4 py-2">
                          <Badge 
                            color={getWorkflowStateColor(loan.workflow_state)} 
                            variant="filled"
                            size="sm"
                            fullWidth
                          >
                            {loan.workflow_state}
                          </Badge>
                        </td> 
                        )}
                        <td className="px-4 py-2">{ loan.payment_method }</td>
                        <td className="px-4 py-2">KES {formatNumber(loan.loan_amount)}</td>
                        <td className="px-4 py-2">KES {formatNumber(loan.disbursible_amount || 0)}</td>
                        <td className="px-4 py-2">KES {formatNumber(loan.total_payable_amount || 0)}</td>
                        <td className="px-4 py-2">KES {formatNumber(loan.total_interest || 0)}</td>
                        <td className="px-4 py-2">KES {formatNumber(loan.total_principal || 0)}</td>
                        {/* <td className="px-4 py-2">{loan.customer_email || '-'}</td>
                        <td className="px-4 py-2">{loan.id_number || '-'}</td> */}
                        {/* <td className="px-4 py-2">{loan.customer_age || '-'}</td> */}
                        <td className="px-4 py-2">{loan.partner_name}</td>
                        {/* <td className="px-4 py-2">{loan.department || '-'}</td>
                        <td className="px-4 py-2">{loan.employee_payroll || '-'}</td> */}
                        <td className="px-4 py-2">{loan.loan_type}</td>
                        <td className="px-4 py-2">{loan.loan_term || '-'}</td>
                        <td className="px-4 py-2">{loan.loan_date || '-'}</td>
                        <td className="px-4 py-2">{loan.interest_rate ? `${loan.interest_rate}%` : '-'}</td>
                        <td className="px-4 py-2">
                          <Badge 
                            color="blue" 
                            variant="light"
                            size="sm"
                            fullWidth
                          >
                            {loan.customer_type}
                          </Badge>
                        </td>
                        <td className="lg:sticky text-right lg:right-0 lg:z-10 lg:bg-white px-4 py-2 lg:border-l lg:shadow-sm hover:bg-gray-50 lg:hover:bg-gray-50">
                          <div className="flex items-center gap-2">
                            {/* <ApproveModal item={loan} />
                            <AmendModal item={loan} />
                            <RejectModal item={loan} /> */}
                            <Link href={`/loans/${loan.loan_id}`}>
                              <Button leftSection={<IconEye size={18} />} size="xs" radius="md" variant="filled" color="#a33da1">Details</Button>
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={21} className="text-center py-10">
                        <div className="flex flex-col items-center justify-center text-gray-500">
                          <IconFolderOpen size={58} />
                          <p className="mt-2 text-sm">No Loans Found</p>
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
              pageSize={pageSize}
              totalItems={items?.message?.meta?.total_loans}
              onPageChange={setPage}
              onPageSizeChange={handlePageSizeChange}
            />
          </div>
        </div>


      </div>
    </DashboardLayout>
  )
}
