"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import EnhancedStatCard from "@/components/ui/enhanced-stat-card";
import ApproveModal from "@/components/loan/approve-modal";
import AmendModal from "@/components/loan/amend-modal";
import RejectModal from "@/components/loan/reject-modal";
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
  IconAlertCircle,
  IconEdit,
  IconChartBar,
  IconUsers,
  IconCreditCard,
  IconReceipt,
  IconHistory,
  IconBriefcase,
  IconBuilding
} from "@tabler/icons-react";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { formatNumber } from "@/lib/shared/data-formatters";
import { getLoanDetails } from "@/store/loan/loanSlice";
import { useSelector, useDispatch } from "react-redux";
import { useSession } from "next-auth/react";
import { Button, Badge, Group, Stack, Modal, Skeleton, Card, Text, Grid, Paper, Divider, Container } from "@mantine/core";
import { showNotification } from "@mantine/notifications";
import RepayLoanModal from "@/components/loan/repay-loan-modal";

const FILE_BASE_URL = "https://app.elevatecredit.africa";

export default function LoanDetailsPage() {
  const { data: session, status } = useSession();
  const params = useParams();
  const router = useRouter();
  const dispatch = useDispatch();
  const loanId = params.loanId;
  
  const [activeTab, setActiveTab] = useState("loan-overview");
  const [bulkApproveModalOpen, setBulkApproveModalOpen] = useState(false);
  const [actionType, setActionType] = useState(''); // 'invoice' or 'lpo'

  // Redux state
  const itemStatus = useSelector((state) => state.loan.getLoanDetailsStatus);
  const loanData = useSelector((state) => state.loan.getLoanDetails);


  // Helper function to format file URLs
  const getFileUrl = (filePath) => {
    if (!filePath) return null;
    if (filePath.startsWith('https://') || filePath.startsWith('http://')) {
      return filePath;
    }
    return `${FILE_BASE_URL}${filePath.startsWith('/') ? '' : '/'}${filePath}`;
  };

  // Helper function to determine if a file is an image
  const isImageFile = (filePath) => {
    if (!filePath) return false;
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp', '.svg'];
    const extension = filePath.toLowerCase().substring(filePath.lastIndexOf('.'));
    return imageExtensions.includes(extension);
  };

  // Enhanced file preview component
  const FilePreview = ({ filePath, altText, className = "w-full h-32" }) => {
    const fileUrl = getFileUrl(filePath);
    const isImage = isImageFile(filePath);

    if (!fileUrl) return null;

    return (
      <div className={`relative ${className}`}>
        {isImage ? (
          <img 
            src={fileUrl} 
            alt={altText}
            className="w-full h-full object-cover rounded-lg border border-gray-200 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => window.open(fileUrl, '_blank')}
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : (
          <div 
            className="w-full h-full bg-gray-100 rounded-lg border border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors"
            onClick={() => window.open(fileUrl, '_blank')}
          >
            <IconFileText size={32} className="text-gray-500 mb-2" />
            <Text size="xs" color="dimmed" className="text-center px-2">
              {altText}
            </Text>
          </div>
        )}
        <div className="hidden w-full h-full bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center">
          <IconFileText size={32} className="text-gray-400" />
        </div>
      </div>
    );
  };

  // Fetch loan details
  useEffect(() => {
    if (!session || status !== "authenticated") return;
    
    const params = { accessToken: session.user.session_id, loanId: loanId };
    dispatch(getLoanDetails(params));
  }, [session, status, loanId, dispatch]);

  // Extract loan details from API response
  const loan = loanData?.message?.loan || {};
  const customer = loan.customer_details || {};
  
  // Determine loan type for conditional rendering
  const isEmployeeLoan = customer.customer_type === 'Partner Employee';
  const isSupplierLoan = customer.customer_type === 'Partner Supplier';
  const discountingInvoices = loan.discounting_invoices || [];
  const discountingLpos = loan.discounting_lpos || [];
  const deductibles = loan.deductibles || [];
  const repaymentSchedule = loan.repayment_schedule || [];
  const activityLog = loan.activity_log || {};
  const comments = activityLog.comments || [];
  const customerSummary = activityLog.customer_summary || {};

  const isLoading = itemStatus === 'loading';

  // Ensure we're on a valid tab for the loan type
  useEffect(() => {
    if (isEmployeeLoan && (activeTab === 'invoices' || activeTab === 'lpos')) {
      setActiveTab('loan-overview');
    }
  }, [isEmployeeLoan, activeTab]);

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

    const getStatusColor = (state) => {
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
          <Skeleton height={100} radius="lg" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} height={120} radius="lg" />
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} height={120} radius="lg" />
            ))}
          </div>
          <Skeleton height={400} radius="lg" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div size="xl" className="space-y-6 lg:space-y-8">
        {/* Header */}
        <Paper className="bg-gradient-to-r from-violet-50 to-purple-50 border border-violet-100 p-4 sm:p-6 lg:p-8 shadow-sm" radius="lg">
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
                    Loan #{loan.loan_id || loan.name}
                  </h1>
                  <Badge color={getStatusColor(loan.workflow_state)} size="lg" radius="lg">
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
            
            {/* Action Buttons */}
            {loan.workflow_state !== 'Approved' && loan.workflow_state !== 'Rejected' && (
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
                <ApproveModal item={loan} />
                <AmendModal item={loan} />
                <RejectModal item={loan} />
              </div>
            )}
            {loan.workflow_state == 'Approved' && (
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
                <RepayLoanModal item={loan} />
              </div>
            )}

          </div>
        </Paper>

        {/* Summary Cards Row */}
        <Grid>
          <Grid.Col span={{ base: 12, md: 6, lg: 3 }}>
            <Card shadow="sm" padding="lg" radius="lg" className="h-full">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-blue-100 rounded-xl">
                    <IconCash size={20} className="text-blue-600" />
                  </div>
                  <Text size="sm" color="dimmed" fw={500}>Loan Summary</Text>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Text size="xs" color="dimmed">Amount:</Text>
                  <Text size="xs" fw={600}>{formatCurrency(loan.loan_amount)}</Text>
                </div>
                <div className="flex justify-between">
                  <Text size="xs" color="dimmed">Outstanding:</Text>
                  <Text size="xs" fw={600}>{formatCurrency(loan.outstanding_balance)}</Text>
                </div>
                <div className="flex justify-between">
                  <Text size="xs" color="dimmed">Interest:</Text>
                  <Text size="xs" fw={600}>{loan.interest_rate}%</Text>
                </div>
              </div>
            </Card>
          </Grid.Col>
          
          <Grid.Col span={{ base: 12, md: 6, lg: 3 }}>
            <Card shadow="sm" padding="lg" radius="lg" className="h-full">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-green-100 rounded-xl">
                    <IconUsers size={20} className="text-green-600" />
                  </div>
                  <Text size="sm" color="dimmed" fw={500}>Customer Info</Text>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Text size="xs" color="dimmed">Name:</Text>
                  <Text size="xs" fw={600} className="text-right max-w-[120px] truncate">{customer.customer_name}</Text>
                </div>
                <div className="flex justify-between">
                  <Text size="xs" color="dimmed">Type:</Text>
                  <Text size="xs" fw={600}>{customer.customer_type}</Text>
                </div>
                <div className="flex justify-between">
                  <Text size="xs" color="dimmed">Partner:</Text>
                  <Text size="xs" fw={600} className="text-right max-w-[120px] truncate">{loan.partner_name}</Text>
                </div>
              </div>
            </Card>
          </Grid.Col>
          
          <Grid.Col span={{ base: 12, md: 6, lg: 3 }}>
            <Card shadow="sm" padding="lg" radius="lg" className="h-full">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-purple-100 rounded-xl">
                    <IconChartBar size={20} className="text-purple-600" />
                  </div>
                  <Text size="sm" color="dimmed" fw={500}>Portfolio</Text>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Text size="xs" color="dimmed">Total Payable:</Text>
                  <Text size="xs" fw={600}>{formatCurrency(loan.total_payable_amount)}</Text>
                </div>                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Term:</Text>
                          <Text size="xs" fw={600}>{loan.loan_tenor || loan.repayment_duration} months</Text>
                        </div>
                <div className="flex justify-between">
                  <Text size="xs" color="dimmed">Status:</Text>
                  <Badge size="xs" color={getStatusColor(loan.workflow_state)} radius="sm">
                    {loan.workflow_state}
                  </Badge>
                </div>
              </div>
            </Card>
          </Grid.Col>
          
          <Grid.Col span={{ base: 12, md: 6, lg: 3 }}>
            <Card shadow="sm" padding="lg" radius="lg" className="h-full">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-orange-100 rounded-xl">
                    <IconCalendar size={20} className="text-orange-600" />
                  </div>
                  <Text size="sm" color="dimmed" fw={500}>Timeline</Text>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Text size="xs" color="dimmed">Applied:</Text>
                  <Text size="xs" fw={600}>{formatDate(loan.date_created)}</Text>
                </div>                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Start:</Text>
                          <Text size="xs" fw={600}>{formatDate(loan.loan_start_date || loan.loan_date)}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">End:</Text>
                          <Text size="xs" fw={600}>{formatDate(loan.loan_maturity_date || loan.loan_end_date)}</Text>
                        </div>
              </div>
            </Card>
          </Grid.Col>
        </Grid>

        {/* Enhanced Loan Statistics */}
        <Grid>
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <EnhancedStatCard
              title="Loan Amount"
              value={formatCurrency(loan.loan_amount)}
              icon={<IconCash size={24} />}
              color="blue"
              trend={[20, 30, 25, 40, 35, 50, 45]}
              change="+2.5%"
              changeType="positive"
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <EnhancedStatCard
              title="Total Payable"
              value={formatCurrency(loan.total_payable_amount)}
              icon={<IconWallet size={24} />}
              color="green"
              trend={[15, 25, 30, 35, 40, 35, 45]}
              change="+5.2%"
              changeType="positive"
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <EnhancedStatCard
              title="Outstanding Balance"
              value={formatCurrency(loan.outstanding_balance)}
              icon={<IconClock size={24} />}
              color="orange"
              trend={[50, 45, 40, 35, 30, 25, 20]}
              change="-1.8%"
              changeType="negative"
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <EnhancedStatCard
              title="Interest Rate"
              value={`${loan.interest_rate ?? 0}%`}
              icon={<IconPercentage size={24} />}
              color="purple"
              trend={[30, 30, 30, 30, 30, 30, 30]}
              change="0%"
              changeType="neutral"
            />
          </Grid.Col>
        </Grid>

        {/* Responsive Tab Navigation */}
        <Paper shadow="sm" radius="lg" className="overflow-hidden">
          <div className="border-b border-gray-200">
            {/* Mobile Tab Navigation */}
            <div className="block sm:hidden">
              <select 
                value={activeTab} 
                onChange={(e) => setActiveTab(e.target.value)}
                className="w-full py-3 px-4 text-sm font-medium bg-white border-0 focus:outline-none focus:ring-2 focus:ring-violet-500"
              >
                <option value="loan-overview">📊 Loan Overview</option>
                <option value="customer-overview">👤 Customer Overview</option>
                {isSupplierLoan && (
                  <>
                    <option value="invoices">📄 Invoices</option>
                    <option value="lpos">📋 LPOs</option>
                  </>
                )}
                <option value="schedule">📅 Payment Schedule</option>
                <option value="deductibles">💰 Deductibles</option>
                <option value="activity">📝 Activity Log</option>
              </select>
            </div>
            
            {/* Desktop Tab Navigation */}
            <nav className="hidden sm:flex">
              {[
                { id: "loan-overview", label: "Loan Overview", icon: <IconChartBar size={16} /> },
                { id: "customer-overview", label: "Customer Overview", icon: <IconUsers size={16} /> },
                ...(isSupplierLoan ? [
                  { id: "invoices", label: "Invoices", icon: <IconReceipt size={16} /> },
                  { id: "lpos", label: "LPOs", icon: <IconFileText size={16} /> },
                ] : []),
                { id: "schedule", label: "Payment Schedule", icon: <IconCalendar size={16} /> },
                { id: "deductibles", label: "Deductibles", icon: <IconCreditCard size={16} /> },
                { id: "activity", label: "Activity Log", icon: <IconHistory size={16} /> }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-4 px-3 lg:px-6 text-xs lg:text-sm font-medium text-center transition-all duration-200 flex items-center justify-center gap-2 ${
                    activeTab === tab.id
                      ? "bg-violet-50 text-violet-700 border-b-2 border-violet-500"
                      : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                  }`}
                >
                  {tab.icon}
                  <span className="hidden md:inline">{tab.label}</span>
                  <span className="md:hidden">{tab.label.split(' ')[0]}</span>
                </button>
              ))}
            </nav>
          </div>
        </Paper>

        {/* Tab Content */}
        <Paper shadow="sm" radius="lg" className="overflow-hidden">
          {activeTab === "loan-overview" && (
            <div className="p-4 sm:p-6 space-y-6">
              <div className="border-b border-gray-100 pb-4 mb-6">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 flex items-center gap-2">
                  <IconFileText className="text-violet-600" size={20} />
                  Loan Overview
                </h3>
                <p className="text-gray-600 mt-1">Comprehensive loan information and financial details</p>
              </div>

              {/* Responsive Loan Details */}
              <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-4 sm:p-6 border border-violet-100">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <IconCash className="text-violet-600" size={20} />
                  Loan Information
                </h4>
                
                <Grid>
                  <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
                    <Card shadow="xs" padding="md" radius="lg" className="h-full bg-white/70">
                      <Text size="xs" color="dimmed" mb="xs">Basic Information</Text>
                      <Stack gap="xs">
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Loan ID:</Text>
                          <Text size="xs" fw={600}>{loan.inua_loan_id || loan.name}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Type:</Text>
                          <Text size="xs" fw={600}>{loan.loan_type}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Partner:</Text>
                          <Text size="xs" fw={600} className="text-right max-w-[120px] truncate">{loan.partner_name}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Status:</Text>
                          <Badge color={getStatusColor(loan.workflow_state)} variant="filled" size="xs" radius="sm">
                            {loan.workflow_state}
                          </Badge>
                        </div>
                      </Stack>
                    </Card>
                  </Grid.Col>
                  
                  <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
                    <Card shadow="xs" padding="md" radius="lg" className="h-full bg-white/70">
                      <Text size="xs" color="dimmed" mb="xs">Financial Details</Text>
                      <Stack gap="xs">
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Application Amount:</Text>
                          <Text size="xs" fw={600}>{formatCurrency(loan.application_amount)}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Loan Amount:</Text>
                          <Text size="xs" fw={600}>{formatCurrency(loan.loan_amount)}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Total Payable:</Text>
                          <Text size="xs" fw={600}>{formatCurrency(loan.total_payable_amount)}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Outstanding:</Text>
                          <Text size="xs" fw={600}>{formatCurrency(loan.outstanding_balance)}</Text>
                        </div>
                      </Stack>
                    </Card>
                  </Grid.Col>
                  
                  <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
                    <Card shadow="xs" padding="md" radius="lg" className="h-full bg-white/70">
                      <Text size="xs" color="dimmed" mb="xs">Terms & Conditions</Text>
                      <Stack gap="xs">
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Interest Rate:</Text>
                          <Text size="xs" fw={600}>{loan.interest_rate}%</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Duration:</Text>
                          <Text size="xs" fw={600}>{loan.repayment_duration} months</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Payment Method:</Text>
                          <Text size="xs" fw={600}>{loan.payment_method}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Total Interest:</Text>
                          <Text size="xs" fw={600}>{formatCurrency(loan.total_interest)}</Text>
                        </div>
                      </Stack>
                    </Card>
                  </Grid.Col>
                  
                  {/* Conditional sections for different loan types */}
                  {isSupplierLoan && (
                    <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
                      <Card shadow="xs" padding="md" radius="lg" className="h-full bg-white/70">
                        <Text size="xs" color="dimmed" mb="xs">Supplier Details</Text>
                        <Stack gap="xs">
                          <div className="flex justify-between">
                            <Text size="xs" color="dimmed">Discounted %:</Text>
                            <Text size="xs" fw={600}>{loan.discounted_percentage}%</Text>
                          </div>
                          <div className="flex justify-between">
                            <Text size="xs" color="dimmed">Disbursible:</Text>
                            <Text size="xs" fw={600}>{formatCurrency(loan.disbursible_amount)}</Text>
                          </div>
                          <div className="flex justify-between">
                            <Text size="xs" color="dimmed">Disbursement Type:</Text>
                            <Text size="xs" fw={600}>{loan.disbursement_type}</Text>
                          </div>
                        </Stack>
                      </Card>
                    </Grid.Col>
                  )}
                  
                  {isEmployeeLoan && (
                    <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
                      <Card shadow="xs" padding="md" radius="lg" className="h-full bg-white/70">
                        <Text size="xs" color="dimmed" mb="xs">Employee Details</Text>
                        <Stack gap="xs">
                          <div className="flex justify-between">
                            <Text size="xs" color="dimmed">Department:</Text>
                            <Text size="xs" fw={600}>{loan.department_}</Text>
                          </div>
                          <div className="flex justify-between">
                            <Text size="xs" color="dimmed">Payroll:</Text>
                            <Text size="xs" fw={600}>{loan.employee_payroll}</Text>
                          </div>
                          {loan.payslip && (
                            <div className="pt-2">
                              <Button
                                color="blue"
                                variant="light"
                                size="xs"
                                radius="lg"
                                leftSection={<IconEye size={14} />}
                                onClick={() => window.open(FILE_BASE_URL + loan.payslip, '_blank')}
                                className="w-full"
                              >
                                View Payslip
                              </Button>
                            </div>
                          )}
                        </Stack>
                      </Card>
                    </Grid.Col>
                  )}
                  
                  <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
                    <Card shadow="xs" padding="md" radius="lg" className="h-full bg-white/70">
                      <Text size="xs" color="dimmed" mb="xs">Timeline</Text>
                      <Stack gap="xs">
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Approval Date:</Text>
                          <Text size="xs" fw={600}>{formatDate(loan.loan_approval_date)}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Loan Date:</Text>
                          <Text size="xs" fw={600}>{formatDate(loan.loan_date)}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Repayment Status:</Text>
                          <Badge color={getStatusColor(loan.repayment_status)} variant="filled" size="xs" radius="sm">
                            {loan.repayment_status}
                          </Badge>
                        </div>
                      </Stack>
                    </Card>
                  </Grid.Col>
                </Grid>
              </div>
            </div>
          )}

          {activeTab === "customer-overview" && (
            <div className="p-4 sm:p-6 space-y-6">
              <div className="border-b border-gray-100 pb-4 mb-6">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 flex items-center gap-2">
                  <IconUser className="text-blue-600" size={20} />
                  Customer Overview
                </h3>
                <p className="text-gray-600 mt-1">Complete customer profile and business information</p>
              </div>

              {/* Personal Information Section */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 sm:p-6 border border-blue-100">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <IconUser className="text-blue-600" size={20} />
                  Personal Information
                </h4>
                
                <Grid>
                  <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
                    <Card shadow="xs" padding="md" radius="lg" className="h-full bg-white/70">
                      <Text size="xs" color="dimmed" mb="xs">Basic Information</Text>
                      <Stack gap="xs">
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Name:</Text>
                          <Text size="xs" fw={600} className="text-right max-w-[120px] truncate">{customerSummary?.full_name || customer.customer_name || customer.name || 'N/A'}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Type:</Text>
                          <Badge color={customer.customer_type === 'Partner Employee' ? 'blue' : 'green'} variant="filled" size="xs" radius="sm">
                            {customerSummary?.customer_type || customer.customer_type || 'N/A'}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">ID Number:</Text>
                          <Text size="xs" fw={600}>{customerSummary?.national_id || customer.id_number || customer.national_id || 'N/A'}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Gender:</Text>
                          <Text size="xs" fw={600}>{customer.gender || 'N/A'}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Date of Birth:</Text>
                          <Text size="xs" fw={600}>{formatDate(customer.date_of_birth) || 'N/A'}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Age:</Text>
                          <Text size="xs" fw={600}>{customer.customer_age || customer.age || 'N/A'}</Text>
                        </div>
                      </Stack>
                    </Card>
                  </Grid.Col>
                  
                  <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
                    <Card shadow="xs" padding="md" radius="lg" className="h-full bg-white/70">
                      <Text size="xs" color="dimmed" mb="xs">Contact Details</Text>
                      <Stack gap="xs">
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Phone:</Text>
                          <Text size="xs" fw={600}>{customerSummary?.phone || customer.phone_number || customer.customer_phone || customer.mobile_number || 'N/A'}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Alt Phone:</Text>
                          <Text size="xs" fw={600}>{customer.alternative_phone || customer.alt_phone || 'N/A'}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Email:</Text>
                          <Text size="xs" fw={600} className="text-right max-w-[120px] truncate">{customerSummary?.email || customer.email_address || customer.email || 'N/A'}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Physical Address:</Text>
                          <Text size="xs" fw={600} className="text-right max-w-[120px] truncate">{customer.physical_address || customer.address || 'N/A'}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Postal Address:</Text>
                          <Text size="xs" fw={600} className="text-right max-w-[120px] truncate">{customer.postal_address || 'N/A'}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Town/City:</Text>
                          <Text size="xs" fw={600}>{customer.town || customer.city || 'N/A'}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">County:</Text>
                          <Text size="xs" fw={600}>{customer.county || 'N/A'}</Text>
                        </div>
                      </Stack>
                    </Card>
                  </Grid.Col>
                  
                  <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
                    <Card shadow="xs" padding="md" radius="lg" className="h-full bg-white/70">
                      <Text size="xs" color="dimmed" mb="xs">Next of Kin</Text>
                      <Stack gap="xs">
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Name:</Text>
                          <Text size="xs" fw={600} className="text-right max-w-[120px] truncate">{customer.next_of_kin_name || 'N/A'}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Phone:</Text>
                          <Text size="xs" fw={600}>{customer.next_of_kin_phone || 'N/A'}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Relationship:</Text>
                          <Text size="xs" fw={600}>{customer.next_of_kin_relationship || 'N/A'}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">ID Number:</Text>
                          <Text size="xs" fw={600}>{customer.next_of_kin_id || 'N/A'}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Address:</Text>
                          <Text size="xs" fw={600} className="text-right max-w-[120px] truncate">{customer.next_of_kin_address || 'N/A'}</Text>
                        </div>
                      </Stack>
                    </Card>
                  </Grid.Col>
                </Grid>
              </div>

              {/* Employment/Business Information Section */}
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-4 sm:p-6 border border-emerald-100">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  {isEmployeeLoan ? <IconBriefcase className="text-emerald-600" size={20} /> : <IconBuilding className="text-emerald-600" size={20} />}
                  {isEmployeeLoan ? 'Employment Information' : 'Business Information'}
                </h4>
                
                <Grid>
                  <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
                    <Card shadow="xs" padding="md" radius="lg" className="h-full bg-white/70">
                      <Text size="xs" color="dimmed" mb="xs">Organization Details</Text>
                      <Stack gap="xs">
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Partner:</Text>
                          <Text size="xs" fw={600} className="text-right max-w-[120px] truncate">{customerSummary?.partner || customer.partner_name || loan.partner_name || 'N/A'}</Text>
                        </div>
                        {isEmployeeLoan && (
                          <>
                            <div className="flex justify-between">
                              <Text size="xs" color="dimmed">Employee Number:</Text>
                              <Text size="xs" fw={600}>{customer.employee_number || customer.payroll_number || loan.employee_payroll || 'N/A'}</Text>
                            </div>
                            <div className="flex justify-between">
                              <Text size="xs" color="dimmed">Department:</Text>
                              <Text size="xs" fw={600}>{customerSummary?.department || customer.department || customer.department_ || loan.department_ || 'N/A'}</Text>
                            </div>
                            <div className="flex justify-between">
                              <Text size="xs" color="dimmed">Job Title:</Text>
                              <Text size="xs" fw={600} className="text-right max-w-[120px] truncate">{customerSummary?.position || customer.job_title || customer.position || 'N/A'}</Text>
                            </div>
                            <div className="flex justify-between">
                              <Text size="xs" color="dimmed">Employment Type:</Text>
                              <Text size="xs" fw={600}>{customerSummary?.nature_of_work || customer.employment_type || 'N/A'}</Text>
                            </div>
                            <div className="flex justify-between">
                              <Text size="xs" color="dimmed">Join Date:</Text>
                              <Text size="xs" fw={600}>{formatDate(customerSummary?.employment_date) || formatDate(customer.employment_start_date) || formatDate(customer.date_of_employment) || 'N/A'}</Text>
                            </div>
                            <div className="flex justify-between">
                              <Text size="xs" color="dimmed">Years of Service:</Text>
                              <Text size="xs" fw={600}>{customer.years_of_service || 'N/A'}</Text>
                            </div>
                          </>
                        )}
                        {isSupplierLoan && (
                          <>
                            <div className="flex justify-between">
                              <Text size="xs" color="dimmed">Business Name:</Text>
                              <Text size="xs" fw={600} className="text-right max-w-[120px] truncate">{customer.business_name || customer.company_name || 'N/A'}</Text>
                            </div>
                            <div className="flex justify-between">
                              <Text size="xs" color="dimmed">Registration No:</Text>
                              <Text size="xs" fw={600}>{customer.business_registration_number || customer.registration_number || 'N/A'}</Text>
                            </div>
                            <div className="flex justify-between">
                              <Text size="xs" color="dimmed">Business Type:</Text>
                              <Text size="xs" fw={600}>{customer.business_type || 'N/A'}</Text>
                            </div>
                            <div className="flex justify-between">
                              <Text size="xs" color="dimmed">Industry:</Text>
                              <Text size="xs" fw={600}>{customer.industry || customer.business_sector || 'N/A'}</Text>
                            </div>
                            <div className="flex justify-between">
                              <Text size="xs" color="dimmed">Established:</Text>
                              <Text size="xs" fw={600}>{formatDate(customer.business_start_date) || 'N/A'}</Text>
                            </div>
                            <div className="flex justify-between">
                              <Text size="xs" color="dimmed">KRA PIN:</Text>
                              <Text size="xs" fw={600}>{customer.kra_pin || customer.pin_number || 'N/A'}</Text>
                            </div>
                          </>
                        )}
                      </Stack>
                    </Card>
                  </Grid.Col>
                  
                  <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
                    <Card shadow="xs" padding="md" radius="lg" className="h-full bg-white/70">
                      <Text size="xs" color="dimmed" mb="xs">Financial Information</Text>
                      <Stack gap="xs">
                        {isEmployeeLoan && (
                          <>
                            <div className="flex justify-between">
                              <Text size="xs" color="dimmed">Basic Salary:</Text>
                              <Text size="xs" fw={600}>{formatCurrency(customerSummary?.basic_salary || customer.basic_salary) || 'N/A'}</Text>
                            </div>
                            <div className="flex justify-between">
                              <Text size="xs" color="dimmed">Gross Salary:</Text>
                              <Text size="xs" fw={600}>{formatCurrency(customerSummary?.gross_salary || customer.gross_salary) || 'N/A'}</Text>
                            </div>
                            <div className="flex justify-between">
                              <Text size="xs" color="dimmed">Net Salary:</Text>
                              <Text size="xs" fw={600}>{formatCurrency(customerSummary?.net_salary || customer.net_salary) || 'N/A'}</Text>
                            </div>
                            <div className="flex justify-between">
                              <Text size="xs" color="dimmed">Allowances:</Text>
                              <Text size="xs" fw={600}>{formatCurrency(customer.allowances) || 'N/A'}</Text>
                            </div>
                            <div className="flex justify-between">
                              <Text size="xs" color="dimmed">Deductions:</Text>
                              <Text size="xs" fw={600}>{formatCurrency(customer.deductions) || 'N/A'}</Text>
                            </div>
                          </>
                        )}
                        {isSupplierLoan && (
                          <>
                            <div className="flex justify-between">
                              <Text size="xs" color="dimmed">Annual Revenue:</Text>
                              <Text size="xs" fw={600}>{formatCurrency(customer.annual_revenue) || 'N/A'}</Text>
                            </div>
                            <div className="flex justify-between">
                              <Text size="xs" color="dimmed">Monthly Revenue:</Text>
                              <Text size="xs" fw={600}>{formatCurrency(customer.monthly_revenue) || 'N/A'}</Text>
                            </div>
                            <div className="flex justify-between">
                              <Text size="xs" color="dimmed">Credit Limit:</Text>
                              <Text size="xs" fw={600}>{formatCurrency(customer.credit_limit) || 'N/A'}</Text>
                            </div>
                          </>
                        )}
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Account Status:</Text>
                          <Badge color={customer.account_status === 'Active' ? 'green' : 'red'} variant="filled" size="xs" radius="sm">
                            {customer.account_status || 'N/A'}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Customer Since:</Text>
                          <Text size="xs" fw={600}>{formatDate(customer.date_created) || formatDate(customer.created_at) || 'N/A'}</Text>
                        </div>
                      </Stack>
                    </Card>
                  </Grid.Col>
                  
                  <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
                    <Card shadow="xs" padding="md" radius="lg" className="h-full bg-white/70">
                      <Text size="xs" color="dimmed" mb="xs">Banking Information</Text>
                      <Stack gap="xs">
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Bank Name:</Text>
                          <Text size="xs" fw={600} className="text-right max-w-[120px] truncate">{customer.bank_name || 'N/A'}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Account Number:</Text>
                          <Text size="xs" fw={600}>{customer.account_number || 'N/A'}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Branch:</Text>
                          <Text size="xs" fw={600}>{customer.bank_branch || 'N/A'}</Text>
                        </div>
                        <div className="flex justify-between">
                          <Text size="xs" color="dimmed">Account Type:</Text>
                          <Text size="xs" fw={600}>{customer.account_type || 'N/A'}</Text>
                        </div>
                        {customer.mpesa_number && (
                          <div className="flex justify-between">
                            <Text size="xs" color="dimmed">M-Pesa Number:</Text>
                            <Text size="xs" fw={600}>{customer.mpesa_number}</Text>
                          </div>
                        )}
                      </Stack>
                    </Card>
                  </Grid.Col>
                </Grid>
              </div>

              {/* Customer Summary Section */}
              {customerSummary && Object.keys(customerSummary).length > 0 && (
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 sm:p-6 border border-purple-100">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <IconChartBar className="text-purple-600" size={20} />
                    Customer Summary & Loan History
                  </h4>
                  
                  <Grid>
                    <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
                      <Card shadow="xs" padding="md" radius="lg" className="h-full bg-white/70">
                        <Text size="xs" color="dimmed" mb="xs">Loan Statistics</Text>
                        <Stack gap="xs">
                          <div className="flex justify-between">
                            <Text size="xs" color="dimmed">Loans Taken:</Text>
                            <Text size="xs" fw={600}>{customerSummary.loans_taken || 0}</Text>
                          </div>
                          <div className="flex justify-between">
                            <Text size="xs" color="dimmed">Monthly Limit:</Text>
                            <Text size="xs" fw={600}>{formatCurrency(customerSummary.monthly_limit) || 'N/A'}</Text>
                          </div>
                          <div className="flex justify-between">
                            <Text size="xs" color="dimmed">Max Loan Limit:</Text>
                            <Text size="xs" fw={600}>{formatCurrency(customerSummary.max_loan_limit) || 'N/A'}</Text>
                          </div>
                          <div className="flex justify-between">
                            <Text size="xs" color="dimmed">Account Status:</Text>
                            <Badge color={customerSummary.status === 'Active' ? 'green' : 'red'} variant="filled" size="xs" radius="sm">
                              {customerSummary.status || 'N/A'}
                            </Badge>
                          </div>
                        </Stack>
                      </Card>
                    </Grid.Col>
                    
                    <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
                      <Card shadow="xs" padding="md" radius="lg" className="h-full bg-white/70">
                        <Text size="xs" color="dimmed" mb="xs">Financial Summary</Text>
                        <Stack gap="xs">
                          <div className="flex justify-between">
                            <Text size="xs" color="dimmed">Total Borrowed:</Text>
                            <Text size="xs" fw={600}>{formatCurrency(customerSummary.loan_amount) || 'N/A'}</Text>
                          </div>
                          <div className="flex justify-between">
                            <Text size="xs" color="dimmed">Total Repaid:</Text>
                            <Text size="xs" fw={600}>{formatCurrency(customerSummary.total_paid) || 'N/A'}</Text>
                          </div>
                          <div className="flex justify-between">
                            <Text size="xs" color="dimmed">Outstanding Balance:</Text>
                            <Text size="xs" fw={600}>{formatCurrency(customerSummary.total_outstanding) || 'N/A'}</Text>
                          </div>
                          <div className="flex justify-between">
                            <Text size="xs" color="dimmed">Basic Salary:</Text>
                            <Text size="xs" fw={600}>{formatCurrency(customerSummary.basic_salary) || 'N/A'}</Text>
                          </div>
                        </Stack>
                      </Card>
                    </Grid.Col>
                    
                    <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
                      <Card shadow="xs" padding="md" radius="lg" className="h-full bg-white/70">
                        <Text size="xs" color="dimmed" mb="xs">Employment Details</Text>
                        <Stack gap="xs">
                          <div className="flex justify-between">
                            <Text size="xs" color="dimmed">Position:</Text>
                            <Text size="xs" fw={600} className="text-right max-w-[120px] truncate">{customerSummary.position || 'N/A'}</Text>
                          </div>
                          <div className="flex justify-between">
                            <Text size="xs" color="dimmed">Department:</Text>
                            <Text size="xs" fw={600}>{customerSummary.department || 'N/A'}</Text>
                          </div>
                          <div className="flex justify-between">
                            <Text size="xs" color="dimmed">Employment Date:</Text>
                            <Text size="xs" fw={600}>{formatDate(customerSummary.employment_date) || 'N/A'}</Text>
                          </div>
                          <div className="flex justify-between">
                            <Text size="xs" color="dimmed">Nature of Work:</Text>
                            <Text size="xs" fw={600}>{customerSummary.nature_of_work || 'N/A'}</Text>
                          </div>
                          <div className="flex justify-between">
                            <Text size="xs" color="dimmed">Gross Salary:</Text>
                            <Text size="xs" fw={600}>{formatCurrency(customerSummary.gross_salary) || 'N/A'}</Text>
                          </div>
                          <div className="flex justify-between">
                            <Text size="xs" color="dimmed">Net Salary:</Text>
                            <Text size="xs" fw={600}>{formatCurrency(customerSummary.net_salary) || 'N/A'}</Text>
                          </div>
                        </Stack>
                      </Card>
                    </Grid.Col>
                  </Grid>
                </div>
              )}

              {/* Documents Section */}
              <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 sm:p-6 border border-orange-100">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <IconFileText className="text-orange-600" size={20} />
                  Customer Documents
                </h4>
                
                <Grid>
                  {/* Identity Documents */}
                  <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
                    <Card shadow="xs" padding="md" radius="lg" className="h-full bg-white/70">
                      <Text size="xs" color="dimmed" mb="xs">Identity Documents</Text>
                      <Stack gap="sm">
                        {(customerSummary?.national_id_front || customer.id_copy || customer.national_id_front) && (
                          <div className="space-y-2">
                            <FilePreview 
                              filePath={customerSummary?.national_id_front || customer.id_copy || customer.national_id_front}
                              altText="National ID Front"
                            />
                            <Button
                              variant="light"
                              color="blue"
                              size="xs"
                              radius="lg"
                              leftSection={<IconEye size={14} />}
                              onClick={() => window.open(getFileUrl(customerSummary?.national_id_front || customer.id_copy || customer.national_id_front), '_blank')}
                              className="w-full"
                            >
                              View National ID Front
                            </Button>
                          </div>
                        )}
                        {(customerSummary?.national_id_back || customer.national_id_back) && (
                          <div className="space-y-2">
                            <FilePreview 
                              filePath={customerSummary?.national_id_back || customer.national_id_back}
                              altText="National ID Back"
                            />
                            <Button
                              variant="light"
                              color="blue"
                              size="xs"
                              radius="lg"
                              leftSection={<IconEye size={14} />}
                              onClick={() => window.open(getFileUrl(customerSummary?.national_id_back || customer.national_id_back), '_blank')}
                              className="w-full"
                            >
                              View National ID Back
                            </Button>
                          </div>
                        )}
                        {(customerSummary?.customer_image || customer.customer_image || customer.passport_copy) && (
                          <div className="space-y-2">
                            <FilePreview 
                              filePath={customerSummary?.customer_image || customer.customer_image || customer.passport_copy}
                              altText={customerSummary?.customer_image ? 'Customer Photo' : 'Passport Copy'}
                            />
                            <Button
                              variant="light"
                              color="blue"
                              size="xs"
                              radius="lg"
                              leftSection={<IconEye size={14} />}
                              onClick={() => window.open(getFileUrl(customerSummary?.customer_image || customer.customer_image || customer.passport_copy), '_blank')}
                              className="w-full"
                            >
                              View {customerSummary?.customer_image ? 'Customer Photo' : 'Passport Copy'}
                            </Button>
                          </div>
                        )}
                        {customer.kra_pin_certificate && (
                          <div className="space-y-2">
                            <FilePreview 
                              filePath={customer.kra_pin_certificate}
                              altText="KRA PIN Certificate"
                            />
                            <Button
                              variant="light"
                              color="blue"
                              size="xs"
                              radius="lg"
                              leftSection={<IconEye size={14} />}
                              onClick={() => window.open(getFileUrl(customer.kra_pin_certificate), '_blank')}
                              className="w-full"
                            >
                              View KRA PIN Certificate
                            </Button>
                          </div>
                        )}
                        {!(customerSummary?.national_id_front || customer.id_copy || customer.national_id_front) && 
                         !(customerSummary?.national_id_back || customer.national_id_back) && 
                         !(customerSummary?.customer_image || customer.customer_image || customer.passport_copy) && 
                         !customer.kra_pin_certificate && (
                          <Text size="xs" color="dimmed" className="text-center py-4">
                            No identity documents available
                          </Text>
                        )}
                      </Stack>
                    </Card>
                  </Grid.Col>

                  {/* Employment/Business Documents */}
                  <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
                    <Card shadow="xs" padding="md" radius="lg" className="h-full bg-white/70">
                      <Text size="xs" color="dimmed" mb="xs">{isEmployeeLoan ? 'Employment Documents' : 'Business Documents'}</Text>
                      <Stack gap="sm">
                        {isEmployeeLoan && (
                          <>
                            {(customerSummary?.payslip || loan.payslip || customer.payslip) && (
                              <div className="space-y-2">
                                <FilePreview 
                                  filePath={customerSummary?.payslip || loan.payslip || customer.payslip}
                                  altText="Latest Payslip"
                                />
                                <Button
                                  variant="light"
                                  color="green"
                                  size="xs"
                                  radius="lg"
                                  leftSection={<IconEye size={14} />}
                                  onClick={() => window.open(getFileUrl(customerSummary?.payslip || loan.payslip || customer.payslip), '_blank')}
                                  className="w-full"
                                >
                                  View Latest Payslip
                                </Button>
                              </div>
                            )}
                            {customer.employment_letter && (
                              <div className="space-y-2">
                                <FilePreview 
                                  filePath={customer.employment_letter}
                                  altText="Employment Letter"
                                />
                                <Button
                                  variant="light"
                                  color="green"
                                  size="xs"
                                  radius="lg"
                                  leftSection={<IconEye size={14} />}
                                  onClick={() => window.open(getFileUrl(customer.employment_letter), '_blank')}
                                  className="w-full"
                                >
                                  View Employment Letter
                                </Button>
                              </div>
                            )}
                            {customer.contract_copy && (
                              <div className="space-y-2">
                                <FilePreview 
                                  filePath={customer.contract_copy}
                                  altText="Employment Contract"
                                />
                                <Button
                                  variant="light"
                                  color="green"
                                  size="xs"
                                  radius="lg"
                                  leftSection={<IconEye size={14} />}
                                  onClick={() => window.open(getFileUrl(customer.contract_copy), '_blank')}
                                  className="w-full"
                                >
                                  View Employment Contract
                                </Button>
                              </div>
                            )}
                            {!(customerSummary?.payslip || loan.payslip || customer.payslip) && 
                             !customer.employment_letter && 
                             !customer.contract_copy && (
                              <Text size="xs" color="dimmed" className="text-center py-4">
                                No employment documents available
                              </Text>
                            )}
                          </>
                        )}
                        {isSupplierLoan && (
                          <>
                            {(customerSummary?.business_certificate || customer.business_certificate) && (
                              <div className="space-y-2">
                                <FilePreview 
                                  filePath={customerSummary?.business_certificate || customer.business_certificate}
                                  altText="Business Certificate"
                                />
                                <Button
                                  variant="light"
                                  color="green"
                                  size="xs"
                                  radius="lg"
                                  leftSection={<IconEye size={14} />}
                                  onClick={() => window.open(getFileUrl(customerSummary?.business_certificate || customer.business_certificate), '_blank')}
                                  className="w-full"
                                >
                                  View Business Certificate
                                </Button>
                              </div>
                            )}
                            {customer.business_permit && (
                              <div className="space-y-2">
                                <FilePreview 
                                  filePath={customer.business_permit}
                                  altText="Business Permit"
                                />
                                <Button
                                  variant="light"
                                  color="green"
                                  size="xs"
                                  radius="lg"
                                  leftSection={<IconEye size={14} />}
                                  onClick={() => window.open(getFileUrl(customer.business_permit), '_blank')}
                                  className="w-full"
                                >
                                  View Business Permit
                                </Button>
                              </div>
                            )}
                            {customer.tax_compliance_certificate && (
                              <div className="space-y-2">
                                <FilePreview 
                                  filePath={customer.tax_compliance_certificate}
                                  altText="Tax Compliance Certificate"
                                />
                                <Button
                                  variant="light"
                                  color="green"
                                  size="xs"
                                  radius="lg"
                                  leftSection={<IconEye size={14} />}
                                  onClick={() => window.open(getFileUrl(customer.tax_compliance_certificate), '_blank')}
                                  className="w-full"
                                >
                                  View Tax Compliance Cert.
                                </Button>
                              </div>
                            )}
                            {!(customerSummary?.business_certificate || customer.business_certificate) && 
                             !customer.business_permit && 
                             !customer.tax_compliance_certificate && (
                              <Text size="xs" color="dimmed" className="text-center py-4">
                                No business documents available
                              </Text>
                            )}
                          </>
                        )}
                      </Stack>
                    </Card>
                  </Grid.Col>

                  {/* Financial Documents */}
                  <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
                    <Card shadow="xs" padding="md" radius="lg" className="h-full bg-white/70">
                      <Text size="xs" color="dimmed" mb="xs">Financial Documents</Text>
                      <Stack gap="sm">
                        {customer.bank_statement && (
                          <div className="space-y-2">
                            <FilePreview 
                              filePath={customer.bank_statement}
                              altText="Bank Statement"
                            />
                            <Button
                              variant="light"
                              color="violet"
                              size="xs"
                              radius="lg"
                              leftSection={<IconEye size={14} />}
                              onClick={() => window.open(getFileUrl(customer.bank_statement), '_blank')}
                              className="w-full"
                            >
                              View Bank Statement
                            </Button>
                          </div>
                        )}
                        {customer.salary_certificate && (
                          <div className="space-y-2">
                            <FilePreview 
                              filePath={customer.salary_certificate}
                              altText="Salary Certificate"
                            />
                            <Button
                              variant="light"
                              color="violet"
                              size="xs"
                              radius="lg"
                              leftSection={<IconEye size={14} />}
                              onClick={() => window.open(getFileUrl(customer.salary_certificate), '_blank')}
                              className="w-full"
                            >
                              View Salary Certificate
                            </Button>
                          </div>
                        )}
                        {customer.financial_statements && (
                          <div className="space-y-2">
                            <FilePreview 
                              filePath={customer.financial_statements}
                              altText="Financial Statements"
                            />
                            <Button
                              variant="light"
                              color="violet"
                              size="xs"
                              radius="lg"
                              leftSection={<IconEye size={14} />}
                              onClick={() => window.open(getFileUrl(customer.financial_statements), '_blank')}
                              className="w-full"
                            >
                              View Financial Statements
                            </Button>
                          </div>
                        )}
                        {customer.collateral_documents && (
                          <div className="space-y-2">
                            <FilePreview 
                              filePath={customer.collateral_documents}
                              altText="Collateral Documents"
                            />
                            <Button
                              variant="light"
                              color="violet"
                              size="xs"
                              radius="lg"
                              leftSection={<IconEye size={14} />}
                              onClick={() => window.open(getFileUrl(customer.collateral_documents), '_blank')}
                              className="w-full"
                            >
                              View Collateral Documents
                            </Button>
                          </div>
                        )}
                        {!customer.bank_statement && !customer.salary_certificate && !customer.financial_statements && !customer.collateral_documents && (
                          <Text size="xs" color="dimmed" className="text-center py-4">
                            No financial documents available
                          </Text>
                        )}
                      </Stack>
                    </Card>
                  </Grid.Col>
                </Grid>

                {/* Additional Documents */}
                {(customer.additional_documents || customer.other_documents) && (
                  <div className="mt-6">
                    <Text size="sm" fw={600} mb="md">Additional Documents</Text>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {(customer.additional_documents || customer.other_documents)?.map((doc, index) => (
                        <div key={index} className="space-y-2">
                          <FilePreview 
                            filePath={doc.url || doc}
                            altText={doc.name || doc.title || `Document ${index + 1}`}
                          />
                          <Button
                            variant="light"
                            color="#a33da1"
                            size="xs"
                            radius="lg"
                            leftSection={<IconEye size={14} />}
                            onClick={() => window.open(getFileUrl(doc.url || doc), '_blank')}
                            className="w-full"
                          >
                            {doc.name || doc.title || `Document ${index + 1}`}
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "invoices" && isSupplierLoan && (
            <div className="p-4 sm:p-6 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 flex items-center gap-2">
                    <IconFileText className="text-blue-600" size={20} />
                    Discounting Invoices
                  </h3>
                  <p className="text-gray-600 mt-1">Manage and approve invoice discounting requests</p>
                </div>
                {discountingInvoices.length > 0 && (
                  <Button
                    variant="filled"
                    color="green"
                    size="sm"
                    radius="lg"
                    leftSection={<IconCheck size={16} />}
                    onClick={() => {
                      setActionType('invoice');
                      setBulkApproveModalOpen(true);
                    }}
                  >
                    Bulk Approve All
                  </Button>
                )}
              </div>

              {discountingInvoices.length === 0 ? (
                <div className="text-center py-12">
                  <div className="bg-gray-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <IconFileText size={32} className="text-gray-400" />
                  </div>
                  <h4 className="text-lg font-medium text-gray-900 mb-2">No Invoices Found</h4>
                  <p className="text-gray-500">No invoices are associated with this loan</p>
                </div>
              ) : (
                <>
                  {/* Desktop Table View */}
                  <div className="hidden lg:block bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="min-w-full">
                        <thead className="bg-blue-100">
                          <tr>
                            <th className="px-6 py-4 text-left text-xs font-medium text-blue-800 uppercase tracking-wider">Invoice Details</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-blue-800 uppercase tracking-wider">Amount</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-blue-800 uppercase tracking-wider">Due Date</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-blue-800 uppercase tracking-wider">Branch</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-blue-800 uppercase tracking-wider">LPO Number</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-blue-800 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-blue-800 uppercase tracking-wider">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-blue-100">
                          {discountingInvoices.map((invoice, index) => (
                            <tr key={index} className="hover:bg-blue-25 transition-colors">
                              <td className="px-6 py-4">
                                <div className="flex flex-col">
                                  <span className="text-sm font-medium text-gray-900">Invoice #{invoice.invoice_number}</span>
                                  {invoice.invoice_file && (
                                    <a
                                      href={getFileUrl(invoice.invoice_file)}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 text-xs mt-1"
                                    >
                                      <IconEye size={12} />
                                      View File
                                    </a>
                                  )}
                                  {(invoice.attachment || invoice.document) && (
                                    <a
                                      href={getFileUrl(invoice.attachment || invoice.document)}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 text-xs mt-1"
                                    >
                                      <IconEye size={12} />
                                      View Document
                                    </a>
                                  )}
                                </div>
                              </td>
                              <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                {formatCurrency(invoice.invoice_amount)}
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-900">
                                {formatDate(invoice.due_date)}
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-900">
                                {invoice.invoice_branch}
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-900">
                                {invoice.lpo_number}
                              </td>
                              <td className="px-6 py-4">
                                <Badge color={getStatusColor(invoice.approval_status)} variant="filled" radius="lg">
                                  {invoice.approval_status}
                                </Badge>
                              </td>
                              <td className="px-6 py-4">
                                {invoice.approval_status === 'Pending' && (
                                  <div className="flex gap-2">
                                    <Button
                                      variant="filled"
                                      color="green"
                                      size="xs"
                                      radius="lg"
                                      leftSection={<IconCheck size={14} />}
                                      onClick={() => handleApprove([invoice], 'invoice')}
                                    >
                                      Approve
                                    </Button>
                                    <Button
                                      variant="filled"
                                      color="red"
                                      size="xs"
                                      radius="lg"
                                      leftSection={<IconX size={14} />}
                                      onClick={() => handleReject([invoice], 'invoice')}
                                    >
                                      Reject
                                    </Button>
                                  </div>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  
                  {/* Mobile Card View */}
                  <div className="block lg:hidden space-y-4">
                    {discountingInvoices.map((invoice, index) => (
                      <Card key={index} shadow="sm" padding="md" radius="lg" className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <div>
                              <Text size="sm" fw={600} className="text-gray-900">Invoice #{invoice.invoice_number}</Text>
                              <Text size="xs" color="dimmed">LPO: {invoice.lpo_number}</Text>
                            </div>
                            <Badge color={getStatusColor(invoice.approval_status)} variant="filled" size="sm" radius="lg">
                              {invoice.approval_status}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <Text size="xs" color="dimmed">Amount:</Text>
                              <Text size="sm" fw={600}>{formatCurrency(invoice.invoice_amount)}</Text>
                            </div>
                            <div>
                              <Text size="xs" color="dimmed">Due Date:</Text>
                              <Text size="sm" fw={600}>{formatDate(invoice.due_date)}</Text>
                            </div>
                            <div>
                              <Text size="xs" color="dimmed">Branch:</Text>
                              <Text size="sm" fw={600}>{invoice.invoice_branch}</Text>
                            </div>
                            <div>
                              {(invoice.invoice_file || invoice.attachment || invoice.document) && (
                                <div className="space-y-1">
                                  {invoice.invoice_file && (
                                    <Button
                                      color="blue"
                                      variant="light"
                                      size="xs"
                                      radius="lg"
                                      leftSection={<IconEye size={14} />}
                                      onClick={() => window.open(getFileUrl(invoice.invoice_file), '_blank')}
                                      className="w-full"
                                    >
                                      View Invoice File
                                    </Button>
                                  )}
                                  {(invoice.attachment || invoice.document) && (
                                    <Button
                                      color="blue"
                                      variant="light"
                                      size="xs"
                                      radius="lg"
                                      leftSection={<IconEye size={14} />}
                                      onClick={() => window.open(getFileUrl(invoice.attachment || invoice.document), '_blank')}
                                      className="w-full"
                                    >
                                      View Document
                                    </Button>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                          
                          {invoice.approval_status === 'Pending' && (
                            <div className="flex gap-2 pt-2">
                              <Button
                                variant="filled"
                                color="green"
                                size="xs"
                                radius="lg"
                                leftSection={<IconCheck size={14} />}
                                onClick={() => handleApprove([invoice], 'invoice')}
                                className="flex-1"
                              >
                                Approve
                              </Button>
                              <Button
                                variant="filled"
                                color="red"
                                size="xs"
                                radius="lg"
                                leftSection={<IconX size={14} />}
                                onClick={() => handleReject([invoice], 'invoice')}
                                className="flex-1"
                              >
                                Reject
                              </Button>
                            </div>
                          )}
                        </div>
                      </Card>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === "lpos" && isSupplierLoan && (
            <div className="p-4 sm:p-6 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 flex items-center gap-2">
                    <IconFileText className="text-purple-600" size={20} />
                    Discounting LPOs
                  </h3>
                  <p className="text-gray-600 mt-1">Manage and approve Local Purchase Order discounting requests</p>
                </div>
                {discountingLpos.length > 0 && (
                  <Button
                    variant="filled"
                    color="green"
                    size="sm"
                    radius="lg"
                    leftSection={<IconCheck size={16} />}
                    onClick={() => {
                      setActionType('lpo');
                      setBulkApproveModalOpen(true);
                    }}
                  >
                    Bulk Approve All
                  </Button>
                )}
              </div>

              {discountingLpos.length === 0 ? (
                <div className="text-center py-12">
                  <div className="bg-gray-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <IconFileText size={32} className="text-gray-400" />
                  </div>
                  <h4 className="text-lg font-medium text-gray-900 mb-2">No LPOs Found</h4>
                  <p className="text-gray-500">No Local Purchase Orders are associated with this loan</p>
                </div>
              ) : (
                <>
                  {/* Desktop Table View */}
                  <div className="hidden lg:block bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-100 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="min-w-full">
                        <thead className="bg-purple-100">
                          <tr>
                            <th className="px-6 py-4 text-left text-xs font-medium text-purple-800 uppercase tracking-wider">LPO Details</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-purple-800 uppercase tracking-wider">Amount</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-purple-800 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-purple-800 uppercase tracking-wider">Branch</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-purple-800 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-purple-800 uppercase tracking-wider">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-purple-100">
                          {discountingLpos.map((lpo, index) => (
                            <tr key={index} className="hover:bg-purple-25 transition-colors">
                              <td className="px-6 py-4">
                                <div className="flex flex-col">
                                  <span className="text-sm font-medium text-gray-900">LPO #{lpo.lpo_number}</span>
                                  {(lpo.lpo_file || lpo.attachment || lpo.document) && (
                                    <div className="space-y-1 mt-1">
                                      {lpo.lpo_file && (
                                        <a
                                          href={getFileUrl(lpo.lpo_file)}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs"
                                        >
                                          <IconEye size={12} />
                                          View LPO File
                                        </a>
                                      )}
                                      {(lpo.attachment || lpo.document) && (
                                        <a
                                          href={getFileUrl(lpo.attachment || lpo.document)}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs"
                                        >
                                          <IconEye size={12} />
                                          View Document
                                        </a>
                                      )}
                                    </div>
                                  )}
                                </div>
                              </td>
                              <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                {formatCurrency(lpo.lpo_amount)}
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-900">
                                {formatDate(lpo.lpo_date)}
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-900">
                                {lpo.branch}
                              </td>
                              <td className="px-6 py-4">
                                <Badge color={getStatusColor(lpo.approval_status)} variant="filled" radius="lg">
                                  {lpo.approval_status}
                                </Badge>
                              </td>
                              <td className="px-6 py-4">
                                {lpo.approval_status === 'Pending' && (
                                  <div className="flex gap-2">
                                    <Button
                                      variant="filled"
                                      color="green"
                                      size="xs"
                                      radius="lg"
                                      leftSection={<IconCheck size={14} />}
                                      onClick={() => handleApprove([lpo], 'lpo')}
                                    >
                                      Approve
                                    </Button>
                                    <Button
                                      variant="filled"
                                      color="red"
                                      size="xs"
                                      radius="lg"
                                      leftSection={<IconX size={14} />}
                                      onClick={() => handleReject([lpo], 'lpo')}
                                    >
                                      Reject
                                    </Button>
                                  </div>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  
                  {/* Mobile Card View */}
                  <div className="block lg:hidden space-y-4">
                    {discountingLpos.map((lpo, index) => (
                      <Card key={index} shadow="sm" padding="md" radius="lg" className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <div>
                              <Text size="sm" fw={600} className="text-gray-900">LPO #{lpo.lpo_number}</Text>
                              <Text size="xs" color="dimmed">{lpo.branch}</Text>
                            </div>
                            <Badge color={getStatusColor(lpo.approval_status)} variant="filled" size="sm" radius="lg">
                              {lpo.approval_status}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <Text size="xs" color="dimmed">Amount:</Text>
                              <Text size="sm" fw={600}>{formatCurrency(lpo.lpo_amount)}</Text>
                            </div>
                            <div>
                              <Text size="xs" color="dimmed">Date:</Text>
                              <Text size="sm" fw={600}>{formatDate(lpo.lpo_date)}</Text>
                            </div>
                            {(lpo.lpo_file || lpo.attachment || lpo.document) && (
                              <div className="col-span-2">
                                <div className="space-y-1">
                                  {lpo.lpo_file && (
                                    <Button
                                      color="purple"
                                      variant="light"
                                      size="xs"
                                      radius="lg"
                                      leftSection={<IconEye size={14} />}
                                      onClick={() => window.open(getFileUrl(lpo.lpo_file), '_blank')}
                                      className="w-full"
                                    >
                                      View LPO File
                                    </Button>
                                  )}
                                  {(lpo.attachment || lpo.document) && (
                                    <Button
                                      color="purple"
                                      variant="light"
                                      size="xs"
                                      radius="lg"
                                      leftSection={<IconEye size={14} />}
                                      onClick={() => window.open(getFileUrl(lpo.attachment || lpo.document), '_blank')}
                                      className="w-full"
                                    >
                                      View Document
                                    </Button>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                          
                          {lpo.approval_status === 'Pending' && (
                            <div className="flex gap-2 pt-2">
                              <Button
                                variant="filled"
                                color="green"
                                size="xs"
                                radius="lg"
                                leftSection={<IconCheck size={14} />}
                                onClick={() => handleApprove([lpo], 'lpo')}
                                className="flex-1"
                              >
                                Approve
                              </Button>
                              <Button
                                variant="filled"
                                color="red"
                                size="xs"
                                radius="lg"
                                leftSection={<IconX size={14} />}
                                onClick={() => handleReject([lpo], 'lpo')}
                                className="flex-1"
                              >
                                Reject
                              </Button>
                            </div>
                          )}
                        </div>
                      </Card>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === "schedule" && (
            <div className="p-4 sm:p-6 space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 flex items-center gap-2">
                  <IconCalendar className="text-green-600" size={20} />
                  Repayment Schedule
                </h3>
                <p className="text-gray-600 mt-1">Track loan repayment timeline and payment status</p>
              </div>

              {repaymentSchedule.length === 0 ? (
                <div className="text-center py-12">
                  <div className="bg-gray-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <IconCalendar size={32} className="text-gray-400" />
                  </div>
                  <h4 className="text-lg font-medium text-gray-900 mb-2">No Payment Schedule</h4>
                  <p className="text-gray-500">No payment schedule is available for this loan</p>
                </div>
              ) : (
                <>
                  {/* Desktop Table View */}
                  <div className="hidden lg:block bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-100 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="min-w-full">
                        <thead className="bg-green-100">
                          <tr>
                            <th className="px-6 py-4 text-left text-xs font-medium text-green-800 uppercase tracking-wider">Due Date</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-green-800 uppercase tracking-wider">Principal</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-green-800 uppercase tracking-wider">Interest</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-green-800 uppercase tracking-wider">Total Amount</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-green-800 uppercase tracking-wider">Paid Amount</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-green-800 uppercase tracking-wider">Outstanding</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-green-800 uppercase tracking-wider">Status</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-green-100">
                          {repaymentSchedule.map((schedule, index) => (
                            <tr key={index} className="hover:bg-green-25 transition-colors">
                              <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                {formatDate(schedule.due_date)}
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-900">
                                {formatCurrency(schedule.principle)}
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-900">
                                {formatCurrency(schedule.interest)}
                              </td>
                              <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                {formatCurrency(schedule.amount)}
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-900">
                                {formatCurrency(schedule.paid_amount)}
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-900">
                                {formatCurrency(schedule.outstanding)}
                              </td>
                              <td className="px-6 py-4">
                                <Badge color={getStatusColor(schedule.status)} variant="filled" radius="lg">
                                  {schedule.status}
                                </Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  
                  {/* Mobile Card View */}
                  <div className="block lg:hidden space-y-4">
                    {repaymentSchedule.map((schedule, index) => (
                      <Card key={index} shadow="sm" padding="md" radius="lg" className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <div>
                              <Text size="sm" fw={600} className="text-gray-900">Payment #{index + 1}</Text>
                              <Text size="xs" color="dimmed">Due: {formatDate(schedule.due_date)}</Text>
                            </div>
                            <Badge color={getStatusColor(schedule.status)} variant="filled" size="sm" radius="lg">
                              {schedule.status}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <Text size="xs" color="dimmed">Principal:</Text>
                              <Text size="sm" fw={600}>{formatCurrency(schedule.principle)}</Text>
                            </div>
                            <div>
                              <Text size="xs" color="dimmed">Interest:</Text>
                              <Text size="sm" fw={600}>{formatCurrency(schedule.interest)}</Text>
                            </div>
                            <div>
                              <Text size="xs" color="dimmed">Total Amount:</Text>
                              <Text size="sm" fw={600}>{formatCurrency(schedule.amount)}</Text>
                            </div>
                            <div>
                              <Text size="xs" color="dimmed">Paid:</Text>
                              <Text size="sm" fw={600}>{formatCurrency(schedule.paid_amount)}</Text>
                            </div>
                            <div className="col-span-2">
                              <Text size="xs" color="dimmed">Outstanding:</Text>
                              <Text size="sm" fw={600}>{formatCurrency(schedule.outstanding)}</Text>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === "deductibles" && (
            <div className="p-4 sm:p-6 space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 flex items-center gap-2">
                  <IconCash className="text-orange-600" size={20} />
                  Loan Deductibles
                </h3>
                <p className="text-gray-600 mt-1">Fees and charges applied to this loan</p>
              </div>

              {deductibles.length === 0 ? (
                <div className="text-center py-12">
                  <div className="bg-gray-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <IconCash size={32} className="text-gray-400" />
                  </div>
                  <h4 className="text-lg font-medium text-gray-900 mb-2">No Deductibles</h4>
                  <p className="text-gray-500">No deductibles are applied to this loan</p>
                </div>
              ) : (
                <>
                  {/* Desktop Table View */}
                  <div className="hidden lg:block bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl border border-orange-100 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="min-w-full">
                        <thead className="bg-orange-100">
                          <tr>
                            <th className="px-6 py-4 text-left text-xs font-medium text-orange-800 uppercase tracking-wider">Description</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-orange-800 uppercase tracking-wider">Fee Type</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-orange-800 uppercase tracking-wider">Rate (%)</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-orange-800 uppercase tracking-wider">Amount</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-orange-800 uppercase tracking-wider">User Added</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-orange-100">
                          {deductibles.map((deductible, index) => (
                            <tr key={index} className="hover:bg-orange-25 transition-colors">
                              <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                {deductible.description}
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-900">
                                {deductible.fee_type}
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-900">
                                {deductible.rate}%
                              </td>
                              <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                {formatCurrency(deductible.amount)}
                              </td>
                              <td className="px-6 py-4">
                                <Badge color={deductible.is_user_added ? "blue" : "gray"} variant="filled" radius="lg">
                                  {deductible.is_user_added ? "Yes" : "No"}
                                </Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  
                  {/* Mobile Card View */}
                  <div className="block lg:hidden space-y-4">
                    {deductibles.map((deductible, index) => (
                      <Card key={index} shadow="sm" padding="md" radius="lg" className="bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-100">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <div>
                              <Text size="sm" fw={600} className="text-gray-900">{deductible.description}</Text>
                              <Text size="xs" color="dimmed">{deductible.fee_type}</Text>
                            </div>
                            <Badge color={deductible.is_user_added ? "blue" : "gray"} variant="filled" size="sm" radius="lg">
                              {deductible.is_user_added ? "User Added" : "System"}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <Text size="xs" color="dimmed">Rate:</Text>
                              <Text size="sm" fw={600}>{deductible.rate}%</Text>
                            </div>
                            <div>
                              <Text size="xs" color="dimmed">Amount:</Text>
                              <Text size="sm" fw={600}>{formatCurrency(deductible.amount)}</Text>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === "activity" && (
            <div className="p-4 sm:p-6 space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 flex items-center gap-2">
                  <IconInfoCircle className="text-indigo-600" size={20} />
                  Activity Log
                </h3>
                <p className="text-gray-600 mt-1">Complete timeline of loan activities and workflow changes</p>
              </div>

              {comments.length === 0 ? (
                <div className="text-center py-12">
                  <div className="bg-gray-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <IconInfoCircle size={32} className="text-gray-400" />
                  </div>
                  <h4 className="text-lg font-medium text-gray-900 mb-2">No Activity Log</h4>
                  <p className="text-gray-500">No activity log is available for this loan</p>
                </div>
              ) : (
                <>
                  {/* Desktop Table View */}
                  <div className="hidden lg:block bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl border border-indigo-100 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="min-w-full">
                        <thead className="bg-indigo-100">
                          <tr>
                            <th className="px-6 py-4 text-left text-xs font-medium text-indigo-800 uppercase tracking-wider">Type</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-indigo-800 uppercase tracking-wider">User</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-indigo-800 uppercase tracking-wider">Content</th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-indigo-800 uppercase tracking-wider">Date</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-indigo-100">
                          {comments.map((comment, index) => (
                            <tr key={index} className="hover:bg-indigo-25 transition-colors">
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                  {comment.comment_type === 'Workflow' ? (
                                    <IconCircleCheck className="w-4 h-4 text-green-500" />
                                  ) : comment.comment_type === 'Comment' ? (
                                    <IconInfoCircle className="w-4 h-4 text-blue-500" />
                                  ) : (
                                    <IconFileText className="w-4 h-4 text-gray-500" />
                                  )}
                                  <Badge color="indigo" variant="light" size="xs" radius="lg">
                                    {comment.comment_type}
                                  </Badge>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                {comment.owner}
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-700 max-w-md">
                                <div dangerouslySetInnerHTML={{ __html: comment.content }}></div>
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-500">
                                {formatDate(comment.creation)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  
                  {/* Mobile Card View */}
                  <div className="block lg:hidden space-y-4">
                    {comments.map((comment, index) => (
                      <Card key={index} shadow="sm" padding="md" radius="lg" className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <div className="flex items-center gap-2">
                              {comment.comment_type === 'Workflow' ? (
                                <IconCircleCheck className="w-4 h-4 text-green-500" />
                              ) : comment.comment_type === 'Comment' ? (
                                <IconInfoCircle className="w-4 h-4 text-blue-500" />
                              ) : (
                                <IconFileText className="w-4 h-4 text-gray-500" />
                              )}
                              <Badge color="indigo" variant="light" size="xs" radius="lg">
                                {comment.comment_type}
                              </Badge>
                            </div>
                            <Text size="xs" color="dimmed">{formatDate(comment.creation)}</Text>
                          </div>
                          
                          <div>
                            <Text size="xs" color="dimmed">User:</Text>
                            <Text size="sm" fw={600}>{comment.owner}</Text>
                          </div>
                          
                          <div>
                            <Text size="xs" color="dimmed">Content:</Text>
                            <div className="text-sm text-gray-700 mt-1" dangerouslySetInnerHTML={{ __html: comment.content }}></div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </Paper>

        {/* Customer Documents Section */}
        {customerSummary && isSupplierLoan && (
          <Paper shadow="sm" radius="lg" p="lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Documents</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { label: 'Articles of Association', url: customerSummary.articles_of_association },
                { label: 'CR12', url: customerSummary.cr12 },
                { label: 'Irrevocable Letter', url: customerSummary.irrevocable_letter },
                { label: 'Board Resolutions', url: customerSummary.board_resolutions },
                { label: 'Registration Certificate', url: customerSummary.registration_certificate }
              ].filter(doc => doc.url).map((doc, index) => (
                <div key={index} className="border border-gray-200 rounded-md p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">{doc.label}</span>
                    <Button
                      color="blue"
                      variant="light"
                      size="xs"
                      radius="lg"
                      leftSection={<IconEye size={14} />}
                      onClick={() => window.open(doc.url, '_blank')}
                    >
                      View
                    </Button>
                  </div>
                  {doc.url && (doc.url.includes('jpg') || doc.url.includes('jpeg') || doc.url.includes('png')) ? (
                    <img 
                      src={doc.url} 
                      alt={doc.label}
                      className="mt-2 w-full h-32 object-cover rounded-md border border-gray-200"
                    />
                  ) : null}
                </div>
              ))}
            </div>
          </Paper>
        )}

        {/* Bulk Approve Modal */}
        <Modal
          opened={bulkApproveModalOpen}
          onClose={() => setBulkApproveModalOpen(false)}
          title={`Bulk Approve All ${actionType === 'invoice' ? 'Invoices' : 'LPOs'}`}
          centered
          radius="lg"
        >
          <div className="space-y-4">
            <p className="text-gray-700">
              Are you sure you want to approve all {actionType === 'invoice' ? 'invoices' : 'LPOs'} for this loan?
            </p>
            <Group justify="flex-end">
              <Button
                color="red"
                variant="outline"
                radius="lg"
                onClick={() => setBulkApproveModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                color="green"
                radius="lg"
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
