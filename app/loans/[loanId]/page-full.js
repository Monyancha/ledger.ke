"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import EnhancedStatCard from "@/components/ui/enhanced-stat-card";
import ChartWrapper from "@/components/charts/chart-wrapper";
import {
  IconCash,
  IconClock,
  IconTrendingUp,
  IconTrendingDown,
  IconPhone,
  IconMail,
  IconMapPin,
  IconFileText,
  IconCalendar,
  IconUser,
  IconBuildingBank,
  IconCoin,
  IconPercentage,
  IconDownload,
  IconEye,
  IconRefresh,
  IconArrowLeft,
  IconChartLine,
  IconWallet,
  IconCreditCard,
  IconHistory,
  IconReceipt,
  IconReport,
  IconAlertTriangle,
  IconCheck,
  IconX,
  IconInfoCircle,
  IconBriefcase,
  IconCalendarEvent,
  IconTarget,
  IconTrendingDown3,
  IconCircleCheck,
  IconAlertCircle,
  IconClockHour4
} from "@tabler/icons-react";
import { useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { formatNumber } from "@/lib/shared/data-formatters";
import {getLoanDetails} from "@/store/loan/loanSlice";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useSession } from "next-auth/react";
import { useDispatch } from "react-redux";
import store from "@/store/store";
import ApproveModal from "@/components/loan/approve-modal";
import AmendModal from "@/components/loan/amend-modal";
import RejectModal from "@/components/loan/reject-modal";



