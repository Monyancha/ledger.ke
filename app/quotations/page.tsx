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
  IconSend,
  IconPrinter,
  IconCopy,
  IconCurrencyDollar,
  IconFileText,
  IconCalendar,
  IconMinus,
  IconCheck,
  IconX,
  IconClock
} from "@tabler/icons-react";
import { useState } from "react";

interface QuotationItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

interface Quotation {
  id: string;
  quotationNumber: string;
  customerName: string;
  customerEmail: string;
  customerAddress: string;
  quotationDate: string;
  validUntil: string;
  subtotal: number;
  taxAmount: number;
  totalAmount: number;
  status: "Draft" | "Sent" | "Accepted" | "Rejected" | "Expired";
  items: QuotationItem[];
  notes: string;
  terms: string;
}

export default function QuotationsPage() {
  const [quotationDrawerOpened, { open: openQuotationDrawer, close: closeQuotationDrawer }] = useDisclosure(false);
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample quotations data
  const [quotations, setQuotations] = useState<Quotation[]>([
    {
      id: "1",
      quotationNumber: "QUO-2024-001",
      customerName: "ABC Corporation",
      customerEmail: "procurement@abccorp.com",
      customerAddress: "123 Business Street, Nairobi",
      quotationDate: "2024-12-15",
      validUntil: "2025-01-15",
      subtotal: 250000,
      taxAmount: 40000,
      totalAmount: 290000,
      status: "Sent",
      items: [
        { id: "1", description: "Business Consulting Services", quantity: 20, unitPrice: 10000, total: 200000 },
        { id: "2", description: "Strategic Planning Workshop", quantity: 1, unitPrice: 50000, total: 50000 }
      ],
      notes: "Prices valid for 30 days",
      terms: "Payment terms: 50% advance, 50% on completion"
    },
    {
      id: "2",
      quotationNumber: "QUO-2024-002",
      customerName: "Tech Solutions Ltd",
      customerEmail: "admin@techsolutions.com",
      customerAddress: "456 Tech Avenue, Mombasa",
      quotationDate: "2024-12-20",
      validUntil: "2025-01-20",
      subtotal: 180000,
      taxAmount: 28800,
      totalAmount: 208800,
      status: "Accepted",
      items: [
        { id: "1", description: "Software Development", quantity: 40, unitPrice: 4000, total: 160000 },
        { id: "2", description: "Technical Support", quantity: 1, unitPrice: 20000, total: 20000 }
      ],
      notes: "Include setup and training",
      terms: "Payment within 30 days of acceptance"
    },
    {
      id: "3",
      quotationNumber: "QUO-2024-003",
      customerName: "Global Enterprises",
      customerEmail: "quotes@global.com",
      customerAddress: "789 Corporate Plaza, Kisumu",
      quotationDate: "2024-11-15",
      validUntil: "2024-12-15",
      subtotal: 150000,
      taxAmount: 24000,
      totalAmount: 174000,
      status: "Expired",
      items: [
        { id: "1", description: "Marketing Campaign", quantity: 1, unitPrice: 120000, total: 120000 },
        { id: "2", description: "Brand Design", quantity: 1, unitPrice: 30000, total: 30000 }
      ],
      notes: "Creative concepts included",
      terms: "Payment within 30 days of acceptance"
    }
  ]);

  // Sample quotation items for new quotation
  const [quotationItems, setQuotationItems] = useState<QuotationItem[]>([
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
      case "Accepted": return "green";
      case "Rejected": return "red";
      case "Expired": return "orange";
      default: return "gray";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Draft": return <IconFileText size={16} />;
      case "Sent": return <IconSend size={16} />;
      case "Accepted": return <IconCheck size={16} />;
      case "Rejected": return <IconX size={16} />;
      case "Expired": return <IconClock size={16} />;
      default: return <IconFileText size={16} />;
    }
  };

  // Filter quotations based on active tab and search
  const filteredQuotations = quotations.filter(quotation => {
    const matchesSearch = quotation.quotationNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         quotation.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === "all") return matchesSearch;
    return matchesSearch && quotation.status.toLowerCase() === activeTab;
  });

  // Calculate metrics
  const totalQuotations = quotations.length;
  const totalAmount = quotations.reduce((sum, quo) => sum + quo.totalAmount, 0);
  const acceptedAmount = quotations.filter(quo => quo.status === "Accepted").reduce((sum, quo) => sum + quo.totalAmount, 0);
  const pendingAmount = quotations.filter(quo => quo.status === "Sent").reduce((sum, quo) => sum + quo.totalAmount, 0);

  // Add new quotation item
  const addQuotationItem = () => {
    const newItem: QuotationItem = {
      id: Date.now().toString(),
      description: "",
      quantity: 1,
      unitPrice: 0,
      total: 0
    };
    setQuotationItems([...quotationItems, newItem]);
  };

  // Remove quotation item
  const removeQuotationItem = (id: string) => {
    if (quotationItems.length > 1) {
      setQuotationItems(quotationItems.filter(item => item.id !== id));
    }
  };

  // Update quotation item
  const updateQuotationItem = (id: string, field: keyof QuotationItem, value: any) => {
    setQuotationItems(items => items.map(item => {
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

  // Calculate totals for new quotation
  const quotationSubtotal = quotationItems.reduce((sum, item) => sum + item.total, 0);
  const quotationTax = quotationSubtotal * 0.16; // 16% VAT
  const quotationTotal = quotationSubtotal + quotationTax;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Quotations</h1>
            <p className="text-gray-600 mt-1">Create and manage customer quotations</p>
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
              onClick={openQuotationDrawer}
            >
              Create Quotation
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Quotations</p>
                <p className="text-2xl font-bold text-blue-700">{totalQuotations}</p>
              </div>
              <IconFileText className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-900">Total Value</p>
                <p className="text-2xl font-bold text-purple-700">{formatCurrency(totalAmount)}</p>
              </div>
              <IconCurrencyDollar className="text-purple-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Accepted Value</p>
                <p className="text-2xl font-bold text-green-700">{formatCurrency(acceptedAmount)}</p>
              </div>
              <IconCheck className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">Pending Value</p>
                <p className="text-2xl font-bold text-orange-700">{formatCurrency(pendingAmount)}</p>
              </div>
              <IconClock className="text-orange-600" size={32} />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Paper shadow="sm">
          <Tabs value={activeTab} onChange={(value) => setActiveTab(value || "all")} color="#a33da1">
            <Tabs.List>
              <Tabs.Tab value="all">All Quotations</Tabs.Tab>
              <Tabs.Tab value="draft">Draft</Tabs.Tab>
              <Tabs.Tab value="sent">Sent</Tabs.Tab>
              <Tabs.Tab value="accepted">Accepted</Tabs.Tab>
              <Tabs.Tab value="rejected">Rejected</Tabs.Tab>
              <Tabs.Tab value="expired">Expired</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value={activeTab} pt="md">
              <div className="p-4">
                {/* Search Bar */}
                <div className="mb-4">
                  <TextInput
                    placeholder="Search quotations by number or customer name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    variant="filled"
                  />
                </div>

                <Table>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Quotation Number</Table.Th>
                      <Table.Th>Customer</Table.Th>
                      <Table.Th>Date</Table.Th>
                      <Table.Th>Valid Until</Table.Th>
                      <Table.Th>Amount</Table.Th>
                      <Table.Th>Status</Table.Th>
                      <Table.Th>Actions</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {filteredQuotations.map((quotation) => (
                      <Table.Tr key={quotation.id}>
                        <Table.Td>
                          <span className="font-mono font-medium">{quotation.quotationNumber}</span>
                        </Table.Td>
                        <Table.Td>
                          <div>
                            <div className="font-medium">{quotation.customerName}</div>
                            <div className="text-sm text-gray-500">{quotation.customerEmail}</div>
                          </div>
                        </Table.Td>
                        <Table.Td>{new Date(quotation.quotationDate).toLocaleDateString()}</Table.Td>
                        <Table.Td>
                          <span className={
                            new Date(quotation.validUntil) < new Date() 
                              ? "text-red-600 font-medium" 
                              : ""
                          }>
                            {new Date(quotation.validUntil).toLocaleDateString()}
                          </span>
                        </Table.Td>
                        <Table.Td className="font-mono font-semibold">
                          {formatCurrency(quotation.totalAmount)}
                        </Table.Td>
                        <Table.Td>
                          <div className="flex items-center gap-2">
                            {getStatusIcon(quotation.status)}
                            <Badge color={getStatusColor(quotation.status)} variant="light">
                              {quotation.status}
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
                                View Quotation
                              </Menu.Item>
                              <Menu.Item leftSection={<IconEdit size={14} />}>
                                Edit Quotation
                              </Menu.Item>
                              <Menu.Item leftSection={<IconCopy size={14} />}>
                                Duplicate
                              </Menu.Item>
                              <Menu.Item leftSection={<IconPrinter size={14} />}>
                                Print
                              </Menu.Item>
                              <Menu.Item leftSection={<IconSend size={14} />}>
                                Send to Customer
                              </Menu.Item>
                              {quotation.status === "Sent" && (
                                <>
                                  <Menu.Item leftSection={<IconCheck size={14} />} color="green">
                                    Mark as Accepted
                                  </Menu.Item>
                                  <Menu.Item leftSection={<IconX size={14} />} color="red">
                                    Mark as Rejected
                                  </Menu.Item>
                                </>
                              )}
                              <Menu.Divider />
                              <Menu.Item leftSection={<IconTrash size={14} />} color="red">
                                Delete Quotation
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

        {/* Create Quotation Drawer */}
        <Drawer
          opened={quotationDrawerOpened}
          onClose={closeQuotationDrawer}
          title="Create Quotation"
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
                  label="Customer Address"
                  placeholder="Enter customer address"
                  variant="filled"
                  rows={3}
                />
              </div>
            </div>

            <Divider />

            {/* Quotation Details */}
            <div>
              <h3 className="font-semibold mb-3">Quotation Details</h3>
              <div className="grid grid-cols-2 gap-3">
                <TextInput
                  label="Quotation Number"
                  placeholder="QUO-2024-004"
                  variant="filled"
                  required
                />
                <TextInput
                  label="Quotation Date"
                  type="date"
                  variant="filled"
                  required
                />
                <TextInput
                  label="Valid Until"
                  type="date"
                  variant="filled"
                  required
                />
                <Select
                  label="Currency"
                  variant="filled"
                  data={[
                    { value: "KES", label: "KES - Kenyan Shilling" },
                    { value: "USD", label: "USD - US Dollar" },
                    { value: "EUR", label: "EUR - Euro" }
                  ]}
                  defaultValue="KES"
                />
              </div>
            </div>

            <Divider />

            {/* Quotation Items */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">Quotation Items</h3>
                <Button
                  size="sm"
                  variant="outline"
                  color="#a33da1"
                  leftSection={<IconPlus size={16} />}
                  onClick={addQuotationItem}
                >
                  Add Item
                </Button>
              </div>
              
              <div className="space-y-3">
                {quotationItems.map((item, index) => (
                  <div key={item.id} className="grid grid-cols-12 gap-2 items-end">
                    <div className="col-span-5">
                      <TextInput
                        label={index === 0 ? "Description" : ""}
                        placeholder="Service/product description"
                        variant="filled"
                        value={item.description}
                        onChange={(e) => updateQuotationItem(item.id, 'description', e.target.value)}
                      />
                    </div>
                    <div className="col-span-2">
                      <NumberInput
                        label={index === 0 ? "Qty" : ""}
                        placeholder="1"
                        variant="filled"
                        min={1}
                        value={item.quantity}
                        onChange={(value) => updateQuotationItem(item.id, 'quantity', value || 1)}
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
                        onChange={(value) => updateQuotationItem(item.id, 'unitPrice', value || 0)}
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
                        onClick={() => removeQuotationItem(item.id)}
                        disabled={quotationItems.length === 1}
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
                  <span className="font-mono">{formatCurrency(quotationSubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>VAT (16%):</span>
                  <span className="font-mono">{formatCurrency(quotationTax)}</span>
                </div>
                <Divider />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total:</span>
                  <span className="font-mono">{formatCurrency(quotationTotal)}</span>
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
                  placeholder="Terms and conditions"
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
                onClick={closeQuotationDrawer}
                fullWidth
              >
                Cancel
              </Button>
              <Button
                variant="outline"
                color="#a33da1"
                onClick={closeQuotationDrawer}
                fullWidth
              >
                Save as Draft
              </Button>
              <Button
                color="#a33da1"
                onClick={closeQuotationDrawer}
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
