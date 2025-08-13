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
  IconX,
  IconReceipt
} from "@tabler/icons-react";
import { useState } from "react";

interface RecurringExpense {
  id: string;
  templateNumber: string;
  expenseName: string;
  vendor: string;
  category: string;
  frequency: "Weekly" | "Monthly" | "Quarterly" | "Yearly";
  nextExpenseDate: string;
  lastExpenseDate?: string;
  amount: number;
  status: "Active" | "Paused" | "Expired" | "Draft";
  expensesGenerated: number;
  maxExpenses?: number;
  endDate?: string;
  account: string;
  description: string;
  notes: string;
}

export default function RecurringExpensesPage() {
  const [templateDrawerOpened, { open: openTemplateDrawer, close: closeTemplateDrawer }] = useDisclosure(false);
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample recurring expenses data
  const [recurringExpenses, setRecurringExpenses] = useState<RecurringExpense[]>([
    {
      id: "1",
      templateNumber: "REC-EXP-001",
      expenseName: "Office Rent",
      vendor: "Property Management Co",
      category: "Rent & Utilities",
      frequency: "Monthly",
      nextExpenseDate: "2025-01-01",
      lastExpenseDate: "2024-12-01",
      amount: 180000,
      status: "Active",
      expensesGenerated: 12,
      maxExpenses: 24,
      endDate: "2025-12-01",
      account: "Business Bank Account",
      description: "Monthly office space rental",
      notes: "Due on 1st of every month"
    },
    {
      id: "2",
      templateNumber: "REC-EXP-002",
      expenseName: "Software Subscriptions",
      vendor: "Various Software Vendors",
      category: "Software & Technology",
      frequency: "Monthly",
      nextExpenseDate: "2025-01-15",
      lastExpenseDate: "2024-12-15",
      amount: 85000,
      status: "Active",
      expensesGenerated: 12,
      account: "Business Credit Card",
      description: "Monthly software subscriptions (CRM, Accounting, etc.)",
      notes: "Includes Salesforce, QuickBooks, Adobe Creative Suite"
    },
    {
      id: "3",
      templateNumber: "REC-EXP-003",
      expenseName: "Insurance Premium",
      vendor: "Business Insurance Ltd",
      category: "Insurance",
      frequency: "Quarterly",
      nextExpenseDate: "2025-04-01",
      lastExpenseDate: "2024-10-01",
      amount: 95000,
      status: "Active",
      expensesGenerated: 4,
      maxExpenses: 8,
      endDate: "2025-10-01",
      account: "Business Bank Account",
      description: "Quarterly business insurance premium",
      notes: "General liability and property insurance"
    },
    {
      id: "4",
      templateNumber: "REC-EXP-004",
      expenseName: "Cleaning Services",
      vendor: "CleanPro Services",
      category: "Maintenance",
      frequency: "Weekly",
      nextExpenseDate: "2025-01-06",
      lastExpenseDate: "2024-12-30",
      amount: 12000,
      status: "Paused",
      expensesGenerated: 52,
      account: "Cash on Hand",
      description: "Weekly office cleaning services",
      notes: "Paused during holiday period"
    },
    {
      id: "5",
      templateNumber: "REC-EXP-005",
      expenseName: "Internet & Phone",
      vendor: "Telecom Solutions",
      category: "Communications",
      frequency: "Monthly",
      nextExpenseDate: "2025-01-10",
      amount: 25000,
      status: "Draft",
      expensesGenerated: 0,
      account: "Business Bank Account",
      description: "Monthly internet and phone services",
      notes: "New service provider setup"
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

  // Filter recurring expenses based on active tab and search
  const filteredRecurringExpenses = recurringExpenses.filter(expense => {
    const matchesSearch = expense.templateNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         expense.expenseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         expense.vendor.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === "all") return matchesSearch;
    return matchesSearch && expense.status.toLowerCase() === activeTab;
  });

  // Calculate metrics
  const totalTemplates = recurringExpenses.length;
  const activeTemplates = recurringExpenses.filter(exp => exp.status === "Active").length;
  const monthlyExpenses = recurringExpenses
    .filter(exp => exp.status === "Active")
    .reduce((sum, exp) => {
      // Convert all frequencies to monthly equivalent for comparison
      let monthlyAmount = 0;
      switch (exp.frequency) {
        case "Weekly": monthlyAmount = exp.amount * 4.33; break;
        case "Monthly": monthlyAmount = exp.amount; break;
        case "Quarterly": monthlyAmount = exp.amount / 3; break;
        case "Yearly": monthlyAmount = exp.amount / 12; break;
      }
      return sum + monthlyAmount;
    }, 0);
  const totalGenerated = recurringExpenses.reduce((sum, exp) => sum + exp.expensesGenerated, 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Recurring Expenses</h1>
            <p className="text-gray-600 mt-1">Automate your regular expense tracking with recurring templates</p>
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
          <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Templates</p>
                <p className="text-2xl font-bold text-blue-700">{totalTemplates}</p>
              </div>
              <IconFileText className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Active Templates</p>
                <p className="text-2xl font-bold text-green-700">{activeTemplates}</p>
              </div>
              <IconPlayerPlay className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-red-50 rounded-xl p-4 border-l-4 border-red-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-900">Monthly Expenses</p>
                <p className="text-2xl font-bold text-red-700">{formatCurrency(monthlyExpenses)}</p>
              </div>
              <IconCurrencyDollar className="text-red-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">Expenses Generated</p>
                <p className="text-2xl font-bold text-orange-700">{totalGenerated}</p>
              </div>
              <IconReceipt className="text-orange-600" size={32} />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Paper shadow="sm" style={{ borderRadius: '10px' }}>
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
                    placeholder="Search templates by number, expense name, or vendor..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    variant="filled"
                  />
                </div>

                <Table>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Template Number</Table.Th>
                      <Table.Th>Expense Name</Table.Th>
                      <Table.Th>Vendor</Table.Th>
                      <Table.Th>Category</Table.Th>
                      <Table.Th>Frequency</Table.Th>
                      <Table.Th>Next Date</Table.Th>
                      <Table.Th>Amount</Table.Th>
                      <Table.Th>Generated</Table.Th>
                      <Table.Th>Status</Table.Th>
                      <Table.Th>Actions</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {filteredRecurringExpenses.map((expense) => (
                      <Table.Tr key={expense.id}>
                        <Table.Td>
                          <span className="font-mono font-medium">{expense.templateNumber}</span>
                        </Table.Td>
                        <Table.Td>
                          <div className="font-medium">{expense.expenseName}</div>
                        </Table.Td>
                        <Table.Td>
                          <div className="text-sm">{expense.vendor}</div>
                        </Table.Td>
                        <Table.Td>
                          <div className="text-sm">{expense.category}</div>
                        </Table.Td>
                        <Table.Td>
                          <Badge color={getFrequencyColor(expense.frequency)} variant="light">
                            {expense.frequency}
                          </Badge>
                        </Table.Td>
                        <Table.Td>
                          <div className="text-sm">
                            <div>{new Date(expense.nextExpenseDate).toLocaleDateString()}</div>
                            {expense.lastExpenseDate && (
                              <div className="text-gray-500">
                                Last: {new Date(expense.lastExpenseDate).toLocaleDateString()}
                              </div>
                            )}
                          </div>
                        </Table.Td>
                        <Table.Td className="font-mono font-semibold">
                          {formatCurrency(expense.amount)}
                        </Table.Td>
                        <Table.Td>
                          <div className="text-sm">
                            <div className="font-medium">{expense.expensesGenerated}</div>
                            {expense.maxExpenses && (
                              <div className="text-gray-500">/ {expense.maxExpenses}</div>
                            )}
                          </div>
                        </Table.Td>
                        <Table.Td>
                          <div className="flex items-center gap-2">
                            {getStatusIcon(expense.status)}
                            <Badge color={getStatusColor(expense.status)} variant="light">
                              {expense.status}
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
                              {expense.status === "Active" && (
                                <Menu.Item leftSection={<IconPlayerPause size={14} />} color="orange">
                                  Pause Template
                                </Menu.Item>
                              )}
                              {expense.status === "Paused" && (
                                <Menu.Item leftSection={<IconPlayerPlay size={14} />} color="green">
                                  Resume Template
                                </Menu.Item>
                              )}
                              {expense.status === "Draft" && (
                                <Menu.Item leftSection={<IconCheck size={14} />} color="green">
                                  Activate Template
                                </Menu.Item>
                              )}
                              <Menu.Item leftSection={<IconRefresh size={14} />} color="blue">
                                Generate Expense Now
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
          title="Create Recurring Expense Template"
          position="right"
          size="lg"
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
                  placeholder="REC-EXP-006"
                  variant="filled"
                  required
                />
                <TextInput
                  label="Expense Name"
                  placeholder="e.g., Office Rent, Software License"
                  variant="filled"
                  required
                />
                <TextInput
                  label="Vendor/Supplier"
                  placeholder="Name of the vendor"
                  variant="filled"
                  required
                />
              </div>
            </div>

            <Divider />

            {/* Expense Details */}
            <div>
              <h3 className="font-semibold mb-3">Expense Details</h3>
              <div className="space-y-3">
                <Select
                  label="Category"
                  variant="filled"
                  data={[
                    { value: "rent_utilities", label: "Rent & Utilities" },
                    { value: "software_tech", label: "Software & Technology" },
                    { value: "insurance", label: "Insurance" },
                    { value: "maintenance", label: "Maintenance" },
                    { value: "communications", label: "Communications" },
                    { value: "travel", label: "Travel & Transportation" },
                    { value: "office_supplies", label: "Office Supplies" },
                    { value: "marketing", label: "Marketing & Advertising" },
                    { value: "professional", label: "Professional Services" },
                    { value: "other", label: "Other" }
                  ]}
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
                <Select
                  label="Payment Account"
                  variant="filled"
                  data={[
                    { value: "business_bank", label: "Business Bank Account" },
                    { value: "cash_hand", label: "Cash on Hand" },
                    { value: "credit_card", label: "Business Credit Card" },
                    { value: "mpesa", label: "M-Pesa Business" }
                  ]}
                  required
                />
                <Textarea
                  label="Description"
                  placeholder="Brief description of the expense"
                  variant="filled"
                  rows={3}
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
                      label="Max Expenses (Optional)"
                      placeholder="Leave empty for unlimited"
                      variant="filled"
                      min={1}
                    />
                  </Grid.Col>
                </Grid>
                <Switch
                  label="Auto-approve expenses"
                  description="Automatically approve expenses when generated"
                />
              </div>
            </div>

            <Divider />

            {/* Additional Information */}
            <div>
              <h3 className="font-semibold mb-3">Additional Information</h3>
              <Textarea
                label="Notes"
                placeholder="Any additional notes for this recurring expense"
                variant="filled"
                rows={3}
              />
            </div>

            {/* Summary */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-center text-lg font-semibold">
                <span>Expense Amount:</span>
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