export default function LoanDetailsPage() {
  const { data: session, status } = useSession();
  const params = useParams();
  const router = useRouter();
  const loanId = params.loan;
  
  const [activeTab, setActiveTab] = useState("overview");
  const [isLoading, setIsLoading] = useState(false);


  // Fetch Loan Details
    const itemStatus = useSelector((state) => state.loan.getLoanDetailsStatus);
    const item = useSelector((state) => state.loan.getLoanDetails);

    // Prepare query params
    useEffect(() => {
      if (!session || status !== "authenticated") return;
  
      const params = { accessToken: session.user.session_id, loanId: loanId };

      store.dispatch(getLoanDetails(params));
    }, [session, status, loanId]);


    console.log("Loan Details:", item);



  // Demo loan data
  const loan = {
    loan_id: loanId || "LN-2025-001234",
    customer_name: "Enock Monyancha",
    customer_id: "CUST-2024-5678",
    customer_phone: "+254712345678",
    customer_email: "enock.monyancha@email.com",
    loan_type: "Salary Advance",
    partner_name: "Ledger.ke Ltd",
    department: "Technology",
    employee_payroll: "EMP-2024-001",
    total_payable_amount: 150000,
    total_repaid_amount: 95000,
    total_outstanding_amount: 55000,
    total_principal: 120000,
    total_interest: 30000,
    principal_in_arrears: 15000,
    interest_in_arrears: 5000,
    days_in_arrears: 12,
    loan_approval_date: "2024-06-15",
    next_due_date: "2025-01-15",
    loan_age: 175,
    loan_age_bracket: "6+ months",
    arrears_days_bracket: "1-30 days",
    flag: "Watch",
    loan_payment_status: "Partly Paid",
    customer_type: "Employee",
    interest_rate: 12.5,
    loan_duration: "12 months",
    monthly_installment: 13500
  };

  // Demo payment history
  const paymentHistory = [
    {
      id: 1,
      created_at: "2024-12-15T10:30:00Z",
      amount: 15000,
      payment_method: "M-Pesa",
      reference: "RK73H2M4N9",
      status: "Successful",
      description: "Monthly installment payment"
    },
    {
      id: 2,
      created_at: "2024-11-15T14:22:00Z",
      amount: 13500,
      payment_method: "Bank Transfer",
      reference: "TXN847291034",
      status: "Successful",
      description: "Monthly installment payment"
    },
    {
      id: 3,
      created_at: "2024-10-15T09:15:00Z",
      amount: 13500,
      payment_method: "M-Pesa",
      reference: "QM85K9L2P7",
      status: "Successful",
      description: "Monthly installment payment"
    },
    {
      id: 4,
      created_at: "2024-09-15T16:45:00Z",
      amount: 13500,
      payment_method: "Payroll Deduction",
      reference: "PAYROLL-092024",
      status: "Successful",
      description: "Monthly installment payment"
    },
    {
      id: 5,
      created_at: "2024-08-15T11:30:00Z",
      amount: 20000,
      payment_method: "Bank Transfer",
      reference: "TXN945821067",
      status: "Successful",
      description: "Partial payment"
    },
    {
      id: 6,
      created_at: "2024-07-15T13:20:00Z",
      amount: 25500,
      payment_method: "M-Pesa",
      reference: "NK92M7H5Q1",
      status: "Successful",
      description: "Initial payment + first installment"
    }
  ];

  // Demo customer loan history
  const customerLoans = [
    {
      loan_id: "LN-2025-001234",
      loan_type: "Salary Advance",
      total_payable_amount: 150000,
      loan_payment_status: "Partly Paid",
      loan_approval_date: "2024-06-15",
      current: true
    },
    {
      loan_id: "LN-2024-008765",
      loan_type: "Business Advance",
      total_payable_amount: 75000,
      loan_payment_status: "Paid",
      loan_approval_date: "2024-01-10"
    },
    {
      loan_id: "LN-2023-005432",
      loan_type: "Salary Advance",
      total_payable_amount: 50000,
      loan_payment_status: "Paid",
      loan_approval_date: "2023-09-20"
    },
    {
      loan_id: "LN-2023-003210",
      loan_type: "Emergency Loan",
      total_payable_amount: 25000,
      loan_payment_status: "Paid",
      loan_approval_date: "2023-05-12"
    }
  ];

  // Calculate loan statistics
  const loanStats = useMemo(() => {
    const totalAmount = loan.total_payable_amount || 0;
    const totalRepaid = loan.total_repaid_amount || 0;
    const outstandingAmount = loan.total_outstanding_amount || 0;
    const principalAmount = loan.total_principal || 0;
    const interestAmount = loan.total_interest || 0;
    const daysInArrears = loan.days_in_arrears || 0;
    const repaymentPercentage = totalAmount > 0 ? ((totalRepaid / totalAmount) * 100) : 0;

    return {
      totalAmount,
      totalRepaid,
      outstandingAmount,
      principalAmount,
      interestAmount,
      daysInArrears,
      repaymentPercentage
    };
  }, [loan]);

  // Generate payment schedule
  const paymentSchedule = useMemo(() => {
    const startDate = new Date(loan.loan_approval_date);
    const monthlyAmount = loan.monthly_installment;
    const totalMonths = 12;
    
    return Array.from({ length: totalMonths }, (_, index) => {
      const dueDate = new Date(startDate);
      dueDate.setMonth(dueDate.getMonth() + index + 1);
      
      const isPaid = index < 6; // First 6 payments are made
      const isOverdue = index === 6; // 7th payment is overdue
      const isPending = index > 6; // Rest are pending
      
      return {
        installment: index + 1,
        dueDate: dueDate.toISOString().split('T')[0],
        amount: monthlyAmount,
        status: isPaid ? 'Paid' : isOverdue ? 'Overdue' : 'Pending',
        principal: monthlyAmount * 0.8,
        interest: monthlyAmount * 0.2
      };
    });
  }, [loan]);

  // Loan performance chart data
  const performanceData = {
    labels: ['Principal Paid', 'Interest Paid', 'Principal Outstanding', 'Interest Outstanding'],
    datasets: [{
      data: [
        loanStats.totalRepaid * 0.8, // Assuming 80% of repayment is principal
        loanStats.totalRepaid * 0.2, // Assuming 20% of repayment is interest
        loanStats.principalAmount - (loanStats.totalRepaid * 0.8),
        loanStats.interestAmount - (loanStats.totalRepaid * 0.2)
      ],
      backgroundColor: [
        'rgba(34, 197, 94, 0.8)',   // Green for principal paid
        'rgba(59, 130, 246, 0.8)',  // Blue for interest paid
        'rgba(251, 146, 60, 0.8)',  // Orange for principal outstanding
        'rgba(239, 68, 68, 0.8)'    // Red for interest outstanding
      ],
      borderColor: [
        'rgb(34, 197, 94)',
        'rgb(59, 130, 246)', 
        'rgb(251, 146, 60)',
        'rgb(239, 68, 68)'
      ],
      borderWidth: 2,
      borderRadius: 8,
    }],
  };

  // Repayment trend data
  const repaymentTrendData = {
    labels: paymentHistory.slice().reverse().map(payment => 
      new Date(payment.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    ),
    datasets: [{
      label: 'Repayment Amount (KES)',
      data: paymentHistory.slice().reverse().map(payment => payment.amount),
      borderColor: 'rgb(147, 51, 234)',
      backgroundColor: 'rgba(147, 51, 234, 0.1)',
      tension: 0.4,
      fill: true,
      pointBackgroundColor: 'rgb(147, 51, 234)',
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
      pointRadius: 6,
    }],
  };

  // Payment status distribution
  const paymentStatusData = {
    labels: ['On Time', 'Late (1-7 days)', 'Late (8+ days)'],
    datasets: [{
      data: [4, 1, 1],
      backgroundColor: [
        'rgba(34, 197, 94, 0.8)',
        'rgba(251, 146, 60, 0.8)', 
        'rgba(239, 68, 68, 0.8)'
      ],
      borderWidth: 0,
    }]
  };

  // Activity timeline data
  const activityTimeline = [
    {
      date: "2024-12-15",
      title: "Payment Received",
      description: "KES 15,000 via M-Pesa",
      icon: IconCircleCheck,
      color: "green"
    },
    {
      date: "2024-12-01",
      title: "Payment Reminder Sent",
      description: "SMS reminder sent to customer",
      icon: IconInfoCircle,
      color: "blue"
    },
    {
      date: "2024-11-15",
      title: "Payment Received",
      description: "KES 13,500 via Bank Transfer",
      icon: IconCircleCheck,
      color: "green"
    },
    {
      date: "2024-10-20",
      title: "Late Payment Alert",
      description: "Payment was 5 days late",
      icon: IconAlertCircle,
      color: "orange"
    },
    {
      date: "2024-10-15",
      title: "Payment Received",
      description: "KES 13,500 via M-Pesa",
      icon: IconCircleCheck,
      color: "green"
    },
    {
      date: "2024-06-15",
      title: "Loan Approved",
      description: "Salary Advance loan approved and disbursed",
      icon: IconCheck,
      color: "violet"
    }
  ];

  return (
    <DashboardLayout>
      {/* <div className="max-w-9xl mx-auto px-2 sm:px-2 lg:px-8 py-2 lg:py-4"> */}
        <div className="space-y-6 lg:space-y-8">
          {/* Modern Header */}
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
                      Loan #{loan.loan_id}
                    </h1>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      loan.loan_payment_status === 'Paid' 
                        ? 'bg-green-100 text-green-800' 
                        : loan.loan_payment_status === 'Unpaid' 
                        ? 'bg-red-100 text-red-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {loan.loan_payment_status}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-gray-600 text-sm">
                    <div className="flex items-center gap-2">
                      <IconUser size={16} />
                      <span className="font-medium">{loan.customer_name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <IconBriefcase size={16} />
                      <span>{loan.loan_type}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <IconBuildingBank size={16} />
                      <span>{loan.partner_name}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
                
                <ApproveModal item={item} />
                <AmendModal item={item} />
                <RejectModal item={item} />
              </div>
            </div>
          </div>

          {/* Enhanced Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            <EnhancedStatCard
              title="Total Loan Amount"
              value={`KES ${formatNumber(loanStats.totalAmount)}`}
              icon={<IconCash size={28} />}
              color="blue"
              subtitle="Principal + Interest"
              change={`${loan.interest_rate}% interest rate`}
              changeType="neutral"
              trend={[65, 78, 82, 88, 95, 100]}
            />
            <EnhancedStatCard
              title="Amount Repaid"
              value={`KES ${formatNumber(loanStats.totalRepaid)}`}
              icon={<IconTrendingUp size={28} />}
              color="green"
              subtitle={`${loanStats.repaymentPercentage.toFixed(1)}% completed`}
              change="+15% this month"
              changeType="positive"
              trend={[20, 35, 45, 60, 70, 85]}
            />
            <EnhancedStatCard
              title="Outstanding Balance"
              value={`KES ${formatNumber(loanStats.outstandingAmount)}`}
              icon={<IconWallet size={28} />}
              color="orange"
              subtitle="Remaining balance"
              change="-8% from last month"
              changeType="positive"
              trend={[100, 92, 85, 78, 65, 58]}
            />
            <EnhancedStatCard
              title="Days in Arrears"
              value={loanStats.daysInArrears}
              icon={<IconAlertTriangle size={28} />}
              color={loanStats.daysInArrears > 0 ? "red" : "green"}
              subtitle={loanStats.daysInArrears > 0 ? "Action required" : "On track"}
              change={loanStats.daysInArrears > 0 ? "+3 days" : "On time"}
              changeType={loanStats.daysInArrears > 0 ? "negative" : "positive"}
              trend={[0, 2, 8, 12, 15, 12]}
            />
          </div>

          {/* Progress Indicator */}
          <div className="bg-white rounded-xl p-4 lg:p-6 shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600">Loan Progress</span>
              <span className="text-sm font-semibold">{loanStats.repaymentPercentage.toFixed(1)}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
              <div 
                className="bg-violet-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${loanStats.repaymentPercentage}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-gray-500">
              <span>KES {formatNumber(loanStats.totalRepaid)} paid</span>
              <span>KES {formatNumber(loanStats.outstandingAmount)} remaining</span>
            </div>
          </div>

        {/* Main Content Tabs */}
        <div className="bg-white rounded-xl shadow-sm">
          {/* Tab Navigation */}
          <div className="border-b border-gray-200">
            <nav className="flex flex-wrap gap-2 p-4" aria-label="Tabs">
              {[
                { id: 'overview', label: 'Overview', icon: IconChartLine },
                { id: 'customer', label: 'Customer Details', icon: IconUser },
                { id: 'payments', label: 'Payment History', icon: IconCreditCard },
                { id: 'schedule', label: 'Payment Schedule', icon: IconCalendar },
                { id: 'history', label: 'Customer Loans', icon: IconHistory },
                { id: 'activity', label: 'Activity Log', icon: IconReceipt }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-xl transition-colors ${
                    activeTab === tab.id
                      ? 'bg-violet-100 text-violet-700'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <tab.icon size={16} />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-4 lg:p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Loan Performance Chart */}
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">Loan Breakdown</h3>
                        <p className="text-sm text-gray-600">Principal vs Interest composition</p>
                      </div>
                      <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center">
                        <IconTarget size={20} className="text-violet-600" />
                      </div>
                    </div>
                    <ChartWrapper
                      type="doughnut"
                      data={performanceData}
                      height={280}
                      title="Loan Performance"
                    />
                  </div>

                  {/* Repayment Trend */}
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">Repayment Trend</h3>
                        <p className="text-sm text-gray-600">Payment history over time</p>
                      </div>
                      <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                        <IconTrendingUp size={20} className="text-green-600" />
                      </div>
                    </div>
                    <ChartWrapper
                      type="line"
                      data={repaymentTrendData}
                      height={280}
                      title="Recent Repayments"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Payment Status Distribution */}
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">Payment Timeliness</h3>
                        <p className="text-sm text-gray-600">Payment punctuality record</p>
                      </div>
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                        <IconClockHour4 size={20} className="text-blue-600" />
                      </div>
                    </div>
                    <ChartWrapper
                      type="pie"
                      data={paymentStatusData}
                      height={200}
                      title="Payment Status"
                    />
                  </div>

                  {/* Loan Summary */}
                  <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Loan Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                        <h4 className="text-sm font-semibold text-blue-700 mb-3">Loan Details</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Loan ID</span>
                            <span className="text-sm font-medium">{loan.loan_id}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Product Type</span>
                            <span className="text-sm font-medium">{loan.loan_type}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Interest Rate</span>
                            <span className="text-sm font-medium">{loan.interest_rate}%</span>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                        <h4 className="text-sm font-semibold text-green-700 mb-3">Timeline</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Approval Date</span>
                            <span className="text-sm font-medium">{new Date(loan.loan_approval_date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Next Due</span>
                            <span className="text-sm font-medium">{new Date(loan.next_due_date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Loan Age</span>
                            <span className="text-sm font-medium">{loan.loan_age} days</span>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
                        <h4 className="text-sm font-semibold text-purple-700 mb-3">Employment</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Department</span>
                            <span className="text-sm font-medium">{loan.department}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Duration</span>
                            <span className="text-sm font-medium">{loan.loan_duration}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Monthly</span>
                            <span className="text-sm font-medium">KES {formatNumber(loan.monthly_installment)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Customer Details Tab */}
            {activeTab === 'customer' && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex flex-col sm:flex-row items-start gap-6">
                  <div className="relative">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-violet-100 rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-xl sm:text-2xl font-bold text-violet-700">
                        {loan.customer_name?.charAt(0)}
                      </span>
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                      <IconCheck size={12} color="white" />
                    </div>
                  </div>
                  <div className="flex-1 w-full">
                    <h2 className="text-xl font-bold text-gray-900 mb-1">{loan.customer_name}</h2>
                    <p className="text-sm text-gray-600 mb-6">Customer ID: {loan.customer_id}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="p-4 lg:p-6 bg-blue-50 border border-blue-100 rounded-xl">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                            <IconPhone size={20} className="text-blue-600" />
                          </div>
                          <h3 className="font-semibold text-blue-700">Contact Information</h3>
                        </div>
                        <div className="space-y-4">
                          <div className="flex items-start gap-3">
                            <IconPhone size={16} className="text-gray-500 mt-1" />
                            <div>
                              <p className="text-sm text-gray-600">Phone Number</p>
                              <p className="font-medium">{loan.customer_phone}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <IconMail size={16} className="text-gray-500 mt-1" />
                            <div>
                              <p className="text-sm text-gray-600">Email Address</p>
                              <p className="font-medium">{loan.customer_email}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 lg:p-6 bg-green-50 border border-green-100 rounded-xl">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                            <IconBriefcase size={20} className="text-green-600" />
                          </div>
                          <h3 className="font-semibold text-green-700">Employment Details</h3>
                        </div>
                        <div className="space-y-4">
                          <div>
                            <p className="text-sm text-gray-600">Partner Company</p>
                            <p className="font-medium">{loan.partner_name}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Department</p>
                            <p className="font-medium">{loan.department}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Payroll Number</p>
                            <p className="font-medium">{loan.employee_payroll}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Customer Risk Profile */}
                    <div className="mt-6 p-4 lg:p-6 bg-purple-50 border border-purple-100 rounded-xl">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                          <IconTarget size={20} className="text-purple-600" />
                        </div>
                        <h3 className="font-semibold text-purple-700">Risk Profile</h3>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Credit Score</p>
                          <p className="text-lg font-bold text-green-600">750</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Risk Category</p>
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-sm bg-green-100 text-green-800">
                            Low Risk
                          </span>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Total Loans</p>
                          <p className="text-lg font-bold">{customerLoans.length}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

          {/* Payment History Tab */}
          {activeTab === 'payments' && (
            <div className="bg-white rounded-xl p-4 lg:p-6 shadow-sm border border-gray-100">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Payment History</h3>
                  <p className="text-sm text-gray-600">Complete transaction history for this loan</p>
                </div>
                <button className="flex items-center justify-center gap-2 px-4 py-2 bg-violet-100 hover:bg-violet-200 text-violet-700 rounded-xl transition-colors">
                  <IconDownload size={16} />
                  <span>Export</span>
                </button>
              </div>
              
              {/* Desktop Table */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full table-auto">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left py-3 px-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                          <IconCalendar size={16} />
                          Date
                        </div>
                      </th>
                      <th className="text-left py-3 px-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                          <IconCash size={16} />
                          Amount
                        </div>
                      </th>
                      <th className="text-left py-3 px-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                          <IconCreditCard size={16} />
                          Channel
                        </div>
                      </th>
                      <th className="text-left py-3 px-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                          <IconReceipt size={16} />
                          Reference
                        </div>
                      </th>
                      <th className="text-left py-3 px-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                          <IconCheck size={16} />
                          Status
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {paymentHistory.map((payment) => (
                      <tr key={payment.id} className="border-b border-gray-100 hover:bg-violet-50 transition-colors">
                        <td className="py-4 px-4">
                          <div className="font-medium text-sm">
                            {new Date(payment.created_at).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </div>
                          <div className="text-xs text-gray-500">
                            {new Date(payment.created_at).toLocaleTimeString('en-US', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-lg font-bold text-green-600">
                            KES {formatNumber(payment.amount)}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            payment.payment_method === 'M-Pesa' ? 'bg-green-100 text-green-800' :
                            payment.payment_method === 'Bank Transfer' ? 'bg-blue-100 text-blue-800' : 
                            'bg-purple-100 text-purple-800'
                          }`}>
                            {payment.payment_method}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-sm font-medium font-mono">
                            {payment.reference}
                          </div>
                          <div className="text-xs text-gray-500">{payment.description}</div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                            <IconCircleCheck size={12} />
                            {payment.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="lg:hidden space-y-4">
                {paymentHistory.map((payment) => (
                  <div key={payment.id} className="bg-gray-50 rounded-xl p-4 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium text-sm">
                          {new Date(payment.created_at).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </div>
                        <div className="text-xs text-gray-500">
                          {new Date(payment.created_at).toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600">
                          KES {formatNumber(payment.amount)}
                        </div>
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                          <IconCircleCheck size={12} />
                          {payment.status}
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        payment.payment_method === 'M-Pesa' ? 'bg-green-100 text-green-800' :
                        payment.payment_method === 'Bank Transfer' ? 'bg-blue-100 text-blue-800' : 
                        'bg-purple-100 text-purple-800'
                      }`}>
                        {payment.payment_method}
                      </span>
                      <div className="text-right">
                        <div className="font-medium font-mono">{payment.reference}</div>
                        <div className="text-xs text-gray-500">{payment.description}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Payment Summary */}
              <div className="mt-6 p-4 lg:p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border">
                <h4 className="font-semibold text-gray-900 mb-4">Payment Summary</h4>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Total Payments</p>
                    <p className="text-lg font-bold">{paymentHistory.length}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Amount</p>
                    <p className="text-lg font-bold text-green-600">
                      KES {formatNumber(paymentHistory.reduce((sum, p) => sum + p.amount, 0))}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Average Payment</p>
                    <p className="text-lg font-bold">
                      KES {formatNumber(paymentHistory.reduce((sum, p) => sum + p.amount, 0) / paymentHistory.length)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Last Payment</p>
                    <p className="text-lg font-bold">
                      {new Date(paymentHistory[0]?.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Payment Schedule Tab */}
          {activeTab === 'schedule' && (
            <div className="bg-white rounded-xl p-4 lg:p-6 shadow-sm border border-gray-100">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Payment Schedule</h3>
                  <p className="text-sm text-gray-600">Planned repayment timeline and status</p>
                </div>
                <div className="flex gap-3">
                  <span className="inline-flex items-center px-3 py-2 bg-green-100 text-green-800 rounded-xl text-sm font-medium">
                    {paymentSchedule.filter(p => p.status === 'Paid').length}/{paymentSchedule.length} Completed
                  </span>
                </div>
              </div>
              
              {/* Desktop Table */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full table-auto">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left py-3 px-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                          <IconCalendarEvent size={16} />
                          Installment
                        </div>
                      </th>
                      <th className="text-left py-3 px-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                          <IconCalendar size={16} />
                          Due Date
                        </div>
                      </th>
                      <th className="text-left py-3 px-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                          <IconCash size={16} />
                          Principal
                        </div>
                      </th>
                      <th className="text-left py-3 px-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                          <IconPercentage size={16} />
                          Interest
                        </div>
                      </th>
                      <th className="text-left py-3 px-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                          <IconWallet size={16} />
                          Total Amount
                        </div>
                      </th>
                      <th className="text-left py-3 px-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                          <IconCheck size={16} />
                          Status
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {paymentSchedule.map((schedule) => (
                      <tr 
                        key={schedule.installment} 
                        className={`border-b border-gray-100 transition-colors ${
                          schedule.status === 'Paid' ? 'bg-green-50' :
                          schedule.status === 'Overdue' ? 'bg-red-50' : 'bg-gray-50'
                        }`}
                      >
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold ${
                              schedule.status === 'Paid' ? 'bg-green-100 text-green-700' :
                              schedule.status === 'Overdue' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
                            }`}>
                              {schedule.installment}
                            </div>
                            <span className="font-medium">Payment #{schedule.installment}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-medium">
                            {new Date(schedule.dueDate).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-medium">KES {formatNumber(schedule.principal)}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-medium">KES {formatNumber(schedule.interest)}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-lg font-bold">KES {formatNumber(schedule.amount)}</div>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                            schedule.status === 'Paid' ? 'bg-green-100 text-green-800' : 
                            schedule.status === 'Overdue' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'
                          }`}>
                            {schedule.status === 'Paid' ? <IconCircleCheck size={12} /> :
                             schedule.status === 'Overdue' ? <IconAlertCircle size={12} /> :
                             <IconClockHour4 size={12} />}
                            {schedule.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="lg:hidden space-y-4">
                {paymentSchedule.map((schedule) => (
                  <div key={schedule.installment} className={`rounded-xl p-4 space-y-3 ${
                    schedule.status === 'Paid' ? 'bg-green-50 border border-green-200' :
                    schedule.status === 'Overdue' ? 'bg-red-50 border border-red-200' : 'bg-gray-50 border border-gray-200'
                  }`}>
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold ${
                          schedule.status === 'Paid' ? 'bg-green-100 text-green-700' :
                          schedule.status === 'Overdue' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
                        }`}>
                          {schedule.installment}
                        </div>
                        <div>
                          <div className="font-medium">Payment #{schedule.installment}</div>
                          <div className="text-sm text-gray-600">
                            {new Date(schedule.dueDate).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </div>
                        </div>
                      </div>
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                        schedule.status === 'Paid' ? 'bg-green-100 text-green-800' : 
                        schedule.status === 'Overdue' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {schedule.status === 'Paid' ? <IconCircleCheck size={12} /> :
                         schedule.status === 'Overdue' ? <IconAlertCircle size={12} /> :
                         <IconClockHour4 size={12} />}
                        {schedule.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-gray-600">Principal</p>
                        <p className="font-medium">KES {formatNumber(schedule.principal)}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Interest</p>
                        <p className="font-medium">KES {formatNumber(schedule.interest)}</p>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-gray-200">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Total Amount</span>
                        <span className="text-lg font-bold">KES {formatNumber(schedule.amount)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Schedule Summary */}
              <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 lg:p-6 bg-green-50 border border-green-100 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-green-100 rounded-xl flex items-center justify-center">
                      <IconCircleCheck size={16} className="text-green-600" />
                    </div>
                    <span className="text-sm font-semibold text-green-700">Paid</span>
                  </div>
                  <p className="text-xl font-bold">{paymentSchedule.filter(p => p.status === 'Paid').length}</p>
                </div>
                <div className="p-4 lg:p-6 bg-red-50 border border-red-100 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-red-100 rounded-xl flex items-center justify-center">
                      <IconAlertCircle size={16} className="text-red-600" />
                    </div>
                    <span className="text-sm font-semibold text-red-700">Overdue</span>
                  </div>
                  <p className="text-xl font-bold">{paymentSchedule.filter(p => p.status === 'Overdue').length}</p>
                </div>
                <div className="p-4 lg:p-6 bg-gray-50 border border-gray-200 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-gray-100 rounded-xl flex items-center justify-center">
                      <IconClockHour4 size={16} className="text-gray-600" />
                    </div>
                    <span className="text-sm font-semibold text-gray-700">Pending</span>
                  </div>
                  <p className="text-xl font-bold">{paymentSchedule.filter(p => p.status === 'Pending').length}</p>
                </div>
                <div className="p-4 lg:p-6 bg-blue-50 border border-blue-100 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-blue-100 rounded-xl flex items-center justify-center">
                      <IconWallet size={16} className="text-blue-600" />
                    </div>
                    <span className="text-sm font-semibold text-blue-700">Next Payment</span>
                  </div>
                  <p className="text-lg font-bold">KES {formatNumber(loan.monthly_installment)}</p>
                  <p className="text-xs text-gray-600">Due {new Date(loan.next_due_date).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          )}

          {/* Customer Loan History Tab */}
          {activeTab === 'history' && (
            <div className="bg-white rounded-xl p-4 lg:p-6 shadow-sm border border-gray-100">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Customer's Loan History</h3>
                  <p className="text-sm text-gray-600">All loans taken by {loan.customer_name}</p>
                </div>
                <span className="inline-flex items-center px-3 py-2 bg-violet-100 text-violet-800 rounded-xl text-sm font-medium">
                  Total: {customerLoans.length} loans
                </span>
              </div>
              
              {/* Desktop Table */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full table-auto">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left py-3 px-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                          <IconReceipt size={16} />
                          Loan ID
                        </div>
                      </th>
                      <th className="text-left py-3 px-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                          <IconBriefcase size={16} />
                          Product
                        </div>
                      </th>
                      <th className="text-left py-3 px-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                          <IconCash size={16} />
                          Amount
                        </div>
                      </th>
                      <th className="text-left py-3 px-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                          <IconCheck size={16} />
                          Status
                        </div>
                      </th>
                      <th className="text-left py-3 px-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                          <IconCalendar size={16} />
                          Approval Date
                        </div>
                      </th>
                      <th className="text-left py-3 px-4">
                        <span className="text-sm font-semibold text-gray-700">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {customerLoans.map((customerLoan) => (
                      <tr 
                        key={customerLoan.loan_id}
                        className={`border-b border-gray-100 transition-colors ${
                          customerLoan.current ? 'bg-violet-50 border-l-4 border-violet-400' : 'hover:bg-gray-50'
                        }`}
                      >
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            {customerLoan.current && (
                              <span className="inline-flex items-center px-2 py-1 bg-violet-600 text-white rounded text-xs font-medium">CURRENT</span>
                            )}
                            <span className="font-medium font-mono">{customerLoan.loan_id}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                            {customerLoan.loan_type}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-lg font-bold">KES {formatNumber(customerLoan.total_payable_amount)}</div>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                            customerLoan.loan_payment_status === 'Paid' ? 'bg-green-100 text-green-800' : 
                            customerLoan.loan_payment_status === 'Unpaid' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {customerLoan.loan_payment_status === 'Paid' ? <IconCircleCheck size={12} /> : <IconClockHour4 size={12} />}
                            {customerLoan.loan_payment_status}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-medium">
                            {new Date(customerLoan.loan_approval_date).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex gap-2">
                            <button
                              className={`p-2 rounded-xl transition-colors ${
                                customerLoan.current 
                                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                                  : 'bg-violet-100 hover:bg-violet-200 text-violet-700'
                              }`}
                              onClick={() => !customerLoan.current && router.push(`/loans/${customerLoan.loan_id}`)}
                              disabled={customerLoan.current}
                              title="View Details"
                            >
                              <IconEye size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="lg:hidden space-y-4">
                {customerLoans.map((customerLoan) => (
                  <div key={customerLoan.loan_id} className={`rounded-xl p-4 space-y-3 ${
                    customerLoan.current ? 'bg-violet-50 border-l-4 border-violet-400' : 'bg-gray-50'
                  }`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          {customerLoan.current && (
                            <span className="inline-flex items-center px-2 py-1 bg-violet-600 text-white rounded text-xs font-medium">CURRENT</span>
                          )}
                          <span className="font-medium font-mono">{customerLoan.loan_id}</span>
                        </div>
                        <span className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                          {customerLoan.loan_type}
                        </span>
                      </div>
                      <button
                        className={`p-2 rounded-xl transition-colors ${
                          customerLoan.current 
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                            : 'bg-violet-100 hover:bg-violet-200 text-violet-700'
                        }`}
                        onClick={() => !customerLoan.current && router.push(`/loans/${customerLoan.loan_id}`)}
                        disabled={customerLoan.current}
                        title="View Details"
                      >
                        <IconEye size={16} />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-gray-600">Amount</p>
                        <p className="font-bold">KES {formatNumber(customerLoan.total_payable_amount)}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Approval Date</p>
                        <p className="font-medium">
                          {new Date(customerLoan.loan_approval_date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-gray-200">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                        customerLoan.loan_payment_status === 'Paid' ? 'bg-green-100 text-green-800' : 
                        customerLoan.loan_payment_status === 'Unpaid' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {customerLoan.loan_payment_status === 'Paid' ? <IconCircleCheck size={12} /> : <IconClockHour4 size={12} />}
                        {customerLoan.loan_payment_status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Customer Portfolio Summary */}
              <div className="mt-6 p-4 lg:p-6 bg-gradient-to-r from-violet-50 to-blue-50 rounded-xl border">
                <h4 className="font-semibold text-gray-900 mb-4">Portfolio Summary</h4>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Total Loans</p>
                    <p className="text-lg font-bold">{customerLoans.length}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Borrowed</p>
                    <p className="text-lg font-bold text-blue-600">
                      KES {formatNumber(customerLoans.reduce((sum, l) => sum + l.total_payable_amount, 0))}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Completed Loans</p>
                    <p className="text-lg font-bold text-green-600">
                      {customerLoans.filter(l => l.loan_payment_status === 'Paid').length}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Customer Since</p>
                    <p className="text-lg font-bold">
                      {new Date(customerLoans[customerLoans.length - 1]?.loan_approval_date).getFullYear()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Activity Log Tab */}
          {activeTab === 'activity' && (
            <div className="bg-white rounded-xl p-4 lg:p-6 shadow-sm border border-gray-100">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Activity Timeline</h3>
                  <p className="text-sm text-gray-600">Chronological history of loan events and transactions</p>
                </div>
                <button className="flex items-center justify-center gap-2 px-4 py-2 bg-violet-100 hover:bg-violet-200 text-violet-700 rounded-xl transition-colors">
                  <IconRefresh size={16} />
                  <span>Refresh</span>
                </button>
              </div>

              {/* Timeline */}
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-violet-200"></div>
                
                <div className="space-y-6">
                  {activityTimeline.map((activity, index) => (
                    <div key={index} className="relative flex items-start gap-4">
                      {/* Timeline bullet */}
                      <div className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center ${
                        activity.color === 'green' ? 'bg-green-100' :
                        activity.color === 'blue' ? 'bg-blue-100' :
                        activity.color === 'orange' ? 'bg-orange-100' :
                        activity.color === 'red' ? 'bg-red-100' :
                        'bg-violet-100'
                      }`}>
                        <activity.icon size={20} className={`${
                          activity.color === 'green' ? 'text-green-600' :
                          activity.color === 'blue' ? 'text-blue-600' :
                          activity.color === 'orange' ? 'text-orange-600' :
                          activity.color === 'red' ? 'text-red-600' :
                          'text-violet-600'
                        }`} />
                      </div>
                      
                      {/* Timeline content */}
                      <div className="flex-1 min-w-0 pb-6">
                        <div className="bg-gray-50 rounded-xl p-4">
                          <h4 className="font-semibold text-gray-900 mb-2">
                            {activity.title}
                          </h4>
                          <p className="text-sm text-gray-600 mb-3">
                            {activity.description}
                          </p>
                          <p className="text-xs text-gray-500">
                            {new Date(activity.date).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risk Alerts */}
              {loanStats.daysInArrears > 0 && (
                <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <IconAlertTriangle size={16} className="text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-red-900 mb-1">Attention Required</h4>
                      <p className="text-sm text-red-700">
                        This loan is {loanStats.daysInArrears} days in arrears. 
                        Consider reaching out to the customer for payment arrangements.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Activity Summary */}
              <div className="mt-6 p-4 lg:p-6 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border">
                <h4 className="font-semibold text-gray-900 mb-4">Activity Summary</h4>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Total Events</p>
                    <p className="text-lg font-bold">{activityTimeline.length}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Payments Made</p>
                    <p className="text-lg font-bold text-green-600">
                      {activityTimeline.filter(a => a.title.includes('Payment Received')).length}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Alerts Generated</p>
                    <p className="text-lg font-bold text-orange-600">
                      {activityTimeline.filter(a => a.title.includes('Alert') || a.title.includes('Late')).length}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Last Activity</p>
                    <p className="text-lg font-bold">
                      {new Date(activityTimeline[0]?.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      </div>
      {/* </div> */}
    </DashboardLayout>
  );
}