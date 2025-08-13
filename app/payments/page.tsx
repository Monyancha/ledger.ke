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
  Divider,
  Grid,
  Switch
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { 
  IconPlus,
  IconDownload,
  IconDots,
  IconEdit,
  IconTrash,
  IconEye,
  IconCurrencyDollar,
  IconCheck,
  IconX,
  IconClock,
  IconFileText
} from "@tabler/icons-react";
import { useState } from "react";

interface Payment {
  id: string;
  paymentNumber: string;
  customerName: string;
  customerEmail: string;
  amount: number;
  method: "M-Pesa" | "Bank Transfer" | "Cash" | "Airtel Money" | "T-Kash";
  status: "Successful" | "Pending" | "Failed" | "Cancelled";
  reference: string;
  date: string;
  description: string;
}

export default function PaymentsPage() {
  const [paymentDrawerOpened, { open: openPaymentDrawer, close: closePaymentDrawer }] = useDisclosure(false);
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample payments data
  const [payments, setPayments] = useState<Payment[]>([
    {
      id: "1",
      paymentNumber: "PAY-001",
      customerName: "John Doe",
      customerEmail: "john@example.com",
      amount: 150000,
      method: "M-Pesa",
      status: "Successful",
      reference: "MP240101001",
      date: "2024-01-15",
      description: "Loan repayment - Invoice INV-001"
    },
    {
      id: "2",
      paymentNumber: "PAY-002",
      customerName: "Jane Smith",
      customerEmail: "jane@example.com",
      amount: 75000,
      method: "Bank Transfer",
      status: "Pending",
      reference: "BT240101002",
      date: "2024-01-16",
      description: "Service payment - Invoice INV-002"
    },
    {
      id: "3",
      paymentNumber: "PAY-003",
      customerName: "Bob Johnson",
      customerEmail: "bob@example.com",
      amount: 200000,
      method: "Cash",
      status: "Successful",
      reference: "CASH001",
      date: "2024-01-17",
      description: "Product payment - Invoice INV-003"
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
      case "Successful": return "green";
      case "Pending": return "orange";
      case "Failed": return "red";
      case "Cancelled": return "gray";
      default: return "gray";
    }
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case "M-Pesa": return "green";
      case "Bank Transfer": return "blue";
      case "Cash": return "orange";
      case "Airtel Money": return "red";
      case "T-Kash": return "purple";
      default: return "gray";
    }
  };

  // Filter payments based on active tab and search
  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.paymentNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === "all") return matchesSearch;
    return matchesSearch && payment.status.toLowerCase() === activeTab;
  });

  // Calculate metrics
  const totalPayments = payments.length;
  const successfulPayments = payments.filter(p => p.status === "Successful").length;
  const totalAmount = payments.reduce((sum, payment) => sum + payment.amount, 0);
  const pendingAmount = payments.filter(p => p.status === "Pending").reduce((sum, p) => sum + p.amount, 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
            <p className="text-gray-600 mt-1">Track and manage all payment transactions</p>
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
          <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Payments</p>
                <p className="text-2xl font-bold text-blue-700">{totalPayments}</p>
              </div>
              <IconFileText className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Successful</p>
                <p className="text-2xl font-bold text-green-700">{successfulPayments}</p>
              </div>
              <IconCheck className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-900">Total Amount</p>
                <p className="text-2xl font-bold text-purple-700">{formatCurrency(totalAmount)}</p>
              </div>
              <IconCurrencyDollar className="text-purple-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">Pending Amount</p>
                <p className="text-2xl font-bold text-orange-700">{formatCurrency(pendingAmount)}</p>
              </div>
              <IconClock className="text-orange-600" size={32} />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Paper shadow="sm" style={{ borderRadius: '10px' }}>
          <Tabs value={activeTab} onChange={(value) => setActiveTab(value || "all")} color="#a33da1">
            <Tabs.List>
              <Tabs.Tab value="all">All Payments</Tabs.Tab>
              <Tabs.Tab value="successful">Successful</Tabs.Tab>
              <Tabs.Tab value="pending">Pending</Tabs.Tab>
              <Tabs.Tab value="failed">Failed</Tabs.Tab>
              <Tabs.Tab value="cancelled">Cancelled</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value={activeTab} pt="md">
              <div className="p-4">
                {/* Search Bar */}
                <div className="mb-4">
                  <TextInput
                    placeholder="Search payments by number or customer name..."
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
                      <Table.Th>Amount</Table.Th>
                      <Table.Th>Method</Table.Th>
                      <Table.Th>Reference</Table.Th>
                      <Table.Th>Date</Table.Th>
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
                          <div>
                            <div className="font-medium">{payment.customerName}</div>
                            <div className="text-sm text-gray-500">{payment.customerEmail}</div>
                          </div>
                        </Table.Td>
                        <Table.Td className="font-mono font-semibold">
                          {formatCurrency(payment.amount)}
                        </Table.Td>
                        <Table.Td>
                          <Badge color={getMethodColor(payment.method)} variant="light">
                            {payment.method}
                          </Badge>
                        </Table.Td>
                        <Table.Td>
                          <span className="font-mono text-sm">{payment.reference}</span>
                        </Table.Td>
                        <Table.Td>
                          {new Date(payment.date).toLocaleDateString()}
                        </Table.Td>
                        <Table.Td>
                          <Badge color={getStatusColor(payment.status)} variant="light">
                            {payment.status}
                          </Badge>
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
                                View Details
                              </Menu.Item>
                              <Menu.Item leftSection={<IconEdit size={14} />}>
                                Edit Payment
                              </Menu.Item>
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
          title="Record New Payment"
          position="right"
          size="xl"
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
                  placeholder="PAY-004"
                  variant="filled"
                  required
                />
                <Select
                  label="Customer"
                  placeholder="Select customer"
                  variant="filled"
                  data={[
                    { value: "john", label: "John Doe" },
                    { value: "jane", label: "Jane Smith" },
                    { value: "bob", label: "Bob Johnson" }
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
                <NumberInput
                  label="Amount"
                  placeholder="0.00"
                  variant="filled"
                  required
                  min={0}
                  decimalScale={2}
                  leftSection="KES"
                />
                <Select
                  label="Payment Method"
                  variant="filled"
                  data={[
                    { value: "mpesa", label: "M-Pesa" },
                    { value: "bank", label: "Bank Transfer" },
                    { value: "cash", label: "Cash" },
                    { value: "airtel", label: "Airtel Money" },
                    { value: "tkash", label: "T-Kash" }
                  ]}
                  required
                />
                <TextInput
                  label="Reference Number"
                  placeholder="Transaction reference"
                  variant="filled"
                  required
                />
                <TextInput
                  label="Payment Date"
                  type="date"
                  variant="filled"
                  required
                />
                <Textarea
                  label="Description"
                  placeholder="Payment description"
                  variant="filled"
                  rows={3}
                />
              </div>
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
