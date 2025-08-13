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
  Group
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { 
  IconPlus,
  IconDownload,
  IconDots,
  IconEdit,
  IconTrash,
  IconEye,
  IconSend,
  IconPrinter,
  IconReceipt,
  IconCurrencyDollar,
  IconFileText,
  IconCalendar,
  IconMinus,
  IconCheck,
  IconX,
  IconClock
} from "@tabler/icons-react";
import { useState } from "react";

interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

interface Invoice {
  id: string;
  invoiceNumber: string;
  customerName: string;
  customerEmail: string;
  customerAddress: string;
  invoiceDate: string;
  dueDate: string;
  subtotal: number;
  taxAmount: number;
  totalAmount: number;
  paidAmount: number;
  status: "Draft" | "Sent" | "Paid" | "Overdue" | "Cancelled";
  items: InvoiceItem[];
  notes: string;
  terms: string;
}

export default function SalesInvoicesPage() {
  const [invoiceDrawerOpened, { open: openInvoiceDrawer, close: closeInvoiceDrawer }] = useDisclosure(false);
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample invoices data
  const [invoices, setInvoices] = useState<Invoice[]>([
    {
      id: "1",
      invoiceNumber: "INV-2024-001",
      customerName: "ABC Corporation",
      customerEmail: "accounts@abccorp.com",
      customerAddress: "123 Business Street, Nairobi",
      invoiceDate: "2024-12-15",
      dueDate: "2025-01-15",
      subtotal: 250000,
      taxAmount: 40000,
      totalAmount: 290000,
      paidAmount: 290000,
      status: "Paid",
      items: [
        { id: "1", description: "Business Consulting Services", quantity: 20, unitPrice: 10000, total: 200000 },
        { id: "2", description: "Strategic Planning Workshop", quantity: 1, unitPrice: 50000, total: 50000 }
      ],
      notes: "Thank you for your business",
      terms: "Payment due within 30 days"
    },
    {
      id: "2",
      invoiceNumber: "INV-2024-002",
      customerName: "Tech Solutions Ltd",
      customerEmail: "billing@techsolutions.com",
      customerAddress: "456 Tech Avenue, Mombasa",
      invoiceDate: "2024-12-20",
      dueDate: "2025-01-20",
      subtotal: 180000,
      taxAmount: 28800,
      totalAmount: 208800,
      paidAmount: 0,
      status: "Sent",
      items: [
        { id: "1", description: "Software Development", quantity: 40, unitPrice: 4000, total: 160000 },
        { id: "2", description: "Technical Support", quantity: 1, unitPrice: 20000, total: 20000 }
      ],
      notes: "Include setup and training",
      terms: "Payment due within 30 days"
    },
    {
      id: "3",
      invoiceNumber: "INV-2024-003",
      customerName: "Global Enterprises",
      customerEmail: "finance@global.com",
      customerAddress: "789 Corporate Plaza, Kisumu",
      invoiceDate: "2024-11-15",
      dueDate: "2024-12-15",
      subtotal: 150000,
      taxAmount: 24000,
      totalAmount: 174000,
      paidAmount: 50000,
      status: "Overdue",
      items: [
        { id: "1", description: "Marketing Campaign", quantity: 1, unitPrice: 120000, total: 120000 },
        { id: "2", description: "Brand Design", quantity: 1, unitPrice: 30000, total: 30000 }
      ],
      notes: "Campaign launch delayed due to approval process",
      terms: "Payment due within 30 days"
    },
    {
      id: "4",
      invoiceNumber: "INV-2024-004",
      customerName: "StartUp Inc",
      customerEmail: "admin@startup.com",
      customerAddress: "321 Innovation Hub, Nakuru",
      invoiceDate: "2024-12-28",
      dueDate: "2025-01-28",
      subtotal: 0,
      taxAmount: 0,
      totalAmount: 0,
      paidAmount: 0,
      status: "Draft",
      items: [],
      notes: "",
      terms: "Payment due within 30 days"
    }
  ]);

  // Sample invoice items for new invoice
  const [invoiceItems, setInvoiceItems] = useState<InvoiceItem[]>([
    { id: "1", description: "", quantity: 1, unitPrice: 0, total: 0 }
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
      case "Draft": return "gray";
      case "Sent": return "blue";
      case "Paid": return "green";
      case "Overdue": return "red";
      case "Cancelled": return "dark";
      default: return "gray";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Draft": return <IconFileText size={16} />;
      case "Sent": return <IconSend size={16} />;
      case "Paid": return <IconCheck size={16} />;
      case "Overdue": return <IconClock size={16} />;
      case "Cancelled": return <IconX size={16} />;
      default: return <IconFileText size={16} />;
    }
  };

  // Filter invoices based on active tab and search
  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === "all") return matchesSearch;
    return matchesSearch && invoice.status.toLowerCase() === activeTab;
  });

  // Calculate metrics
  const totalInvoices = invoices.length;
  const totalAmount = invoices.reduce((sum, inv) => sum + inv.totalAmount, 0);
  const paidAmount = invoices.reduce((sum, inv) => sum + inv.paidAmount, 0);
  const outstandingAmount = totalAmount - paidAmount;
  const overdueAmount = invoices.filter(inv => inv.status === "Overdue").reduce((sum, inv) => sum + (inv.totalAmount - inv.paidAmount), 0);

  // Add new invoice item
  const addInvoiceItem = () => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      description: "",
      quantity: 1,
      unitPrice: 0,
      total: 0
    };
    setInvoiceItems([...invoiceItems, newItem]);
  };

  // Remove invoice item
  const removeInvoiceItem = (id: string) => {
    if (invoiceItems.length > 1) {
      setInvoiceItems(invoiceItems.filter(item => item.id !== id));
    }
  };

  // Update invoice item
  const updateInvoiceItem = (id: string, field: keyof InvoiceItem, value: any) => {
    setInvoiceItems(items => items.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        if (field === 'quantity' || field === 'unitPrice') {
          updatedItem.total = updatedItem.quantity * updatedItem.unitPrice;
        }
        return updatedItem;
      }
      return item;
    }));
  };

  // Calculate totals for new invoice
  const invoiceSubtotal = invoiceItems.reduce((sum, item) => sum + item.total, 0);
  const invoiceTax = invoiceSubtotal * 0.16; // 16% VAT
  const invoiceTotal = invoiceSubtotal + invoiceTax;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Sales Invoices</h1>
            <p className="text-gray-600 mt-1">Create and manage customer invoices</p>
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
              onClick={openInvoiceDrawer}
            >
              Create Invoice
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Invoices</p>
                <p className="text-2xl font-bold text-blue-700">{totalInvoices}</p>
              </div>
              <IconReceipt className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Total Revenue</p>
                <p className="text-2xl font-bold text-green-700">{formatCurrency(totalAmount)}</p>
              </div>
              <IconCurrencyDollar className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-900">Paid Amount</p>
                <p className="text-2xl font-bold text-purple-700">{formatCurrency(paidAmount)}</p>
              </div>
              <IconCheck className="text-purple-600" size={32} />
            </div>
          </div>
          <div className="bg-red-50 rounded-lg p-4 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-900">Outstanding</p>
                <p className="text-2xl font-bold text-red-700">{formatCurrency(outstandingAmount)}</p>
              </div>
              <IconClock className="text-red-600" size={32} />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Paper shadow="sm">
          <Tabs value={activeTab} onChange={(value) => setActiveTab(value || "all")} color="#a33da1">
            <Tabs.List>
              <Tabs.Tab value="all">All Invoices</Tabs.Tab>
              <Tabs.Tab value="draft">Draft</Tabs.Tab>
              <Tabs.Tab value="sent">Sent</Tabs.Tab>
              <Tabs.Tab value="paid">Paid</Tabs.Tab>
              <Tabs.Tab value="overdue">Overdue</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value={activeTab} pt="md">
              <div className="p-4">
                {/* Search Bar */}
                <div className="mb-4">
                  <TextInput
                    placeholder="Search invoices by number or customer name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    variant="filled"
                  />
                </div>

                <Table>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Invoice Number</Table.Th>
                      <Table.Th>Customer</Table.Th>
                      <Table.Th>Invoice Date</Table.Th>
                      <Table.Th>Due Date</Table.Th>
                      <Table.Th>Amount</Table.Th>
                      <Table.Th>Paid</Table.Th>
                      <Table.Th>Status</Table.Th>
                      <Table.Th>Actions</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {filteredInvoices.map((invoice) => (
                      <Table.Tr key={invoice.id}>
                        <Table.Td>
                          <span className="font-mono font-medium">{invoice.invoiceNumber}</span>
                        </Table.Td>
                        <Table.Td>
                          <div>
                            <div className="font-medium">{invoice.customerName}</div>
                            <div className="text-sm text-gray-500">{invoice.customerEmail}</div>
                          </div>
                        </Table.Td>
                        <Table.Td>{new Date(invoice.invoiceDate).toLocaleDateString()}</Table.Td>
                        <Table.Td>
                          <span className={
                            new Date(invoice.dueDate) < new Date() && invoice.status !== "Paid" 
                              ? "text-red-600 font-medium" 
                              : ""
                          }>
                            {new Date(invoice.dueDate).toLocaleDateString()}
                          </span>
                        </Table.Td>
                        <Table.Td className="font-mono font-semibold">
                          {formatCurrency(invoice.totalAmount)}
                        </Table.Td>
                        <Table.Td className="font-mono">
                          {formatCurrency(invoice.paidAmount)}
                        </Table.Td>
                        <Table.Td>
                          <div className="flex items-center gap-2">
                            {getStatusIcon(invoice.status)}
                            <Badge color={getStatusColor(invoice.status)} variant="light">
                              {invoice.status}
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
                                View Invoice
                              </Menu.Item>
                              <Menu.Item leftSection={<IconEdit size={14} />}>
                                Edit Invoice
                              </Menu.Item>
                              <Menu.Item leftSection={<IconPrinter size={14} />}>
                                Print
                              </Menu.Item>
                              <Menu.Item leftSection={<IconSend size={14} />}>
                                Send to Customer
                              </Menu.Item>
                              {invoice.status !== "Paid" && (
                                <Menu.Item leftSection={<IconCheck size={14} />} color="green">
                                  Mark as Paid
                                </Menu.Item>
                              )}
                              <Menu.Divider />
                              <Menu.Item leftSection={<IconTrash size={14} />} color="red">
                                Delete Invoice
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

        {/* Create Invoice Drawer */}
        <Drawer
          opened={invoiceDrawerOpened}
          onClose={closeInvoiceDrawer}
          title="Create Invoice"
          position="right"
          size="xl"
          overlayProps={{ opacity: 0.6 }}
          offset={8}
          radius="md"
        >
          <div className="space-y-6">
            {/* Customer Information */}
            <div>
              <h3 className="font-semibold mb-3">Customer Information</h3>
              <div className="space-y-3">
                <TextInput
                  label="Customer Name"
                  placeholder="Enter customer name"
                  variant="filled"
                  required
                />
                <TextInput
                  label="Email Address"
                  placeholder="customer@example.com"
                  variant="filled"
                  type="email"
                  required
                />
                <Textarea
                  label="Billing Address"
                  placeholder="Enter customer billing address"
                  variant="filled"
                  rows={3}
                />
              </div>
            </div>

            <Divider />

            {/* Invoice Details */}
            <div>
              <h3 className="font-semibold mb-3">Invoice Details</h3>
              <div className="grid grid-cols-2 gap-3">
                <TextInput
                  label="Invoice Number"
                  placeholder="INV-2024-005"
                  variant="filled"
                  required
                />
                <TextInput
                  label="Invoice Date"
                  type="date"
                  variant="filled"
                  required
                />
                <TextInput
                  label="Due Date"
                  type="date"
                  variant="filled"
                  required
                />
                <Select
                  label="Payment Terms"
                  variant="filled"
                  data={[
                    { value: "net30", label: "Net 30 days" },
                    { value: "net15", label: "Net 15 days" },
                    { value: "due_on_receipt", label: "Due on receipt" },
                    { value: "net60", label: "Net 60 days" }
                  ]}
                  defaultValue="net30"
                />
              </div>
            </div>

            <Divider />

            {/* Invoice Items */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">Invoice Items</h3>
                <Button
                  size="sm"
                  variant="outline"
                  color="#a33da1"
                  leftSection={<IconPlus size={16} />}
                  onClick={addInvoiceItem}
                >
                  Add Item
                </Button>
              </div>
              
              <div className="space-y-3">
                {invoiceItems.map((item, index) => (
                  <div key={item.id} className="grid grid-cols-12 gap-2 items-end">
                    <div className="col-span-5">
                      <TextInput
                        label={index === 0 ? "Description" : ""}
                        placeholder="Service/product description"
                        variant="filled"
                        value={item.description}
                        onChange={(e) => updateInvoiceItem(item.id, 'description', e.target.value)}
                      />
                    </div>
                    <div className="col-span-2">
                      <NumberInput
                        label={index === 0 ? "Qty" : ""}
                        placeholder="1"
                        variant="filled"
                        min={1}
                        value={item.quantity}
                        onChange={(value) => updateInvoiceItem(item.id, 'quantity', value || 1)}
                      />
                    </div>
                    <div className="col-span-2">
                      <NumberInput
                        label={index === 0 ? "Unit Price" : ""}
                        placeholder="0.00"
                        variant="filled"
                        min={0}
                        decimalScale={2}
                        value={item.unitPrice}
                        onChange={(value) => updateInvoiceItem(item.id, 'unitPrice', value || 0)}
                      />
                    </div>
                    <div className="col-span-2">
                      <NumberInput
                        label={index === 0 ? "Total" : ""}
                        value={item.total}
                        variant="filled"
                        readOnly
                        decimalScale={2}
                      />
                    </div>
                    <div className="col-span-1">
                      <ActionIcon
                        color="red"
                        variant="subtle"
                        onClick={() => removeInvoiceItem(item.id)}
                        disabled={invoiceItems.length === 1}
                      >
                        <IconMinus size={16} />
                      </ActionIcon>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="mt-6 space-y-2 bg-gray-50 p-4 rounded">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-mono">{formatCurrency(invoiceSubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>VAT (16%):</span>
                  <span className="font-mono">{formatCurrency(invoiceTax)}</span>
                </div>
                <Divider />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total:</span>
                  <span className="font-mono">{formatCurrency(invoiceTotal)}</span>
                </div>
              </div>
            </div>

            <Divider />

            {/* Additional Information */}
            <div>
              <h3 className="font-semibold mb-3">Additional Information</h3>
              <div className="space-y-3">
                <Textarea
                  label="Notes"
                  placeholder="Any additional notes for the customer"
                  variant="filled"
                  rows={2}
                />
                <Textarea
                  label="Terms & Conditions"
                  placeholder="Payment terms and conditions"
                  variant="filled"
                  rows={2}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                color="#ff6900"
                onClick={closeInvoiceDrawer}
                fullWidth
              >
                Cancel
              </Button>
              <Button
                variant="outline"
                color="#a33da1"
                onClick={closeInvoiceDrawer}
                fullWidth
              >
                Save as Draft
              </Button>
              <Button
                color="#a33da1"
                onClick={closeInvoiceDrawer}
                fullWidth
              >
                Create & Send
              </Button>
            </div>
          </div>
        </Drawer>
      </div>
    </DashboardLayout>
  );
}
