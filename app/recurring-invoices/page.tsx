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
  IconPlayerPlay,
  IconPlayerPause,
  IconCopy,
  IconFileText,
  IconCalendar,
  IconCurrencyDollar,
  IconRefresh,
  IconClock,
  IconCheck,
  IconX
} from "@tabler/icons-react";
import { useState } from "react";

interface RecurringInvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

interface RecurringInvoice {
  id: string;
  templateNumber: string;
  customerName: string;
  customerEmail: string;
  frequency: "Weekly" | "Monthly" | "Quarterly" | "Yearly";
  nextInvoiceDate: string;
  lastInvoiceDate?: string;
  totalAmount: number;
  status: "Active" | "Paused" | "Expired" | "Draft";
  invoicesGenerated: number;
  maxInvoices?: number;
  endDate?: string;
  items: RecurringInvoiceItem[];
  notes: string;
  terms: string;
}

export default function RecurringInvoicesPage() {
  const [templateDrawerOpened, { open: openTemplateDrawer, close: closeTemplateDrawer }] = useDisclosure(false);
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample recurring invoices data
  const [recurringInvoices, setRecurringInvoices] = useState<RecurringInvoice[]>([
    {
      id: "1",
      templateNumber: "REC-INV-001",
      customerName: "ABC Corporation",
      customerEmail: "billing@abccorp.com",
      frequency: "Monthly",
      nextInvoiceDate: "2025-01-01",
      lastInvoiceDate: "2024-12-01",
      totalAmount: 150000,
      status: "Active",
      invoicesGenerated: 12,
      maxInvoices: 24,
      endDate: "2025-12-01",
      notes: "Monthly software license fee",
      terms: "Payment due within 30 days",
      items: [
        {
          id: "1",
          description: "Software License - Monthly Subscription",
          quantity: 1,
          unitPrice: 150000,
          total: 150000
        }
      ]
    },
    {
      id: "2",
      templateNumber: "REC-INV-002",
      customerName: "Tech Solutions Ltd",
      customerEmail: "accounts@techsolutions.com",
      frequency: "Weekly",
      nextInvoiceDate: "2025-01-05",
      lastInvoiceDate: "2024-12-29",
      totalAmount: 45000,
      status: "Active",
      invoicesGenerated: 52,
      notes: "Weekly maintenance services",
      terms: "Payment due within 7 days",
      items: [
        {
          id: "1",
          description: "IT Maintenance Services",
          quantity: 1,
          unitPrice: 45000,
          total: 45000
        }
      ]
    },
    {
      id: "3",
      templateNumber: "REC-INV-003",
      customerName: "Global Enterprises",
      customerEmail: "finance@globalent.com",
      frequency: "Quarterly",
      nextInvoiceDate: "2025-04-01",
      lastInvoiceDate: "2024-10-01",
      totalAmount: 500000,
      status: "Paused",
      invoicesGenerated: 4,
      maxInvoices: 8,
      endDate: "2025-10-01",
      notes: "Quarterly consulting services - currently paused per client request",
      terms: "Payment due within 45 days",
      items: [
        {
          id: "1",
          description: "Business Consulting Services - Quarterly",
          quantity: 1,
          unitPrice: 500000,
          total: 500000
        }
      ]
    },
    {
      id: "4",
      templateNumber: "REC-INV-004",
      customerName: "StartUp Inc",
      customerEmail: "billing@startup.com",
      frequency: "Monthly",
      nextInvoiceDate: "2025-01-15",
      totalAmount: 75000,
      status: "Draft",
      invoicesGenerated: 0,
      notes: "New client - monthly marketing services",
      terms: "Payment due within 30 days",
      items: [
        {
          id: "1",
          description: "Digital Marketing Services - Monthly Package",
          quantity: 1,
          unitPrice: 75000,
          total: 75000
        }
      ]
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
      case "Active": return "green";
      case "Paused": return "orange";
      case "Expired": return "red";
      case "Draft": return "gray";
      default: return "gray";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Active": return <IconPlayerPlay size={16} />;
      case "Paused": return <IconPlayerPause size={16} />;
      case "Expired": return <IconX size={16} />;
      case "Draft": return <IconFileText size={16} />;
      default: return <IconFileText size={16} />;
    }
  };

  const getFrequencyColor = (frequency: string) => {
    switch (frequency) {
      case "Weekly": return "blue";
      case "Monthly": return "green";
      case "Quarterly": return "orange";
      case "Yearly": return "purple";
      default: return "gray";
    }
  };

  // Filter recurring invoices based on active tab and search
  const filteredRecurringInvoices = recurringInvoices.filter(invoice => {
    const matchesSearch = invoice.templateNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === "all") return matchesSearch;
    return matchesSearch && invoice.status.toLowerCase() === activeTab;
  });

  // Calculate metrics
  const totalTemplates = recurringInvoices.length;
  const activeTemplates = recurringInvoices.filter(inv => inv.status === "Active").length;
  const monthlyRevenue = recurringInvoices
    .filter(inv => inv.status === "Active")
    .reduce((sum, inv) => {
      // Convert all frequencies to monthly equivalent for comparison
      let monthlyAmount = 0;
      switch (inv.frequency) {
        case "Weekly": monthlyAmount = inv.totalAmount * 4.33; break;
        case "Monthly": monthlyAmount = inv.totalAmount; break;
        case "Quarterly": monthlyAmount = inv.totalAmount / 3; break;
        case "Yearly": monthlyAmount = inv.totalAmount / 12; break;
      }
      return sum + monthlyAmount;
    }, 0);
  const totalGenerated = recurringInvoices.reduce((sum, inv) => sum + inv.invoicesGenerated, 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Recurring Invoices</h1>
            <p className="text-gray-600 mt-1">Automate your regular billing with recurring invoice templates</p>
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
              onClick={openTemplateDrawer}
            >
              Create Template
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Templates</p>
                <p className="text-2xl font-bold text-blue-700">{totalTemplates}</p>
              </div>
              <IconFileText className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Active Templates</p>
                <p className="text-2xl font-bold text-green-700">{activeTemplates}</p>
              </div>
              <IconPlayerPlay className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-900">Monthly Revenue</p>
                <p className="text-2xl font-bold text-purple-700">{formatCurrency(monthlyRevenue)}</p>
              </div>
              <IconCurrencyDollar className="text-purple-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">Invoices Generated</p>
                <p className="text-2xl font-bold text-orange-700">{totalGenerated}</p>
              </div>
              <IconRefresh className="text-orange-600" size={32} />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Paper shadow="sm">
          <Tabs value={activeTab} onChange={(value) => setActiveTab(value || "all")} color="#a33da1">
            <Tabs.List>
              <Tabs.Tab value="all">All Templates</Tabs.Tab>
              <Tabs.Tab value="active">Active</Tabs.Tab>
              <Tabs.Tab value="paused">Paused</Tabs.Tab>
              <Tabs.Tab value="draft">Draft</Tabs.Tab>
              <Tabs.Tab value="expired">Expired</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value={activeTab} pt="md">
              <div className="p-4">
                {/* Search Bar */}
                <div className="mb-4">
                  <TextInput
                    placeholder="Search templates by number or customer name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    variant="filled"
                  />
                </div>

                <Table>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Template Number</Table.Th>
                      <Table.Th>Customer</Table.Th>
                      <Table.Th>Frequency</Table.Th>
                      <Table.Th>Next Invoice</Table.Th>
                      <Table.Th>Amount</Table.Th>
                      <Table.Th>Generated</Table.Th>
                      <Table.Th>Status</Table.Th>
                      <Table.Th>Actions</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {filteredRecurringInvoices.map((invoice) => (
                      <Table.Tr key={invoice.id}>
                        <Table.Td>
                          <span className="font-mono font-medium">{invoice.templateNumber}</span>
                        </Table.Td>
                        <Table.Td>
                          <div>
                            <div className="font-medium">{invoice.customerName}</div>
                            <div className="text-sm text-gray-500">{invoice.customerEmail}</div>
                          </div>
                        </Table.Td>
                        <Table.Td>
                          <Badge color={getFrequencyColor(invoice.frequency)} variant="light">
                            {invoice.frequency}
                          </Badge>
                        </Table.Td>
                        <Table.Td>
                          <div className="text-sm">
                            <div>{new Date(invoice.nextInvoiceDate).toLocaleDateString()}</div>
                            {invoice.lastInvoiceDate && (
                              <div className="text-gray-500">
                                Last: {new Date(invoice.lastInvoiceDate).toLocaleDateString()}
                              </div>
                            )}
                          </div>
                        </Table.Td>
                        <Table.Td className="font-mono font-semibold">
                          {formatCurrency(invoice.totalAmount)}
                        </Table.Td>
                        <Table.Td>
                          <div className="text-sm">
                            <div className="font-medium">{invoice.invoicesGenerated}</div>
                            {invoice.maxInvoices && (
                              <div className="text-gray-500">/ {invoice.maxInvoices}</div>
                            )}
                          </div>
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
                                View Template
                              </Menu.Item>
                              <Menu.Item leftSection={<IconEdit size={14} />}>
                                Edit Template
                              </Menu.Item>
                              <Menu.Item leftSection={<IconCopy size={14} />}>
                                Duplicate Template
                              </Menu.Item>
                              {invoice.status === "Active" && (
                                <Menu.Item leftSection={<IconPlayerPause size={14} />} color="orange">
                                  Pause Template
                                </Menu.Item>
                              )}
                              {invoice.status === "Paused" && (
                                <Menu.Item leftSection={<IconPlayerPlay size={14} />} color="green">
                                  Resume Template
                                </Menu.Item>
                              )}
                              {invoice.status === "Draft" && (
                                <Menu.Item leftSection={<IconCheck size={14} />} color="green">
                                  Activate Template
                                </Menu.Item>
                              )}
                              <Menu.Item leftSection={<IconRefresh size={14} />} color="blue">
                                Generate Invoice Now
                              </Menu.Item>
                              <Menu.Divider />
                              <Menu.Item leftSection={<IconTrash size={14} />} color="red">
                                Delete Template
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

        {/* Create Template Drawer */}
        <Drawer
          opened={templateDrawerOpened}
          onClose={closeTemplateDrawer}
          title="Create Recurring Invoice Template"
          position="right"
          size="xl"
          overlayProps={{ opacity: 0.6 }}
          offset={8}
          radius="md"
        >
          <div className="space-y-6">
            {/* Template Information */}
            <div>
              <h3 className="font-semibold mb-3">Template Information</h3>
              <div className="space-y-3">
                <TextInput
                  label="Template Number"
                  placeholder="REC-INV-005"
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
              </div>
            </div>

            <Divider />

            {/* Recurrence Settings */}
            <div>
              <h3 className="font-semibold mb-3">Recurrence Settings</h3>
              <div className="space-y-3">
                <Grid>
                  <Grid.Col span={6}>
                    <Select
                      label="Frequency"
                      variant="filled"
                      data={[
                        { value: "weekly", label: "Weekly" },
                        { value: "monthly", label: "Monthly" },
                        { value: "quarterly", label: "Quarterly" },
                        { value: "yearly", label: "Yearly" }
                      ]}
                      required
                    />
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <TextInput
                      label="Start Date"
                      type="date"
                      variant="filled"
                      required
                    />
                  </Grid.Col>
                </Grid>
                <Grid>
                  <Grid.Col span={6}>
                    <TextInput
                      label="End Date (Optional)"
                      type="date"
                      variant="filled"
                    />
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <NumberInput
                      label="Max Invoices (Optional)"
                      placeholder="Leave empty for unlimited"
                      variant="filled"
                      min={1}
                    />
                  </Grid.Col>
                </Grid>
                <Switch
                  label="Auto-send invoices to customer"
                  description="Automatically email invoices when generated"
                />
              </div>
            </div>

            <Divider />

            {/* Invoice Items */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">Invoice Items</h3>
                <Button 
                  size="xs" 
                  variant="outline"
                  leftSection={<IconPlus size={14} />}
                  color="#a33da1"
                >
                  Add Item
                </Button>
              </div>
              <div className="space-y-3">
                <div className="border rounded-lg p-3 bg-gray-50">
                  <Grid>
                    <Grid.Col span={12}>
                      <TextInput
                        label="Item Description"
                        placeholder="Service or product description"
                        variant="filled"
                        size="sm"
                      />
                    </Grid.Col>
                    <Grid.Col span={4}>
                      <NumberInput
                        label="Quantity"
                        placeholder="1"
                        variant="filled"
                        size="sm"
                        min={1}
                        defaultValue={1}
                      />
                    </Grid.Col>
                    <Grid.Col span={4}>
                      <NumberInput
                        label="Unit Price"
                        placeholder="0.00"
                        variant="filled"
                        size="sm"
                        min={0}
                        decimalScale={2}
                      />
                    </Grid.Col>
                    <Grid.Col span={4}>
                      <NumberInput
                        label="Total"
                        placeholder="0.00"
                        variant="filled"
                        size="sm"
                        disabled
                        decimalScale={2}
                      />
                    </Grid.Col>
                  </Grid>
                </div>
              </div>
            </div>

            <Divider />

            {/* Terms & Conditions */}
            <div>
              <h3 className="font-semibold mb-3">Terms & Conditions</h3>
              <div className="space-y-3">
                <Select
                  label="Payment Terms"
                  variant="filled"
                  data={[
                    { value: "net7", label: "Net 7 days" },
                    { value: "net15", label: "Net 15 days" },
                    { value: "net30", label: "Net 30 days" },
                    { value: "net60", label: "Net 60 days" }
                  ]}
                  defaultValue="net30"
                />
                <Textarea
                  label="Additional Notes"
                  placeholder="Any additional terms or notes"
                  variant="filled"
                  rows={3}
                />
              </div>
            </div>

            {/* Summary */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-center text-lg font-semibold">
                <span>Invoice Amount:</span>
                <span>{formatCurrency(0)}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                color="#ff6900"
                onClick={closeTemplateDrawer}
                fullWidth
              >
                Cancel
              </Button>
              <Button
                variant="outline"
                color="#a33da1"
                fullWidth
              >
                Save as Draft
              </Button>
              <Button
                color="#a33da1"
                onClick={closeTemplateDrawer}
                fullWidth
              >
                Create & Activate
              </Button>
            </div>
          </div>
        </Drawer>
      </div>
    </DashboardLayout>
  );
}
