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
  Grid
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
  IconBuildingBank,
  IconCash,
  IconCheck,
  IconClock,
  IconX,
  IconReceipt,
  IconFileText
} from "@tabler/icons-react";
import { useState } from "react";

interface PurchasePayment {
  id: string;
  paymentNumber: string;
  supplierName: string;
  billNumber: string;
  billAmount: number;
  paymentDate: string;
  amount: number;
  paymentMethod: "Cash" | "Bank Transfer" | "Credit Card" | "Mobile Money" | "Cheque";
  status: "Completed" | "Pending" | "Failed" | "Cancelled";
  reference: string;
  notes: string;
  accountPaid: string;
}

export default function PurchasePaymentsPage() {
  const [paymentDrawerOpened, { open: openPaymentDrawer, close: closePaymentDrawer }] = useDisclosure(false);
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample purchase payments data
  const [purchasePayments, setPurchasePayments] = useState<PurchasePayment[]>([
    {
      id: "1",
      paymentNumber: "PAY-PUR-2024-001",
      supplierName: "Office Supplies Ltd",
      billNumber: "BILL-2024-001",
      billAmount: 493000,
      paymentDate: "2024-12-25",
      amount: 493000,
      paymentMethod: "Bank Transfer",
      status: "Completed",
      reference: "TXN789123456",
      notes: "Full payment for office furniture",
      accountPaid: "Business Bank Account"
    },
    {
      id: "2",
      paymentNumber: "PAY-PUR-2024-002",
      supplierName: "Tech Equipment Co",
      billNumber: "BILL-2024-002",
      billAmount: 986000,
      paymentDate: "2024-12-28",
      amount: 500000,
      paymentMethod: "Bank Transfer",
      status: "Completed",
      reference: "TXN456789123",
      notes: "Partial payment - remaining balance to be paid next month",
      accountPaid: "Business Bank Account"
    },
    {
      id: "3",
      paymentNumber: "PAY-PUR-2024-003",
      supplierName: "Stationery World",
      billNumber: "BILL-2024-003",
      billAmount: 145000,
      paymentDate: "2024-12-20",
      amount: 145000,
      paymentMethod: "Mobile Money",
      status: "Completed",
      reference: "MM147258369",
      notes: "Payment for monthly stationery supplies",
      accountPaid: "M-Pesa Business"
    },
    {
      id: "4",
      paymentNumber: "PAY-PUR-2024-004",
      supplierName: "Utility Services Inc",
      billNumber: "BILL-2024-004",
      billAmount: 52200,
      paymentDate: "2024-12-30",
      amount: 52200,
      paymentMethod: "Bank Transfer",
      status: "Pending",
      reference: "TXN963852741",
      notes: "Payment for utilities - pending bank processing",
      accountPaid: "Business Bank Account"
    },
    {
      id: "5",
      paymentNumber: "PAY-PUR-2024-005",
      supplierName: "Cleaning Services Ltd",
      billNumber: "BILL-2024-005",
      billAmount: 25000,
      paymentDate: "2024-12-22",
      amount: 25000,
      paymentMethod: "Cash",
      status: "Failed",
      reference: "CASH005",
      notes: "Payment failed - insufficient cash on hand",
      accountPaid: "Cash on Hand"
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
      case "Bank Transfer": return <IconBuildingBank size={16} />;
      case "Credit Card": return <IconCreditCard size={16} />;
      case "Mobile Money": return <IconCurrencyDollar size={16} />;
      case "Cheque": return <IconBuildingBank size={16} />;
      default: return <IconCurrencyDollar size={16} />;
    }
  };

  // Filter payments based on active tab and search
  const filteredPayments = purchasePayments.filter(payment => {
    const matchesSearch = payment.paymentNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.supplierName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.billNumber.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === "all") return matchesSearch;
    return matchesSearch && payment.status.toLowerCase() === activeTab;
  });

  // Calculate metrics
  const totalPayments = purchasePayments.length;
  const totalAmount = purchasePayments.filter(p => p.status === "Completed").reduce((sum, payment) => sum + payment.amount, 0);
  const pendingAmount = purchasePayments.filter(p => p.status === "Pending").reduce((sum, payment) => sum + payment.amount, 0);
  const failedAmount = purchasePayments.filter(p => p.status === "Failed").reduce((sum, payment) => sum + payment.amount, 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Purchase Payments</h1>
            <p className="text-gray-600 mt-1">Track and manage payments to suppliers</p>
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
                <p className="text-sm font-medium text-green-900">Total Paid</p>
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
                    placeholder="Search payments by number, supplier, or bill number..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    variant="filled"
                  />
                </div>

                <Table>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Payment Number</Table.Th>
                      <Table.Th>Supplier</Table.Th>
                      <Table.Th>Bill Number</Table.Th>
                      <Table.Th>Payment Date</Table.Th>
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
                          <div className="font-medium">{payment.supplierName}</div>
                        </Table.Td>
                        <Table.Td>
                          <span className="font-mono text-sm">{payment.billNumber}</span>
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
          title="Record Purchase Payment"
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
                  placeholder="PAY-PUR-2024-006"
                  variant="filled"
                  required
                />
                <Select
                  label="Supplier"
                  placeholder="Select supplier"
                  variant="filled"
                  data={[
                    { value: "office", label: "Office Supplies Ltd" },
                    { value: "tech", label: "Tech Equipment Co" },
                    { value: "stationery", label: "Stationery World" },
                    { value: "utilities", label: "Utility Services Inc" }
                  ]}
                  required
                />
                <Select
                  label="Bill"
                  placeholder="Select bill to pay"
                  variant="filled"
                  data={[
                    { value: "bill1", label: "BILL-2024-001 - KES 493,000 (Outstanding: KES 493,000)" },
                    { value: "bill2", label: "BILL-2024-002 - KES 986,000 (Outstanding: KES 486,000)" },
                    { value: "bill3", label: "BILL-2024-004 - KES 52,200 (Outstanding: KES 52,200)" }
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
                <Grid>
                  <Grid.Col span={6}>
                    <TextInput
                      label="Payment Date"
                      type="date"
                      variant="filled"
                      required
                    />
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <NumberInput
                      label="Amount"
                      placeholder="0.00"
                      variant="filled"
                      min={0}
                      decimalScale={2}
                      required
                    />
                  </Grid.Col>
                </Grid>
                <Select
                  label="Payment Method"
                  variant="filled"
                  data={[
                    { value: "bank_transfer", label: "Bank Transfer" },
                    { value: "cash", label: "Cash" },
                    { value: "credit_card", label: "Credit Card" },
                    { value: "mobile_money", label: "Mobile Money" },
                    { value: "cheque", label: "Cheque" }
                  ]}
                  required
                />
                <Select
                  label="Payment Account"
                  variant="filled"
                  data={[
                    { value: "business_bank", label: "Business Bank Account" },
                    { value: "cash_hand", label: "Cash on Hand" },
                    { value: "mpesa", label: "M-Pesa Business" },
                    { value: "credit_card", label: "Business Credit Card" }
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
                    { value: "pending", label: "Pending" }
                  ]}
                  defaultValue="completed"
                />
              </div>
            </div>

            <Divider />

            {/* Bill Summary */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold mb-2">Bill Summary</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Bill Amount:</span>
                  <span className="font-mono">{formatCurrency(0)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Previous Payments:</span>
                  <span className="font-mono">{formatCurrency(0)}</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span>Outstanding Balance:</span>
                  <span className="font-mono text-red-600">{formatCurrency(0)}</span>
                </div>
              </div>
            </div>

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
