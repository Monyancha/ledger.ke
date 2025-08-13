"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { Button, TextInput, Select, Drawer, Table, ActionIcon, Badge, Menu, Paper, Textarea, NumberInput } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { 
  IconPlus, 
  IconEdit, 
  IconTrash, 
  IconDots, 
  IconSearch,
  IconFileText,
  IconCalendar,
  IconEye,
  IconCheck,
  IconX
} from "@tabler/icons-react";
import { useState } from "react";

interface JournalEntry {
  id: number;
  entryNumber: string;
  date: string;
  reference: string;
  description: string;
  totalDebit: number;
  totalCredit: number;
  status: "Draft" | "Posted" | "Reversed";
  createdBy: string;
  lineItems: JournalLineItem[];
}

interface JournalLineItem {
  id: number;
  accountCode: string;
  accountName: string;
  description: string;
  debit: number;
  credit: number;
}

export default function JournalEntries() {
  const [opened, { open, close }] = useDisclosure(false);
  const [editingEntry, setEditingEntry] = useState<JournalEntry | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("");

  // Sample journal entries data
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([
    {
      id: 1,
      entryNumber: "JE-2024-001",
      date: "2024-01-15",
      reference: "INV-2024-001",
      description: "Sales invoice payment received",
      totalDebit: 580000,
      totalCredit: 580000,
      status: "Posted",
      createdBy: "John Doe",
      lineItems: [
        { id: 1, accountCode: "1010", accountName: "Bank Account - KCB", description: "Payment received", debit: 580000, credit: 0 },
        { id: 2, accountCode: "1100", accountName: "Accounts Receivable", description: "Clear receivable", debit: 0, credit: 580000 }
      ]
    },
    {
      id: 2,
      entryNumber: "JE-2024-002",
      date: "2024-01-18",
      reference: "BILL-2024-001",
      description: "Office rent payment",
      totalDebit: 280000,
      totalCredit: 280000,
      status: "Posted",
      createdBy: "Jane Smith",
      lineItems: [
        { id: 1, accountCode: "6100", accountName: "Rent Expense", description: "Monthly office rent", debit: 280000, credit: 0 },
        { id: 2, accountCode: "1010", accountName: "Bank Account - KCB", description: "Rent payment", debit: 0, credit: 280000 }
      ]
    },
    {
      id: 3,
      entryNumber: "JE-2024-003",
      date: "2024-01-20",
      reference: "SAL-2024-001",
      description: "Monthly salary payments",
      totalDebit: 850000,
      totalCredit: 850000,
      status: "Posted",
      createdBy: "HR Department",
      lineItems: [
        { id: 1, accountCode: "6000", accountName: "Salaries & Wages", description: "Staff salaries", debit: 850000, credit: 0 },
        { id: 2, accountCode: "1010", accountName: "Bank Account - KCB", description: "Salary payments", debit: 0, credit: 850000 }
      ]
    },
    {
      id: 4,
      entryNumber: "JE-2024-004",
      date: "2024-01-22",
      reference: "ADJ-2024-001",
      description: "Depreciation adjustment",
      totalDebit: 25000,
      totalCredit: 25000,
      status: "Draft",
      createdBy: "Accountant",
      lineItems: [
        { id: 1, accountCode: "6500", accountName: "Depreciation Expense", description: "Monthly depreciation", debit: 25000, credit: 0 },
        { id: 2, accountCode: "1501", accountName: "Accumulated Depreciation", description: "Asset depreciation", debit: 0, credit: 25000 }
      ]
    }
  ]);

  const statusOptions = [
    { value: "", label: "All Status" },
    { value: "Draft", label: "Draft" },
    { value: "Posted", label: "Posted" },
    { value: "Reversed", label: "Reversed" },
  ];

  // Sample chart of accounts for dropdown
  const chartOfAccounts = [
    { value: "1000", label: "1000 - Cash in Hand" },
    { value: "1010", label: "1010 - Bank Account - KCB" },
    { value: "1020", label: "1020 - Bank Account - Equity" },
    { value: "1100", label: "1100 - Accounts Receivable" },
    { value: "1200", label: "1200 - Inventory" },
    { value: "1500", label: "1500 - Office Equipment" },
    { value: "1501", label: "1501 - Accumulated Depreciation" },
    { value: "2000", label: "2000 - Accounts Payable" },
    { value: "2100", label: "2100 - VAT Payable" },
    { value: "3000", label: "3000 - Share Capital" },
    { value: "4000", label: "4000 - Sales Revenue" },
    { value: "5000", label: "5000 - Cost of Goods Sold" },
    { value: "6000", label: "6000 - Salaries & Wages" },
    { value: "6100", label: "6100 - Rent Expense" },
    { value: "6200", label: "6200 - Utilities" },
    { value: "6500", label: "6500 - Depreciation Expense" },
  ];

  const filteredEntries = journalEntries.filter(entry => {
    const matchesSearch = entry.entryNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "" || entry.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Draft":
        return "gray";
      case "Posted":
        return "green";
      case "Reversed":
        return "red";
      default:
        return "gray";
    }
  };

  const handleAddEntry = () => {
    setEditingEntry(null);
    open();
  };

  const handleEditEntry = (entry: JournalEntry) => {
    setEditingEntry(entry);
    open();
  };

  const handleDeleteEntry = (entryId: number) => {
    setJournalEntries(journalEntries.filter(entry => entry.id !== entryId));
  };

  const JournalEntryDrawer = () => (
    <Drawer
      opened={opened}
      onClose={close}
      title={editingEntry ? "Edit Journal Entry" : "Create New Journal Entry"}
      position="right"
      size="xl"
      offset={8}
      radius="md"
      overlayProps={{ opacity: 0.6 }}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <TextInput
            label="Entry Number"
            placeholder="JE-2024-001"
            variant="filled"
            defaultValue={editingEntry?.entryNumber || ""}
            required
          />
          <TextInput
            label="Date"
            type="date"
            variant="filled"
            defaultValue={editingEntry?.date || ""}
            required
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <TextInput
            label="Reference"
            placeholder="Reference document"
            variant="filled"
            defaultValue={editingEntry?.reference || ""}
          />
          <Select
            label="Status"
            placeholder="Select status"
            variant="filled"
            data={statusOptions.slice(1)}
            defaultValue={editingEntry?.status || "Draft"}
          />
        </div>

        <Textarea
          label="Description"
          placeholder="Journal entry description"
          variant="filled"
          defaultValue={editingEntry?.description || ""}
          rows={2}
          required
        />

        {/* Journal Line Items */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-medium">Journal Line Items</h3>
            <Button size="sm" variant="outline" color="#a33da1">Add Line</Button>
          </div>
          
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Account</Table.Th>
                  <Table.Th>Description</Table.Th>
                  <Table.Th>Debit</Table.Th>
                  <Table.Th>Credit</Table.Th>
                  <Table.Th></Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                <Table.Tr>
                  <Table.Td>
                    <Select
                      placeholder="Select account"
                      variant="filled"
                      data={chartOfAccounts}
                      searchable
                    />
                  </Table.Td>
                  <Table.Td>
                    <TextInput placeholder="Line description" variant="filled" />
                  </Table.Td>
                  <Table.Td>
                    <NumberInput placeholder="0.00" min={0} hideControls variant="filled" />
                  </Table.Td>
                  <Table.Td>
                    <NumberInput placeholder="0.00" min={0} hideControls variant="filled" />
                  </Table.Td>
                  <Table.Td>
                    <ActionIcon color="red" variant="subtle">
                      <IconTrash size={16} />
                    </ActionIcon>
                  </Table.Td>
                </Table.Tr>
                <Table.Tr>
                  <Table.Td>
                    <Select
                      placeholder="Select account"
                      variant="filled"
                      data={chartOfAccounts}
                      searchable
                    />
                  </Table.Td>
                  <Table.Td>
                    <TextInput placeholder="Line description" variant="filled" />
                  </Table.Td>
                  <Table.Td>
                    <NumberInput placeholder="0.00" min={0} hideControls variant="filled" />
                  </Table.Td>
                  <Table.Td>
                    <NumberInput placeholder="0.00" min={0} hideControls variant="filled" />
                  </Table.Td>
                  <Table.Td>
                    <ActionIcon color="red" variant="subtle">
                      <IconTrash size={16} />
                    </ActionIcon>
                  </Table.Td>
                </Table.Tr>
              </Table.Tbody>
            </Table>
          </div>

          {/* Totals */}
          <div className="border-t pt-4">
            <div className="flex justify-end">
              <div className="w-80 space-y-2">
                <div className="flex justify-between">
                  <span>Total Debits:</span>
                  <span className="font-mono">KES 0.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Credits:</span>
                  <span className="font-mono">KES 0.00</span>
                </div>
                <div className="flex justify-between font-bold border-t pt-2">
                  <span>Difference:</span>
                  <span className="font-mono text-red-600">KES 0.00</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-2 pt-4">
          <Button variant="filled" color="#a33da1" className="flex-1">
            {editingEntry ? "Update Entry" : "Save as Draft"}
          </Button>
          <Button variant="filled" color="green" className="flex-1">
            {editingEntry ? "Update & Post" : "Save & Post"}
          </Button>
          <Button variant="outline" color="#ff6900" onClick={close}>
            Cancel
          </Button>
        </div>
      </div>
    </Drawer>
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Journal Entries</h1>
            <p className="text-gray-600 mt-1">Record and manage accounting journal entries</p>
          </div>
          <Button
            leftSection={<IconPlus size={16} />}
            color="#a33da1"
            onClick={handleAddEntry}
          >
            New Entry
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Entries</p>
                <p className="text-2xl font-bold text-blue-700">{journalEntries.length}</p>
              </div>
              <IconFileText className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-gray-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Draft Entries</p>
                <p className="text-2xl font-bold text-gray-700">
                  {journalEntries.filter(e => e.status === "Draft").length}
                </p>
              </div>
              <IconEdit className="text-gray-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Posted Entries</p>
                <p className="text-2xl font-bold text-green-700">
                  {journalEntries.filter(e => e.status === "Posted").length}
                </p>
              </div>
              <IconCheck className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">This Month</p>
                <p className="text-lg font-bold text-orange-700">
                  {formatCurrency(journalEntries.reduce((sum, e) => sum + e.totalDebit, 0))}
                </p>
              </div>
              <IconCalendar className="text-orange-600" size={32} />
            </div>
          </div>
        </div>

        {/* Filters */}
        <Paper p="md" shadow="sm">
          <div className="flex flex-col sm:flex-row gap-4">
            <TextInput
              placeholder="Search entries..."
              leftSection={<IconSearch size={16} />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
            <Select
              placeholder="Filter by status"
              data={statusOptions}
              value={selectedStatus}
              onChange={(value) => setSelectedStatus(value || "")}
              className="sm:w-48"
            />
          </div>
        </Paper>

        {/* Journal Entries Table */}
        <Paper shadow="sm" p="md">
          <Table striped highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Entry #</Table.Th>
                <Table.Th>Date</Table.Th>
                <Table.Th>Reference</Table.Th>
                <Table.Th>Description</Table.Th>
                <Table.Th>Debit</Table.Th>
                <Table.Th>Credit</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Created By</Table.Th>
                <Table.Th>Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filteredEntries.map((entry) => (
                <Table.Tr key={entry.id}>
                  <Table.Td className="font-mono font-medium">
                    {entry.entryNumber}
                  </Table.Td>
                  <Table.Td>{new Date(entry.date).toLocaleDateString()}</Table.Td>
                  <Table.Td className="font-mono">{entry.reference}</Table.Td>
                  <Table.Td>{entry.description}</Table.Td>
                  <Table.Td className="font-mono">
                    {formatCurrency(entry.totalDebit)}
                  </Table.Td>
                  <Table.Td className="font-mono">
                    {formatCurrency(entry.totalCredit)}
                  </Table.Td>
                  <Table.Td>
                    <Badge 
                      color={getStatusColor(entry.status)} 
                      variant="light"
                    >
                      {entry.status}
                    </Badge>
                  </Table.Td>
                  <Table.Td>{entry.createdBy}</Table.Td>
                  <Table.Td>
                    <Menu shadow="md">
                      <Menu.Target>
                        <ActionIcon variant="subtle" color="#a33da1">
                          <IconDots size={16} />
                        </ActionIcon>
                      </Menu.Target>
                      <Menu.Dropdown>
                        <Menu.Item
                          leftSection={<IconEye size={14} />}
                        >
                          View Details
                        </Menu.Item>
                        <Menu.Item
                          leftSection={<IconEdit size={14} />}
                          onClick={() => handleEditEntry(entry)}
                        >
                          Edit
                        </Menu.Item>
                        {entry.status === "Draft" && (
                          <Menu.Item
                            leftSection={<IconCheck size={14} />}
                            color="green"
                          >
                            Post Entry
                          </Menu.Item>
                        )}
                        {entry.status === "Posted" && (
                          <Menu.Item
                            leftSection={<IconX size={14} />}
                            color="orange"
                          >
                            Reverse Entry
                          </Menu.Item>
                        )}
                        <Menu.Divider />
                        <Menu.Item
                          leftSection={<IconTrash size={14} />}
                          color="red"
                          onClick={() => handleDeleteEntry(entry.id)}
                        >
                          Delete
                        </Menu.Item>
                      </Menu.Dropdown>
                    </Menu>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Paper>

        <JournalEntryDrawer />
      </div>
    </DashboardLayout>
  );
}
