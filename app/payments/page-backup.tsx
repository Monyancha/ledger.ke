"use client";

import React from "react";
import DashboardLayout from "@/components/layout/dashboard-layout";
import { 
  Button, 
  Table, 
  Badge, 
  Tabs, 
  Paper,
  TextInput,
  Select,
  Drawer,
  ActionIcon,
  Menu,
  NumberInput,
  Textarea,
  Divider
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { 
  IconPlus,
  IconDownload,
  IconDots,
  IconEdit,
  IconTrash,
  IconEye,
  IconPrinter,
  IconCurrencyDollar,
  IconCreditCard,
  IconBank,
  IconCash,
  IconCheck,
  IconClock,
  IconX
} from "@tabler/icons-react";
import { useState } from "react";

interface Payment {
  id: string;
  paymentNumber: string;
  customerName: string;
  invoiceNumber: string;
  paymentDate: string;
  amount: number;
  paymentMethod: "Cash" | "Bank Transfer" | "Credit Card" | "Mobile Money" | "Cheque";
  status: "Completed" | "Pending" | "Failed" | "Cancelled";
  reference: string;
  notes: string;
}

export default function PaymentsPage() {
  const [paymentDrawerOpened, { open: openPaymentDrawer, close: closePaymentDrawer }] = useDisclosure(false);
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample payments data
  const [payments, setPayments] = useState<Payment[]>([
    {
      id: "1",
      paymentNumber: "PAY-2024-001",
      customerName: "ABC Corporation",
      invoiceNumber: "INV-2024-001",
      paymentDate: "2024-12-20",
      amount: 290000,
      paymentMethod: "Bank Transfer",
      status: "Completed",
      reference: "TXN123456789",
      notes: "Payment received on time"
    },
    {
      id: "2",
      paymentNumber: "PAY-2024-002",
      customerName: "Tech Solutions Ltd",
      invoiceNumber: "INV-2024-002",
      paymentDate: "2024-12-22",
      amount: 150000,
      paymentMethod: "Mobile Money",
      status: "Pending",
      reference: "MM987654321",
      notes: "Payment processing"
    },
    {
      id: "3",
      paymentNumber: "PAY-2024-003",
      customerName: "Global Enterprises",
      invoiceNumber: "INV-2024-003",
      paymentDate: "2024-12-18",
      amount: 75000,
      paymentMethod: "Credit Card",
      status: "Failed",
      reference: "CC456789123",
      notes: "Card declined - insufficient funds"
    },
    {
      id: "4",
      paymentNumber: "PAY-2024-004",
      customerName: "StartUp Inc",
      invoiceNumber: "INV-2024-004",
      paymentDate: "2024-12-25",
      amount: 120000,
      paymentMethod: "Cash",
      status: "Completed",
      reference: "CASH001",
      notes: "Cash payment received at office"
    }
  ]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed": return "green";
      case "Pending": return "orange";
      case "Failed": return "red";
      case "Cancelled": return "gray";
      default: return "gray";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Completed": return <IconCheck size={16} />;
      case "Pending": return <IconClock size={16} />;
      case "Failed": return <IconX size={16} />;
      case "Cancelled": return <IconX size={16} />;
      default: return <IconClock size={16} />;
    }
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case "Cash": return <IconCash size={16} />;
      case "Bank Transfer": return <IconBank size={16} />;
      case "Credit Card": return <IconCreditCard size={16} />;
      case "Mobile Money": return <IconCurrencyDollar size={16} />;
      case "Cheque": return <IconBank size={16} />;
      default: return <IconCurrencyDollar size={16} />;
    }
  };

  // Filter payments based on active tab and search
  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.paymentNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === "all") return matchesSearch;
    return matchesSearch && payment.status.toLowerCase() === activeTab;
  });

  // Calculate metrics
  const totalPayments = payments.length;
  const totalAmount = payments.filter(p => p.status === "Completed").reduce((sum, payment) => sum + payment.amount, 0);
  const pendingAmount = payments.filter(p => p.status === "Pending").reduce((sum, payment) => sum + payment.amount, 0);
  const failedAmount = payments.filter(p => p.status === "Failed").reduce((sum, payment) => sum + payment.amount, 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
            <p className="text-gray-600 mt-1">Track and manage customer payments</p>
          </div>
          <div className="flex gap-2">
            <Button 
              leftSection={<IconDownload size={16} />}
              variant="outline"
              color="#a33da1"
            >
              Export
            </Button>
            <Button 
              leftSection={<IconPlus size={16} />}
              color="#a33da1"
              onClick={openPaymentDrawer}
            >
              Record Payment
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Payments</p>
                <p className="text-2xl font-bold text-blue-700">{totalPayments}</p>
              </div>
              <IconCurrencyDollar className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Completed</p>
                <p className="text-2xl font-bold text-green-700">{formatCurrency(totalAmount)}</p>
              </div>
              <IconCheck className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">Pending</p>
                <p className="text-2xl font-bold text-orange-700">{formatCurrency(pendingAmount)}</p>
              </div>
              <IconClock className="text-orange-600" size={32} />
            </div>
          </div>
          <div className="bg-red-50 rounded-lg p-4 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-900">Failed</p>
                <p className="text-2xl font-bold text-red-700">{formatCurrency(failedAmount)}</p>
              </div>
              <IconX className="text-red-600" size={32} />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Paper shadow="sm">
          <Tabs value={activeTab} onChange={(value) => setActiveTab(value || "all")} color="#a33da1">
            <Tabs.List>
              <Tabs.Tab value="all">All Payments</Tabs.Tab>
              <Tabs.Tab value="completed">Completed</Tabs.Tab>
              <Tabs.Tab value="pending">Pending</Tabs.Tab>
              <Tabs.Tab value="failed">Failed</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value={activeTab} pt="md">
              <div className="p-4">
                {/* Search Bar */}
                <div className="mb-4">
                  <TextInput
                    placeholder="Search payments by number, customer, or invoice..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    variant="filled"
                  />
                </div>

                <Table>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Payment Number</Table.Th>
                      <Table.Th>Customer</Table.Th>
                      <Table.Th>Invoice</Table.Th>
                      <Table.Th>Date</Table.Th>
                      <Table.Th>Amount</Table.Th>
                      <Table.Th>Method</Table.Th>
                      <Table.Th>Status</Table.Th>
                      <Table.Th>Actions</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {filteredPayments.map((payment) => (
                      <Table.Tr key={payment.id}>
                        <Table.Td>
                          <span className="font-mono font-medium">{payment.paymentNumber}</span>
                        </Table.Td>
                        <Table.Td>
                          <div className="font-medium">{payment.customerName}</div>
                        </Table.Td>
                        <Table.Td>
                          <span className="font-mono text-sm">{payment.invoiceNumber}</span>
                        </Table.Td>
                        <Table.Td>{new Date(payment.paymentDate).toLocaleDateString()}</Table.Td>
                        <Table.Td className="font-mono font-semibold">
                          {formatCurrency(payment.amount)}
                        </Table.Td>
                        <Table.Td>
                          <div className="flex items-center gap-2">
                            {getPaymentMethodIcon(payment.paymentMethod)}
                            <span className="text-sm">{payment.paymentMethod}</span>
                          </div>
                        </Table.Td>
                        <Table.Td>
                          <div className="flex items-center gap-2">
                            {getStatusIcon(payment.status)}
                            <Badge color={getStatusColor(payment.status)} variant="light">
                              {payment.status}
                            </Badge>
                          </div>
                        </Table.Td>
                        <Table.Td>
                          <Menu shadow="md">
                            <Menu.Target>
                              <ActionIcon variant="subtle" color="#a33da1">
                                <IconDots size={16} />
                              </ActionIcon>
                            </Menu.Target>
                            <Menu.Dropdown>
                              <Menu.Item leftSection={<IconEye size={14} />}>
                                View Payment
                              </Menu.Item>
                              <Menu.Item leftSection={<IconEdit size={14} />}>
                                Edit Payment
                              </Menu.Item>
                              <Menu.Item leftSection={<IconPrinter size={14} />}>
                                Print Receipt
                              </Menu.Item>
                              {payment.status === "Pending" && (
                                <>
                                  <Menu.Item leftSection={<IconCheck size={14} />} color="green">
                                    Mark as Completed
                                  </Menu.Item>
                                  <Menu.Item leftSection={<IconX size={14} />} color="red">
                                    Mark as Failed
                                  </Menu.Item>
                                </>
                              )}
                              <Menu.Divider />
                              <Menu.Item leftSection={<IconTrash size={14} />} color="red">
                                Delete Payment
                              </Menu.Item>
                            </Menu.Dropdown>
                          </Menu>
                        </Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </div>
            </Tabs.Panel>
          </Tabs>
        </Paper>

        {/* Record Payment Drawer */}
        <Drawer
          opened={paymentDrawerOpened}
          onClose={closePaymentDrawer}
          title="Record Payment"
          position="right"
          size="lg"
          overlayProps={{ opacity: 0.6 }}
          offset={8}
          radius="md"
        >
          <div className="space-y-6">
            {/* Payment Information */}
            <div>
              <h3 className="font-semibold mb-3">Payment Information</h3>
              <div className="space-y-3">
                <TextInput
                  label="Payment Number"
                  placeholder="PAY-2024-005"
                  variant="filled"
                  required
                />
                <Select
                  label="Customer"
                  placeholder="Select customer"
                  variant="filled"
                  data={[
                    { value: "abc", label: "ABC Corporation" },
                    { value: "tech", label: "Tech Solutions Ltd" },
                    { value: "global", label: "Global Enterprises" },
                    { value: "startup", label: "StartUp Inc" }
                  ]}
                  required
                />
                <Select
                  label="Invoice"
                  placeholder="Select invoice"
                  variant="filled"
                  data={[
                    { value: "inv1", label: "INV-2024-001 - KES 290,000" },
                    { value: "inv2", label: "INV-2024-002 - KES 208,800" },
                    { value: "inv3", label: "INV-2024-003 - KES 174,000" }
                  ]}
                  required
                />
              </div>
            </div>

            <Divider />

            {/* Payment Details */}
            <div>
              <h3 className="font-semibold mb-3">Payment Details</h3>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <TextInput
                    label="Payment Date"
                    type="date"
                    variant="filled"
                    required
                  />
                  <NumberInput
                    label="Amount"
                    placeholder="0.00"
                    variant="filled"
                    min={0}
                    decimalScale={2}
                    required
                  />
                </div>
                <Select
                  label="Payment Method"
                  variant="filled"
                  data={[
                    { value: "cash", label: "Cash" },
                    { value: "bank_transfer", label: "Bank Transfer" },
                    { value: "credit_card", label: "Credit Card" },
                    { value: "mobile_money", label: "Mobile Money" },
                    { value: "cheque", label: "Cheque" }
                  ]}
                  required
                />
                <TextInput
                  label="Reference Number"
                  placeholder="Transaction reference"
                  variant="filled"
                />
                <Select
                  label="Status"
                  variant="filled"
                  data={[
                    { value: "completed", label: "Completed" },
                    { value: "pending", label: "Pending" },
                    { value: "failed", label: "Failed" }
                  ]}
                  defaultValue="completed"
                />
              </div>
            </div>

            <Divider />

            {/* Additional Information */}
            <div>
              <h3 className="font-semibold mb-3">Additional Information</h3>
              <Textarea
                label="Notes"
                placeholder="Any additional notes about this payment"
                variant="filled"
                rows={3}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                color="#ff6900"
                onClick={closePaymentDrawer}
                fullWidth
              >
                Cancel
              </Button>
              <Button
                color="#a33da1"
                onClick={closePaymentDrawer}
                fullWidth
              >
                Record Payment
              </Button>
            </div>
          </div>
        </Drawer>
      </div>
    </DashboardLayout>
  );
}
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [
      {
        label: "Expected Collections",
        data: [1200000, 1350000, 1180000, 1420000],
        borderColor: "#6b46c1",
        backgroundColor: "rgba(107, 70, 193, 0.1)",
        tension: 0.4,
        fill: true,
      },
      {
        label: "Actual Collections",
        data: [1080000, 1215000, 1062000, 1278000],
        borderColor: "#ff6900",
        backgroundColor: "rgba(255, 105, 0, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const paymentSizeDistributionData = {
    labels: ["< 5K", "5K - 20K", "20K - 50K", "50K - 100K", "100K+"],
    datasets: [
      {
        data: [30, 35, 20, 10, 5],
        backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#ff6900", "#ef4444"],
        borderWidth: 0,
      },
    ],
  }

  const latePaymentAnalysisData = {
    labels: ["On Time", "1-7 Days Late", "8-30 Days Late", "30+ Days Late"],
    datasets: [
      {
        data: [70, 18, 8, 4],
        backgroundColor: ["#10b981", "#f59e0b", "#ff6900", "#ef4444"],
        borderWidth: 0,
      },
    ],
  }

  const paymentChannelPerformanceData = {
    labels: ["M-Pesa", "Bank Transfer", "Cash", "Airtel Money"],
    datasets: [
      {
        label: "Success Rate (%)",
        data: [95, 88, 100, 85],
        backgroundColor: "#10b981",
        borderRadius: 8,
      },
      {
        label: "Average Processing Time (min)",
        data: [2, 15, 0, 5],
        backgroundColor: "#ff6900",
        borderRadius: 8,
      },
    ],
  }

  const monthlyRecoveryData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Recovery Rate (%)",
        data: [78, 82, 75, 85, 80, 88],
        borderColor: "#10b981",
        backgroundColor: "rgba(16, 185, 129, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Payment Analytics</h1>
            <p className="text-gray-600 mt-1">Comprehensive payment processing and collection insights</p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-3">
            <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Export Report
            </button>
            <button className="gradient-bg text-white px-6 py-2 rounded-xl font-medium hover:opacity-90 transition-opacity">
              Record Payment
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Collections"
            value="KES 42.8M"
            change="+14.2% from last month"
            changeType="positive"
            color="orange"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
            }
          />
          <StatCard
            title="Success Rate"
            value="94.2%"
            change="+2.1% from last month"
            changeType="positive"
            color="green"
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
          <StatCard
            title="Avg Payment Size"
            value="KES 23K"
            change="+5.8% from last month"
            changeType="positive"
            color="purple"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                />
              </svg>
            }
          />
          <StatCard
            title="Failed Payments"
            value="KES 2.1M"
            change="-8.3% from last month"
            changeType="positive"
            color="red"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z"
                />
              </svg>
            }
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper type="line" data={paymentVolumeData} title="Monthly Payment Volume" height={350} />
          <ChartWrapper type="doughnut" data={paymentMethodData} title="Payment Method Distribution" height={350} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper type="pie" data={paymentStatusData} title="Payment Status Overview" height={350} />
          <ChartWrapper type="bar" data={dailyPaymentTrendData} title="Daily Payment Comparison" height={350} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper type="bar" data={paymentTimingData} title="Payment Distribution by Time" height={350} />
          <ChartWrapper
            type="line"
            data={collectionEfficiencyData}
            title="Collection Efficiency Tracking"
            height={350}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper
            type="doughnut"
            data={paymentSizeDistributionData}
            title="Payment Size Distribution"
            height={350}
          />
          <ChartWrapper type="polarArea" data={latePaymentAnalysisData} title="Payment Timing Analysis" height={350} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper
            type="bar"
            data={paymentChannelPerformanceData}
            title="Payment Channel Performance"
            height={350}
          />
          <ChartWrapper type="line" data={monthlyRecoveryData} title="Monthly Recovery Rate" height={350} />
        </div>
      </div>
    </DashboardLayout>
  )
}
