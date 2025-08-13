"use client";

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
import { useRouter } from "next/navigation";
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
  IconMinus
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
  issueDate: string;
  dueDate: string;
  subtotal: number;
  taxAmount: number;
  totalAmount: number;
  status: "Draft" | "Sent" | "Paid" | "Overdue" | "Cancelled";
  items: InvoiceItem[];
  notes: string;
  terms: string;
}

export default function SalesInvoicesPage() {
  const router = useRouter();
  const [invoiceDrawerOpened, { open: openInvoiceDrawer, close: closeInvoiceDrawer }] = useDisclosure(false);
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample invoices data
  const [invoices, setInvoices] = useState<Invoice[]>([
    {
      id: "1",
      invoiceNumber: "INV-2024-001",
      customerName: "ABC Corporation",
      customerEmail: "billing@abccorp.com",
      customerAddress: "123 Business St, Nairobi",
      issueDate: "2024-12-15",
      dueDate: "2025-01-15",
      subtotal: 150000,
      taxAmount: 24000,
      totalAmount: 174000,
      status: "Sent",
      items: [
        { id: "1", description: "Laptop Computer", quantity: 2, unitPrice: 65000, total: 130000 },
        { id: "2", description: "Wireless Mouse", quantity: 2, unitPrice: 1500, total: 3000 },
        { id: "3", description: "Setup & Configuration", quantity: 1, unitPrice: 17000, total: 17000 }
      ],
      notes: "Thank you for your business!",
      terms: "Payment due within 30 days"
    },
    {
      id: "2",
      invoiceNumber: "INV-2024-002",
      customerName: "XYZ Limited",
      customerEmail: "accounts@xyzltd.com",
      customerAddress: "456 Commerce Ave, Mombasa",
      issueDate: "2024-12-20",
      dueDate: "2025-01-20",
      subtotal: 85000,
      taxAmount: 13600,
      totalAmount: 98600,
      status: "Paid",
      items: [
        { id: "1", description: "Office Chairs", quantity: 5, unitPrice: 12000, total: 60000 },
        { id: "2", description: "Desk Lamps", quantity: 5, unitPrice: 3500, total: 17500 },
        { id: "3", description: "Delivery & Installation", quantity: 1, unitPrice: 7500, total: 7500 }
      ],
      notes: "Payment received. Thank you!",
      terms: "Payment due within 30 days"
    },
    {
      id: "3",
      invoiceNumber: "INV-2024-003",
      customerName: "Tech Solutions Inc",
      customerEmail: "finance@techsolutions.com",
      customerAddress: "789 Tech Park, Kisumu",
      issueDate: "2024-11-25",
      dueDate: "2024-12-25",
      subtotal: 95000,
      taxAmount: 15200,
      totalAmount: 110200,
      status: "Overdue",
      items: [
        { id: "1", description: "Software License", quantity: 1, unitPrice: 75000, total: 75000 },
        { id: "2", description: "Training Session", quantity: 1, unitPrice: 20000, total: 20000 }
      ],
      notes: "Please remit payment as soon as possible.",
      terms: "Payment due within 30 days"
    },
    {
      id: "4",
      invoiceNumber: "INV-2024-004",
      customerName: "Green Energy Ltd",
      customerEmail: "procurement@greenenergy.com",
      customerAddress: "321 Solar St, Nakuru",
      issueDate: "2024-12-28",
      dueDate: "2025-01-28",
      subtotal: 0,
      taxAmount: 0,
      totalAmount: 0,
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
      case "Cancelled": return "orange";
      default: return "gray";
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
  const paidAmount = invoices.filter(inv => inv.status === "Paid").reduce((sum, inv) => sum + inv.totalAmount, 0);
  const overdueAmount = invoices.filter(inv => inv.status === "Overdue").reduce((sum, inv) => sum + inv.totalAmount, 0);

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
              onClick={() => router.push('/sales-invoices/create')}
            >
              Create Invoice
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Invoices</p>
                <p className="text-2xl font-bold text-blue-700">{totalInvoices}</p>
              </div>
              <IconFileText className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Total Amount</p>
                <p className="text-2xl font-bold text-green-700">{formatCurrency(totalAmount)}</p>
              </div>
              <IconCurrencyDollar className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-emerald-50 rounded-xl p-4 border-l-4 border-emerald-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-emerald-900">Paid Amount</p>
                <p className="text-2xl font-bold text-emerald-700">{formatCurrency(paidAmount)}</p>
              </div>
              <IconReceipt className="text-emerald-600" size={32} />
            </div>
          </div>
          <div className="bg-red-50 rounded-xl p-4 border-l-4 border-red-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-900">Overdue Amount</p>
                <p className="text-2xl font-bold text-red-700">{formatCurrency(overdueAmount)}</p>
              </div>
              <IconCalendar className="text-red-600" size={32} />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Paper shadow="sm" style={{ borderRadius: '10px' }}>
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
                      <Table.Th>Invoice #</Table.Th>
                      <Table.Th>Customer</Table.Th>
                      <Table.Th>Issue Date</Table.Th>
                      <Table.Th>Due Date</Table.Th>
                      <Table.Th>Amount</Table.Th>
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
                        <Table.Td>{new Date(invoice.issueDate).toLocaleDateString()}</Table.Td>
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
                        <Table.Td>
                          <Badge color={getStatusColor(invoice.status)} variant="light">
                            {invoice.status}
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
          title="Create New Invoice"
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
                  placeholder="Enter customer address"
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
                  label="Issue Date"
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
                        placeholder="Item description"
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
                  placeholder="Thank you for your business!"
                  variant="filled"
                  rows={2}
                />
                <Textarea
                  label="Terms & Conditions"
                  placeholder="Payment due within 30 days"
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
