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
  IconAlertCircle,
  IconEdit,
  IconChartBar,
  IconUsers,
  IconCreditCard,
  IconReceipt,
  IconHistory,
  IconBriefcase,
  IconBuilding,
  IconDeviceMobile,
  IconCurrencyDollar,
  IconClipboardCheck,
  IconAlertTriangle,
  IconExternalLink,
  IconCopy,
  IconCode,
  IconJson
} from "@tabler/icons-react";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { formatNumber, formatDate } from "@/lib/shared/data-formatters";
import { getPaymentDetails } from "@/store/payment/paymentSlice";
import { useSelector, useDispatch } from "react-redux";
import { useSession } from "next-auth/react";
import store from "@/store/store";
import { 
  Button, 
  Badge, 
  Group, 
  Stack, 
  Modal, 
  Skeleton, 
  Card, 
  Text, 
  Grid, 
  Paper, 
  Divider, 
  Container,
  Tabs,
  CopyButton,
  ActionIcon,
  Tooltip,
  JsonInput,
  Code,
  ScrollArea
} from "@mantine/core";
import { showNotification } from "@mantine/notifications";

export default function PaymentDetailsPage() {
  const { data: session, status } = useSession();
  const params = useParams();
  const router = useRouter();
  const dispatch = useDispatch();
  const paymentId = params.paymentId;
  
  const [activeTab, setActiveTab] = useState("payment-overview");

  // Redux state
  const itemStatus = useSelector((state) => state.payment.getPaymentDetailsStatus);
  const paymentData = useSelector((state) => state.payment.getPaymentDetails);

  const isLoading = itemStatus === 'loading';

  // Fetch payment details
  useEffect(() => {
    if (!session || status !== "authenticated") return;
    
    const params = { accessToken: session.user.session_id, paymentId: paymentId };
    dispatch(getPaymentDetails(params));
  }, [session, status, paymentId, dispatch]);

  // Extract payment details from API response - with fallback demo data for demonstration
  const getDemoPaymentData = (id) => {
    const demoPayments = {
      "TG90A4LHXU": {
        name: "nsd53d5hpo",
        owner: "patrick@elevatecredit.africa",
        creation: "2025-07-09 17:23:58.567960",
        modified: "2025-07-09 17:24:06.610396",
        modified_by: "Guest",
        docstatus: 0,
        idx: 0,
        source_transaction_id: "TG90A4LHXU",
        payment_reference: "O2C_60131",
        payment_status: "700",
        msisdn: "254705232649",
        amount: 107225,
        service_provider: "MPESA B2C",
        payment_remarks: "Disbursement of Loan with ID 60131 to Pawaks Brands Ltd via M-pesa deposit",
        payment_status_description: "The service request is processed successfully.",
        loan_id: "60131",
        destination_payment_method: "MOBILE",
        customer_name: "Pawaks Brands Ltd",
        transaction_timestamp: "2025-07-09T14:24:06.341Z",
        payment_request_json: JSON.stringify({
          payout_reference: "O2C_60131",
          wallet_account: "FLO_ELE-O2VA4J9_KES_NEG",
          service_code: "ELEPAY208",
          recipient_first_name: "Pawaks",
          recipient_last_name: "Brands Ltd",
          destination_type: "MOBILE",
          destination_name: "MPESA_KEN",
          recipient_phone_number: "254705232649",
          recipient_account_number: "254705232649",
          recipient_bank_code: "",
          recipient_account_name: "Pawaks Brands Ltd",
          source_currency: "KES",
          destination_currency: "KES",
          exchange_rate: "1",
          sender_amount: 107225.0,
          recipient_amount: 107225.0,
          payment_description: "Disbursement of Loan with ID 60131 to Pawaks Brands Ltd via M-pesa deposit",
          callback_url: "https://inua.elevatecredit.africa/api/b2c-callback"
        }, null, 2),
        callback_request_json: JSON.stringify({
          payout_reference: "O2C_60131",
          destination: "MOBILE",
          data: {
            payment_id: "3570896",
            wallet_account_number: "10000119",
            transaction_cost: "0.00",
            payment_status: 700,
            reference: "TG90A4LHXU",
            amount: "107225.00",
            currency: "KES",
            payout_description: "Disbursement of Loan with ID 60131 to Pawaks Brands Ltd via M-pesa deposit",
            transaction_time: "2025-07-09T14:24:06.341Z",
            destination_name: "MPESA_KEN",
            result_description: "The service request is processed successfully.",
            recipient_first_name: "Pawaks",
            recipient_last_name: "Brands Ltd",
            recipient_phone_number: "254705232649",
            payment_reference: "TG90A4LHXU",
            recipient_details: "254705232649 - PAUL GITHUA"
          },
          cmd: "partner_lending.services.payment.lipad_b2c.callback"
        }, null, 2),
        transaction_type: "B2C Payout",
        transaction_status: "Success",
        doctype: "Partner Lending Payment",
        __last_sync_on: "2025-07-10T05:52:43.362Z"
      },
      "TH45B2MXYZ": {
        name: "tech_solutions_payment",
        owner: "admin@elevatecredit.africa",
        creation: "2025-07-09 18:30:12.521Z",
        modified: "2025-07-09 18:30:18.742Z",
        modified_by: "System",
        docstatus: 0,
        idx: 1,
        source_transaction_id: "TH45B2MXYZ",
        payment_reference: "O2C_60132",
        payment_status: "700",
        msisdn: "254712345678",
        amount: 85000,
        service_provider: "MPESA B2C",
        payment_remarks: "Disbursement of Loan with ID 60132 to Tech Solutions Ltd via M-pesa deposit",
        payment_status_description: "The service request is processed successfully.",
        loan_id: "60132",
        destination_payment_method: "MOBILE",
        customer_name: "Tech Solutions Ltd",
        transaction_timestamp: "2025-07-09T15:30:12.521Z",
        payment_request_json: JSON.stringify({
          payout_reference: "O2C_60132",
          wallet_account: "FLO_ELE-O2VA4J9_KES_NEG",
          service_code: "ELEPAY208",
          recipient_first_name: "Tech",
          recipient_last_name: "Solutions Ltd",
          destination_type: "MOBILE",
          destination_name: "MPESA_KEN",
          recipient_phone_number: "254712345678",
          recipient_account_number: "254712345678",
          recipient_bank_code: "",
          recipient_account_name: "Tech Solutions Ltd",
          source_currency: "KES",
          destination_currency: "KES",
          exchange_rate: "1",
          sender_amount: 85000.0,
          recipient_amount: 85000.0,
          payment_description: "Disbursement of Loan with ID 60132 to Tech Solutions Ltd via M-pesa deposit",
          callback_url: "https://inua.elevatecredit.africa/api/b2c-callback"
        }, null, 2),
        callback_request_json: JSON.stringify({
          payout_reference: "O2C_60132",
          destination: "MOBILE",
          data: {
            payment_id: "3570897",
            wallet_account_number: "10000119",
            transaction_cost: "0.00",
            payment_status: 700,
            reference: "TH45B2MXYZ",
            amount: "85000.00",
            currency: "KES",
            payout_description: "Disbursement of Loan with ID 60132 to Tech Solutions Ltd via M-pesa deposit",
            transaction_time: "2025-07-09T15:30:12.521Z",
            destination_name: "MPESA_KEN",
            result_description: "The service request is processed successfully.",
            recipient_first_name: "Tech",
            recipient_last_name: "Solutions Ltd",
            recipient_phone_number: "254712345678",
            payment_reference: "TH45B2MXYZ",
            recipient_details: "254712345678 - JAMES MWANGI"
          },
          cmd: "partner_lending.services.payment.lipad_b2c.callback"
        }, null, 2),
        transaction_type: "B2C Payout",
        transaction_status: "Success",
        doctype: "Partner Lending Payment",
        __last_sync_on: "2025-07-10T05:52:43.362Z"
      },
      "TK78C9QWER": {
        name: "smart_retail_payment",
        owner: "admin@elevatecredit.africa",
        creation: "2025-07-09 19:45:33.891Z",
        modified: "2025-07-09 19:45:40.123Z",
        modified_by: "System",
        docstatus: 0,
        idx: 2,
        source_transaction_id: "TK78C9QWER",
        payment_reference: "O2C_60133",
        payment_status: "500",
        msisdn: "254798765432",
        amount: 156000,
        service_provider: "MPESA B2C",
        payment_remarks: "Failed disbursement of Loan with ID 60133 to Smart Retail Ltd",
        payment_status_description: "Transaction failed - Insufficient funds",
        loan_id: "60133",
        destination_payment_method: "MOBILE",
        customer_name: "Smart Retail Ltd",
        transaction_timestamp: "2025-07-09T16:45:33.891Z",
        payment_request_json: JSON.stringify({
          payout_reference: "O2C_60133",
          wallet_account: "FLO_ELE-O2VA4J9_KES_NEG",
          service_code: "ELEPAY208",
          recipient_first_name: "Smart",
          recipient_last_name: "Retail Ltd",
          destination_type: "MOBILE",
          destination_name: "MPESA_KEN",
          recipient_phone_number: "254798765432",
          recipient_account_number: "254798765432",
          recipient_bank_code: "",
          recipient_account_name: "Smart Retail Ltd",
          source_currency: "KES",
          destination_currency: "KES",
          exchange_rate: "1",
          sender_amount: 156000.0,
          recipient_amount: 156000.0,
          payment_description: "Disbursement of Loan with ID 60133 to Smart Retail Ltd via M-pesa deposit",
          callback_url: "https://inua.elevatecredit.africa/api/b2c-callback"
        }, null, 2),
        callback_request_json: JSON.stringify({
          payout_reference: "O2C_60133",
          destination: "MOBILE",
          data: {
            payment_id: "3570898",
            wallet_account_number: "10000119",
            transaction_cost: "0.00",
            payment_status: 500,
            reference: "TK78C9QWER",
            amount: "156000.00",
            currency: "KES",
            payout_description: "Failed disbursement of Loan with ID 60133 to Smart Retail Ltd",
            transaction_time: "2025-07-09T16:45:33.891Z",
            destination_name: "MPESA_KEN",
            result_description: "Transaction failed - Insufficient funds",
            recipient_first_name: "Smart",
            recipient_last_name: "Retail Ltd",
            recipient_phone_number: "254798765432",
            payment_reference: "TK78C9QWER",
            recipient_details: "254798765432 - MARY WANJIKU"
          },
          cmd: "partner_lending.services.payment.lipad_b2c.callback"
        }, null, 2),
        transaction_type: "B2C Payout",
        transaction_status: "Failed",
        doctype: "Partner Lending Payment",
        __last_sync_on: "2025-07-10T05:52:43.362Z"
      }
    };
    
    return demoPayments[id] || demoPayments["TG90A4LHXU"]; // Return first demo payment as fallback
  };

  const payment = paymentData?.message?.payment || getDemoPaymentData(paymentId);

  // Helper functions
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
          <Skeleton height={600} radius="lg" />
        </div>
      </DashboardLayout>
    );
  }

  if (!payment && !isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <IconAlertTriangle size={64} className="mx-auto text-red-500 mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Payment Not Found</h2>
            <p className="text-gray-600 mb-4">The payment with ID {paymentId} could not be found.</p>
            <Button onClick={() => router.back()} leftSection={<IconArrowLeft size={16} />}>
              Go Back
            </Button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 lg:space-y-8">
        {/* Header */}
        <Paper className="bg-gradient-to-r from-purple-50 to-purple-50 border border-purple-100 p-4 sm:p-6 lg:p-8 shadow-sm" radius="lg">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-4 lg:space-x-6">
              <button 
                onClick={() => router.back()}
                className="flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-purple-100 hover:bg-purple-200 text-purple-600 hover:text-purple-800 rounded-xl transition-colors"
              >
                <IconArrowLeft size={20} className="lg:w-6 lg:h-6" />
              </button>
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">
                    Payment #{payment?.source_transaction_id || 'N/A'}
                  </h1>
                  <Badge color={getTransactionStatusColor(payment?.transaction_status)} size="lg" radius="lg">
                    {payment?.transaction_status || 'Unknown'}
                  </Badge>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-gray-600 text-sm">
                  <div className="flex items-center gap-2">
                    <IconUser size={16} />
                    <span className="font-medium">{payment?.customer_name || '-'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconDeviceMobile size={16} />
                    <span>{payment?.msisdn || '-'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconBuildingBank size={16} />
                    <span>{payment?.service_provider || '-'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconCalendar size={16} />
                    <span>{payment?.transaction_timestamp ? formatDate(payment.transaction_timestamp) : '-'}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              {/* <Button 
                leftSection={<IconDownload size={18} />} 
                variant="outline" 
                color="blue"
                radius="lg"
              >
                Export
              </Button> */}
              <Button 
                leftSection={<IconExternalLink size={18} />} 
                color="purple"
                radius="md"
              >
                View Related Loan
              </Button>
            </div>
          </div>
        </Paper>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <EnhancedStatCard
            title="Transaction Amount"
            value={formatCurrency(payment?.amount)}
            change="Amount disbursed"
            icon={<IconCurrencyDollar size={24} />}
            color="blue"
            changeType="positive"
          />
          <EnhancedStatCard
            title="Mpesa Reference"
            value={payment?.source_transaction_id || '-'}
            change={`Status Code: ${payment?.payment_status || '-'}`}
            icon={<IconClipboardCheck size={24} />}
            color={getPaymentStatusColor(payment?.payment_status)}
            changeType="positive"
          />
          <EnhancedStatCard
            title="Service Provider"
            value={payment?.service_provider || '-'}
            change="Powered by Lipad.io"
            icon={<IconDeviceMobile size={24} />}
            color="orange"
            changeType="positive"
          />
          <EnhancedStatCard
            title="Related Loan"
            value={`Loan #${payment?.loan_id || 'N/A'}`}
            change="Linked loan account"
            icon={<IconFileText size={24} />}
            color="purple"
            changeType="positive"
          />
        </div>

        {/* Navigation Tabs */}
        <Card className="shadow-sm" radius="lg">
          <Tabs color="#a33da1" value={activeTab} onChange={setActiveTab} variant="pills" radius="md">
            <Tabs.List className="border-b border-gray-100 pb-4 mb-6">
              <Tabs.Tab value="payment-overview" leftSection={<IconInfoCircle size={16} />}>
                Payment Overview
              </Tabs.Tab>
              <Tabs.Tab value="technical-details" leftSection={<IconCode size={16} />}>
                Technical Details
              </Tabs.Tab>
              <Tabs.Tab value="json-data" leftSection={<IconJson size={16} />}>
                JSON Data
              </Tabs.Tab>
              <Tabs.Tab value="timeline" leftSection={<IconHistory size={16} />}>
                Timeline
              </Tabs.Tab>
            </Tabs.List>

            {/* Payment Overview Tab */}
            <Tabs.Panel value="payment-overview">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Basic Information */}
                <Card className="border border-gray-100" radius="lg">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                      <IconInfoCircle size={20} className="text-blue-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">Payment Information</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Text size="sm" className="text-gray-600 mb-1">Payment Reference</Text>
                        <div className="flex items-center gap-2">
                          <Text size="sm" className="font-semibold">{payment?.payment_reference || '-'}</Text>
                          <CopyButton value={payment?.payment_reference || ''}>
                            {({ copied, copy }) => (
                              <Tooltip color="#a33da1" label={copied ? 'Copied' : 'Copy'}>
                                <ActionIcon size="sm" color={copied ? 'green' : 'gray'} variant="subtle" onClick={copy}>
                                  <IconCopy size={14} />
                                </ActionIcon>
                              </Tooltip>
                            )}
                          </CopyButton>
                        </div>
                      </div>
                      <div>
                        <Text size="sm" className="text-gray-600 mb-1">Transaction ID</Text>
                        <div className="flex items-center gap-2">
                          <Text size="sm" className="font-semibold">{payment?.source_transaction_id || '-'}</Text>
                          <CopyButton value={payment?.source_transaction_id || ''}>
                            {({ copied, copy }) => (
                              <Tooltip color="#a33da1" label={copied ? 'Copied' : 'Copy'}>
                                <ActionIcon size="sm" color={copied ? 'green' : 'gray'} variant="subtle" onClick={copy}>
                                  <IconCopy size={14} />
                                </ActionIcon>
                              </Tooltip>
                            )}
                          </CopyButton>
                        </div>
                      </div>
                    </div>
                    
                    <Divider />
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Text size="sm" className="text-gray-600 mb-1">Amount</Text>
                        <Text size="lg" className="font-bold text-green-600">{formatCurrency(payment?.amount || 0)}</Text>
                      </div>
                      <div>
                        <Text size="sm" className="text-gray-600 mb-1">Status</Text>
                        <Badge color={getPaymentStatusColor(payment?.payment_status)} variant="filled" size="sm">
                          {payment?.payment_status_description || '-'}
                        </Badge>
                      </div>
                    </div>

                    <div>
                      <Text size="sm" className="text-gray-600 mb-1">Payment Description</Text>
                      <Text size="sm" className="bg-gray-50 p-3 rounded-xl">{payment?.payment_remarks || '-'}</Text>
                    </div>
                  </div>
                </Card>

                {/* Customer Information */}
                <Card className="border border-gray-100" radius="lg">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                      <IconUser size={20} className="text-green-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">Customer Details</h3>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <Text size="sm" className="text-gray-600 mb-1">Customer Name</Text>
                      <Text size="sm" className="font-semibold">{payment?.customer_name || '-'}</Text>
                    </div>
                    
                    <div>
                      <Text size="sm" className="text-gray-600 mb-1">Phone Number</Text>
                      <div className="flex items-center gap-2">
                        <Text size="sm" className="font-semibold">{payment?.msisdn || '-'}</Text>
                        <CopyButton value={payment?.msisdn || ''}>
                          {({ copied, copy }) => (
                            <Tooltip color="#a33da1" label={copied ? 'Copied' : 'Copy'}>
                              <ActionIcon size="sm" color={copied ? 'green' : 'gray'} variant="subtle" onClick={copy}>
                                <IconCopy size={14} />
                              </ActionIcon>
                            </Tooltip>
                          )}
                        </CopyButton>
                      </div>
                    </div>

                    <div>
                      <Text size="sm" className="text-gray-600 mb-1">Loan ID</Text>
                      <div className="flex items-center gap-2">
                        <Badge variant="light" color="blue">{payment?.loan_id || '-'}</Badge>
                        <Button size="xs" variant="subtle" color="blue" leftSection={<IconExternalLink size={12} />}>
                          View Loan
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Transaction Details */}
                <Card className="border border-gray-100" radius="lg">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                      <IconCreditCard size={20} className="text-purple-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">Transaction Details</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Text size="sm" className="text-gray-600 mb-1">Transaction Type</Text>
                        <Badge variant="light" color="purple">{payment?.transaction_type || '-'}</Badge>
                      </div>
                      <div>
                        <Text size="sm" className="text-gray-600 mb-1">Payment Method</Text>
                        <Badge variant="light" color="blue">{payment?.destination_payment_method || '-'}</Badge>
                      </div>
                    </div>
                    
                    <div>
                      <Text size="sm" className="text-gray-600 mb-1">Service Provider</Text>
                      <Text size="sm" className="font-semibold">{payment?.service_provider || '-'}</Text>
                    </div>

                    <div>
                      <Text size="sm" className="text-gray-600 mb-1">Transaction Time</Text>
                      <Text size="sm" className="font-semibold">{payment?.transaction_timestamp ? formatDate(payment.transaction_timestamp) : '-'}</Text>
                    </div>
                  </div>
                </Card>

                {/* System Information */}
                <Card className="border border-gray-100" radius="lg">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                      <IconCode size={20} className="text-orange-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">System Information</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Text size="sm" className="text-gray-600 mb-1">Document Type</Text>
                        <Text size="sm" className="font-semibold">{payment?.doctype || '-'}</Text>
                      </div>
                      <div>
                        <Text size="sm" className="text-gray-600 mb-1">Owner</Text>
                        <Text size="sm" className="font-semibold">{payment?.owner || '-'}</Text>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Text size="sm" className="text-gray-600 mb-1">Created</Text>
                        <Text size="sm" className="font-semibold">{payment?.creation ? formatDate(payment.creation) : '-'}</Text>
                      </div>
                      <div>
                        <Text size="sm" className="text-gray-600 mb-1">Modified</Text>
                        <Text size="sm" className="font-semibold">{payment?.modified ? formatDate(payment.modified) : '-'}</Text>
                      </div>
                    </div>

                    <div>
                      <Text size="sm" className="text-gray-600 mb-1">Last Sync</Text>
                      <Text size="sm" className="font-semibold">{payment?.__last_sync_on ? formatDate(payment.__last_sync_on) : '-'}</Text>
                    </div>
                  </div>
                </Card>
              </div>
            </Tabs.Panel>

            {/* Technical Details Tab */}
            <Tabs.Panel value="technical-details">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Request Details */}
                <Card className="border border-gray-100" radius="lg">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                        <IconCode size={20} className="text-blue-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">Request Details</h3>
                    </div>
                    <CopyButton value={payment?.payment_request_json || ''}>
                      {({ copied, copy }) => (
                        <Button size="xs" variant="light" color={copied ? 'green' : 'blue'} leftSection={<IconCopy size={14} />} onClick={copy}>
                          {copied ? 'Copied!' : 'Copy JSON'}
                        </Button>
                      )}
                    </CopyButton>
                  </div>
                  
                  <ScrollArea className="h-96">
                    <Code block className="text-xs">
                      {payment?.payment_request_json || 'No request data available'}
                    </Code>
                  </ScrollArea>
                </Card>

                {/* Callback Details */}
                <Card className="border border-gray-100" radius="lg">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                        <IconCircleCheck size={20} className="text-green-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">Callback Response</h3>
                    </div>
                    <CopyButton value={payment?.callback_request_json || ''}>
                      {({ copied, copy }) => (
                        <Button size="xs" variant="light" color={copied ? 'green' : 'blue'} leftSection={<IconCopy size={14} />} onClick={copy}>
                          {copied ? 'Copied!' : 'Copy JSON'}
                        </Button>
                      )}
                    </CopyButton>
                  </div>
                  
                  <ScrollArea className="h-96">
                    <Code block className="text-xs">
                      {payment?.callback_request_json || 'No callback data available'}
                    </Code>
                  </ScrollArea>
                </Card>
              </div>
            </Tabs.Panel>

            {/* JSON Data Tab */}
            <Tabs.Panel value="json-data">
              <Card className="border border-gray-100" radius="lg">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                      <IconJson size={20} className="text-gray-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">Complete Payment Data</h3>
                  </div>
                  <CopyButton value={JSON.stringify(payment || {}, null, 2)}>
                    {({ copied, copy }) => (
                      <Button size="xs" variant="light" color={copied ? 'green' : 'blue'} leftSection={<IconCopy size={14} />} onClick={copy}>
                        {copied ? 'Copied!' : 'Copy All Data'}
                      </Button>
                    )}
                  </CopyButton>
                </div>
                
                <ScrollArea className="h-96">
                  <JsonInput 
                    value={JSON.stringify(payment || {}, null, 2)}
                    readOnly
                    autosize
                    minRows={20}
                    maxRows={30}
                  />
                </ScrollArea>
              </Card>
            </Tabs.Panel>

            {/* Timeline Tab */}
            <Tabs.Panel value="timeline">
              <Card className="border border-gray-100" radius="lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                    <IconHistory size={20} className="text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Payment Timeline</h3>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <IconFileText size={16} className="text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-gray-900">Payment Record Created</h4>
                        <Text size="sm" className="text-gray-500">{payment?.creation ? formatDate(payment.creation) : '-'}</Text>
                      </div>
                      <Text size="sm" className="text-gray-600 mt-1">Payment record was created by {payment?.owner || 'System'}</Text>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <IconClock size={16} className="text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-gray-900">Payment Request Sent</h4>
                        <Text size="sm" className="text-gray-500">{payment?.transaction_timestamp ? formatDate(payment.transaction_timestamp) : '-'}</Text>
                      </div>
                      <Text size="sm" className="text-gray-600 mt-1">Payment request sent to {payment?.service_provider || 'Service Provider'}</Text>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <IconCircleCheck size={16} className="text-green-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-gray-900">Payment Completed</h4>
                        <Text size="sm" className="text-gray-500">{payment?.transaction_timestamp ? formatDate(payment.transaction_timestamp) : '-'}</Text>
                      </div>
                      <Text size="sm" className="text-gray-600 mt-1">Payment successfully processed and confirmed</Text>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <IconEdit size={16} className="text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-gray-900">Record Last Modified</h4>
                        <Text size="sm" className="text-gray-500">{payment?.modified ? formatDate(payment.modified) : '-'}</Text>
                      </div>
                      <Text size="sm" className="text-gray-600 mt-1">Payment record was last updated by {payment?.modified_by || 'System'}</Text>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <IconHistory size={16} className="text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-gray-900">Last Synchronized</h4>
                        <Text size="sm" className="text-gray-500">{payment?.__last_sync_on ? formatDate(payment.__last_sync_on) : '-'}</Text>
                      </div>
                      <Text size="sm" className="text-gray-600 mt-1">Last synchronized with external systems</Text>
                    </div>
                  </div>
                </div>
              </Card>
            </Tabs.Panel>
          </Tabs>
        </Card>
      </div>
    </DashboardLayout>
  );
}
