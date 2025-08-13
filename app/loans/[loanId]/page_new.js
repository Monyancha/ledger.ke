"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import EnhancedStatCard from "@/components/ui/enhanced-stat-card";
import {
  IconCash,
  IconClock,
  IconTrendingUp,
  IconPhone,
  IconMail,
  IconUser,
  IconBuildingBank,
  IconPercentage,
  IconDownload,
  IconEye,
  IconArrowLeft,
  IconWallet,
  IconFileText,
  IconCalendar,
  IconCheck,
  IconX,
  IconInfoCircle,
  IconCircleCheck,
  IconAlertCircle
} from "@tabler/icons-react";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { formatNumber } from "@/lib/shared/data-formatters";
import { getLoanDetails } from "@/store/loan/loanSlice";
import { useSelector, useDispatch } from "react-redux";
import { useSession } from "next-auth/react";
import { Button, Badge, Group, Stack, Modal, Skeleton, Checkbox } from "@mantine/core";
import { showNotification } from "@mantine/notifications";

export default function LoanDetailsPage() {
  const { data: session, status } = useSession();
  const params = useParams();
  const router = useRouter();
  const dispatch = useDispatch();
  const loanId = params.loanId;
  
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedInvoices, setSelectedInvoices] = useState([]);
  const [selectedLpos, setSelectedLpos] = useState([]);
  const [approveModalOpen, setApproveModalOpen] = useState(false);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [bulkApproveModalOpen, setBulkApproveModalOpen] = useState(false);
  const [actionType, setActionType] = useState(''); // 'invoice' or 'lpo'

  // Redux state
  const itemStatus = useSelector((state) => state.loan.getLoanDetailsStatus);
  const loanData = useSelector((state) => state.loan.getLoanDetails);

  // Fetch loan details
  useEffect(() => {
    if (!session || status !== "authenticated") return;
    
    const params = { accessToken: session.user.session_id, loanId: loanId };
    dispatch(getLoanDetails(params));
  }, [session, status, loanId, dispatch]);

  // Extract loan details from API response
  const loan = loanData?.message?.loan || {};
  const customer = loan.customer_details || {};
  const discountingInvoices = loan.discounting_invoices || [];
  const discountingLpos = loan.discounting_lpos || [];
  const deductibles = loan.deductibles || [];
  const repaymentSchedule = loan.repayment_schedule || [];
  const activityLog = loan.activity_log || {};
  const comments = activityLog.comments || [];
  const customerSummary = activityLog.customer_summary || {};

  const isLoading = itemStatus === 'loading';

  // Handle invoice/lpo actions
  const handleApprove = async (items, type) => {
    try {
      // API call to approve items
      showNotification({
        title: 'Success',
        message: `${type === 'invoice' ? 'Invoices' : 'LPOs'} approved successfully`,
        color: 'green'
      });
      // Refresh data
      const params = { accessToken: session.user.session_id, loanId: loanId };
      dispatch(getLoanDetails(params));
    } catch (error) {
      showNotification({
        title: 'Error',
        message: 'Failed to approve items',
        color: 'red'
      });
    }
  };

  const handleReject = async (items, type) => {
    try {
      // API call to reject items
      showNotification({
        title: 'Success',
        message: `${type === 'invoice' ? 'Invoices' : 'LPOs'} rejected successfully`,
        color: 'orange'
      });
      // Refresh data
      const params = { accessToken: session.user.session_id, loanId: loanId };
      dispatch(getLoanDetails(params));
    } catch (error) {
      showNotification({
        title: 'Error',
        message: 'Failed to reject items',
        color: 'red'
      });
    }
  };

  const handleBulkApprove = async (type) => {
    const items = type === 'invoice' ? discountingInvoices : discountingLpos;
    await handleApprove(items, type);
    setBulkApproveModalOpen(false);
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved': return 'green';
      case 'pending': return 'yellow';
      case 'rejected': return 'red';
      default: return 'gray';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0
    }).format(amount || 0);
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <Skeleton height={200} radius="xl" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} height={120} radius="lg" />
            ))}
          </div>
          <Skeleton height={400} radius="xl" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 lg:space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-violet-50 to-purple-50 border border-violet-100 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-4 lg:space-x-6">
              <button 
                onClick={() => router.back()}
                className="flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-violet-100 hover:bg-violet-200 text-violet-600 hover:text-violet-800 rounded-xl transition-colors"
              >
                <IconArrowLeft size={20} className="lg:w-6 lg:h-6" />
              </button>
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">
                    Loan #{loan.inua_loan_id || loan.name}
                  </h1>
                  <Badge color={getStatusColor(loan.workflow_state)} size="lg">
                    {loan.workflow_state}
                  </Badge>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-gray-600 text-sm">
                  <div className="flex items-center gap-2">
                    <IconUser size={16} />
                    <span className="font-medium">{customer.customer_name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconFileText size={16} />
                    <span>{loan.loan_type}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconBuildingBank size={16} />
                    <span>{loan.partner_name}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Loan Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <EnhancedStatCard
            title="Loan Amount"
            value={formatCurrency(loan.loan_amount)}
            icon={IconCash}
            trend={{ value: 0, isPositive: true }}
            bgColor="bg-blue-50"
            iconColor="text-blue-600"
          />
          <EnhancedStatCard
            title="Total Payable"
            value={formatCurrency(loan.total_payable_amount)}
            icon={IconWallet}
            trend={{ value: 0, isPositive: true }}
            bgColor="bg-green-50"
            iconColor="text-green-600"
          />
          <EnhancedStatCard
            title="Outstanding Balance"
            value={formatCurrency(loan.outstanding_balance)}
            icon={IconClock}
            trend={{ value: 0, isPositive: false }}
            bgColor="bg-orange-50"
            iconColor="text-orange-600"
          />
          <EnhancedStatCard
            title="Interest Rate"
            value={`${loan.interest_rate}%`}
            icon={IconPercentage}
            trend={{ value: 0, isPositive: true }}
            bgColor="bg-purple-50"
            iconColor="text-purple-600"
          />
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {[
              { id: "overview", label: "Overview" },
              { id: "invoices", label: "Invoices" },
              { id: "lpos", label: "LPOs" },
              { id: "schedule", label: "Payment Schedule" },
              { id: "activity", label: "Activity Log" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? "border-violet-500 text-violet-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Customer Information */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Details</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Name:</span>
                      <span className="font-medium">{customer.customer_name}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Customer ID:</span>
                      <span className="font-medium">{customer.customer_id}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Phone:</span>
                      <span className="font-medium">{customer.customer_phone}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Type:</span>
                      <span className="font-medium">{customer.customer_type}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">ID Number:</span>
                      <span className="font-medium">{customer.id_number}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Loan Details</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Approval Date:</span>
                      <span className="font-medium">{formatDate(loan.loan_approval_date)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium">{loan.repayment_duration} month(s)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Disbursement Type:</span>
                      <span className="font-medium">{loan.disbursement_type}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Payment Method:</span>
                      <span className="font-medium">{loan.payment_method}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Discounted %:</span>
                      <span className="font-medium">{loan.discounted_percentage}%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Deductibles */}
              {deductibles.length > 0 && (
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Deductibles</h3>
                  <div className="space-y-3">
                    {deductibles.map((deductible, index) => (
                      <div key={index} className="flex items-center justify-between py-2 border-b border-gray-200 last:border-b-0">
                        <span className="text-gray-600">{deductible.description}:</span>
                        <span className="font-medium">{formatCurrency(deductible.amount)} ({deductible.rate}%)</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Customer Summary */}
              {customerSummary && Object.keys(customerSummary).length > 0 && (
                <div className="bg-blue-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Portfolio Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-blue-600">{customerSummary.loans_taken}</p>
                      <p className="text-sm text-gray-600">Total Loans</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">{formatCurrency(customerSummary.total_paid)}</p>
                      <p className="text-sm text-gray-600">Total Paid</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-orange-600">{formatCurrency(customerSummary.total_outstanding)}</p>
                      <p className="text-sm text-gray-600">Outstanding</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "invoices" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h3 className="text-lg font-semibold text-gray-900">Discounting Invoices</h3>
                {discountingInvoices.length > 0 && (
                  <Group>
                    <Button
                      variant="filled"
                      color="green"
                      size="sm"
                      onClick={() => {
                        setActionType('invoice');
                        setBulkApproveModalOpen(true);
                      }}
                    >
                      Bulk Approve All
                    </Button>
                  </Group>
                )}
              </div>

              {discountingInvoices.length === 0 ? (
                <div className="text-center py-8">
                  <IconFileText size={48} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500">No invoices found for this loan</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {discountingInvoices.map((invoice, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Checkbox
                              checked={selectedInvoices.includes(invoice.name)}
                              onChange={(event) => {
                                if (event.currentTarget.checked) {
                                  setSelectedInvoices([...selectedInvoices, invoice.name]);
                                } else {
                                  setSelectedInvoices(selectedInvoices.filter(id => id !== invoice.name));
                                }
                              }}
                            />
                            <h4 className="font-semibold text-gray-900">Invoice #{invoice.invoice_number}</h4>
                            <Badge color={getStatusColor(invoice.approval_status)}>
                              {invoice.approval_status}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-sm">
                            <div>
                              <span className="text-gray-600">Amount: </span>
                              <span className="font-medium">{formatCurrency(invoice.invoice_amount)}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Due Date: </span>
                              <span className="font-medium">{formatDate(invoice.due_date)}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Branch: </span>
                              <span className="font-medium">{invoice.invoice_branch}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">LPO: </span>
                              <span className="font-medium">{invoice.lpo_number}</span>
                            </div>
                          </div>
                          {invoice.invoice_file && (
                            <div className="mt-2">
                              <a
                                href={invoice.invoice_file}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm"
                              >
                                <IconEye size={16} />
                                View Invoice
                              </a>
                            </div>
                          )}
                        </div>
                        {invoice.approval_status === 'Pending' && (
                          <div className="flex flex-col sm:flex-row gap-2">
                            <Button
                              variant="filled"
                              color="green"
                              size="sm"
                              leftSection={<IconCheck size={16} />}
                              onClick={() => handleApprove([invoice], 'invoice')}
                            >
                              Approve
                            </Button>
                            <Button
                              variant="filled"
                              color="red"
                              size="sm"
                              leftSection={<IconX size={16} />}
                              onClick={() => handleReject([invoice], 'invoice')}
                            >
                              Reject
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "lpos" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h3 className="text-lg font-semibold text-gray-900">Discounting LPOs</h3>
                {discountingLpos.length > 0 && (
                  <Group>
                    <Button
                      variant="filled"
                      color="green"
                      size="sm"
                      onClick={() => {
                        setActionType('lpo');
                        setBulkApproveModalOpen(true);
                      }}
                    >
                      Bulk Approve All
                    </Button>
                  </Group>
                )}
              </div>

              {discountingLpos.length === 0 ? (
                <div className="text-center py-8">
                  <IconFileText size={48} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500">No LPOs found for this loan</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {discountingLpos.map((lpo, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Checkbox
                              checked={selectedLpos.includes(lpo.name)}
                              onChange={(event) => {
                                if (event.currentTarget.checked) {
                                  setSelectedLpos([...selectedLpos, lpo.name]);
                                } else {
                                  setSelectedLpos(selectedLpos.filter(id => id !== lpo.name));
                                }
                              }}
                            />
                            <h4 className="font-semibold text-gray-900">LPO #{lpo.lpo_number}</h4>
                            <Badge color={getStatusColor(lpo.approval_status)}>
                              {lpo.approval_status}
                            </Badge>
                          </div>
                          {/* Add LPO specific fields here when available in API response */}
                        </div>
                        {lpo.approval_status === 'Pending' && (
                          <div className="flex flex-col sm:flex-row gap-2">
                            <Button
                              variant="filled"
                              color="green"
                              size="sm"
                              leftSection={<IconCheck size={16} />}
                              onClick={() => handleApprove([lpo], 'lpo')}
                            >
                              Approve
                            </Button>
                            <Button
                              variant="filled"
                              color="red"
                              size="sm"
                              leftSection={<IconX size={16} />}
                              onClick={() => handleReject([lpo], 'lpo')}
                            >
                              Reject
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "schedule" && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Repayment Schedule</h3>
              {repaymentSchedule.length === 0 ? (
                <div className="text-center py-8">
                  <IconCalendar size={48} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500">No payment schedule available</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Due Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Principal
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Interest
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Total Amount
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Outstanding
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {repaymentSchedule.map((schedule, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {formatDate(schedule.due_date)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {formatCurrency(schedule.principle)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {formatCurrency(schedule.interest)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {formatCurrency(schedule.amount)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {formatCurrency(schedule.outstanding)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge color={getStatusColor(schedule.status)}>
                              {schedule.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === "activity" && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Activity Log</h3>
              {comments.length === 0 ? (
                <div className="text-center py-8">
                  <IconInfoCircle size={48} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500">No activity log available</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {comments.map((comment, index) => (
                    <div key={index} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className="flex-shrink-0">
                        {comment.comment_type === 'Workflow' ? (
                          <IconCircleCheck className="w-5 h-5 text-green-500 mt-1" />
                        ) : comment.comment_type === 'Comment' ? (
                          <IconInfoCircle className="w-5 h-5 text-blue-500 mt-1" />
                        ) : (
                          <IconFileText className="w-5 h-5 text-gray-500 mt-1" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-gray-900">{comment.owner}</span>
                          <Badge variant="light" size="xs">
                            {comment.comment_type}
                          </Badge>
                        </div>
                        <p className="text-gray-700 text-sm mb-1" dangerouslySetInnerHTML={{ __html: comment.content }}></p>
                        <p className="text-xs text-gray-500">{formatDate(comment.creation)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Customer Documents Section */}
        {customerSummary && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Documents</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { label: 'Articles of Association', url: customerSummary.articles_of_association },
                { label: 'CR12', url: customerSummary.cr12 },
                { label: 'Irrevocable Letter', url: customerSummary.irrevocable_letter },
                { label: 'Board Resolutions', url: customerSummary.board_resolutions },
                { label: 'Registration Certificate', url: customerSummary.registration_certificate }
              ].filter(doc => doc.url).map((doc, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">{doc.label}</span>
                    <Button
                      variant="light"
                      size="xs"
                      leftSection={<IconEye size={14} />}
                      onClick={() => window.open(doc.url, '_blank')}
                    >
                      View
                    </Button>
                  </div>
                  {doc.url && doc.url.includes('jpg') || doc.url.includes('jpeg') || doc.url.includes('png') ? (
                    <img 
                      src={doc.url} 
                      alt={doc.label}
                      className="mt-2 w-full h-32 object-cover rounded-lg border"
                    />
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bulk Approve Modal */}
        <Modal
          opened={bulkApproveModalOpen}
          onClose={() => setBulkApproveModalOpen(false)}
          title={`Bulk Approve All ${actionType === 'invoice' ? 'Invoices' : 'LPOs'}`}
          centered
        >
          <div className="space-y-4">
            <p className="text-gray-700">
              Are you sure you want to approve all {actionType === 'invoice' ? 'invoices' : 'LPOs'} for this loan?
            </p>
            <Group justify="flex-end">
              <Button
                variant="outline"
                onClick={() => setBulkApproveModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                color="green"
                onClick={() => handleBulkApprove(actionType)}
              >
                Approve All
              </Button>
            </Group>
          </div>
        </Modal>
      </div>
    </DashboardLayout>
  );
}
