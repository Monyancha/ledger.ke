"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { Button, TextInput, Select, Table, ActionIcon, Badge, Menu, Paper, Drawer, Divider } from "@mantine/core";
import { 
  IconPlus, 
  IconEdit, 
  IconTrash, 
  IconDots, 
  IconSearch,
  IconFileText,
  IconMoneybag,
  IconCreditCard,
  IconBuildingBank,
  IconTrendingUp,
  IconDownload,
  IconUpload,
  IconCalendar
} from "@tabler/icons-react";
import { useState } from "react";
import { useDisclosure } from '@mantine/hooks';

interface Account {
  id: number;
  code: string;
  name: string;
  type: string;
  subType: string;
  balance: number;
  isActive: boolean;
}

export default function ChartOfAccounts() {
  const [opened, { open, close }] = useDisclosure(false);
  const [editingAccount, setEditingAccount] = useState<Account | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<string>("");
  const [dateFilter, setDateFilter] = useState("");

  // Form state
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    type: "",
    subType: "",
    balance: 0,
    isActive: true
  });

  // Sample chart of accounts data
  const [accounts, setAccounts] = useState<Account[]>([
    { id: 1, code: "1000", name: "Cash in Hand", type: "Asset", subType: "Current Assets", balance: 250000, isActive: true },
    { id: 2, code: "1010", name: "Bank Account - KCB", type: "Asset", subType: "Current Assets", balance: 1500000, isActive: true },
    { id: 3, code: "1020", name: "Bank Account - Equity", type: "Asset", subType: "Current Assets", balance: 850000, isActive: true },
    { id: 4, code: "1100", name: "Accounts Receivable", type: "Asset", subType: "Current Assets", balance: 1250000, isActive: true },
    { id: 5, code: "1200", name: "Inventory", type: "Asset", subType: "Current Assets", balance: 450000, isActive: true },
    { id: 6, code: "1500", name: "Office Equipment", type: "Asset", subType: "Fixed Assets", balance: 750000, isActive: true },
    { id: 7, code: "1600", name: "Vehicles", type: "Asset", subType: "Fixed Assets", balance: 2500000, isActive: true },
    { id: 8, code: "2000", name: "Accounts Payable", type: "Liability", subType: "Current Liabilities", balance: 780000, isActive: true },
    { id: 9, code: "2100", name: "VAT Payable", type: "Liability", subType: "Current Liabilities", balance: 125000, isActive: true },
    { id: 10, code: "2500", name: "Long Term Loan", type: "Liability", subType: "Long Term Liabilities", balance: 3500000, isActive: true },
    { id: 11, code: "3000", name: "Share Capital", type: "Equity", subType: "Owner's Equity", balance: 5000000, isActive: true },
    { id: 12, code: "3100", name: "Retained Earnings", type: "Equity", subType: "Owner's Equity", balance: 1200000, isActive: true },
    { id: 13, code: "4000", name: "Sales Revenue", type: "Income", subType: "Operating Revenue", balance: 2850000, isActive: true },
    { id: 14, code: "4100", name: "Service Revenue", type: "Income", subType: "Operating Revenue", balance: 650000, isActive: true },
    { id: 15, code: "5000", name: "Cost of Goods Sold", type: "Expense", subType: "Cost of Sales", balance: 1200000, isActive: true },
    { id: 16, code: "6000", name: "Salaries & Wages", type: "Expense", subType: "Operating Expenses", balance: 850000, isActive: true },
    { id: 17, code: "6100", name: "Rent Expense", type: "Expense", subType: "Operating Expenses", balance: 280000, isActive: true },
    { id: 18, code: "6200", name: "Utilities", type: "Expense", subType: "Operating Expenses", balance: 125000, isActive: true },
    { id: 19, code: "6300", name: "Marketing Expenses", type: "Expense", subType: "Operating Expenses", balance: 180000, isActive: true },
    { id: 20, code: "6400", name: "Insurance", type: "Expense", subType: "Operating Expenses", balance: 90000, isActive: true },
  ]);

  const accountTypes = [
    { value: "", label: "All Types" },
    { value: "Asset", label: "Assets" },
    { value: "Liability", label: "Liabilities" },
    { value: "Equity", label: "Equity" },
    { value: "Income", label: "Income" },
    { value: "Expense", label: "Expenses" },
  ];

  const getAccountIcon = (type: string) => {
    switch (type) {
      case "Asset":
        return <IconBuildingBank size={16} className="text-blue-600" />;
      case "Liability":
        return <IconCreditCard size={16} className="text-red-600" />;
      case "Equity":
        return <IconTrendingUp size={16} className="text-purple-600" />;
      case "Income":
        return <IconMoneybag size={16} className="text-green-600" />;
      case "Expense":
        return <IconFileText size={16} className="text-orange-600" />;
      default:
        return <IconFileText size={16} />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Asset":
        return "blue";
      case "Liability":
        return "red";
      case "Equity":
        return "violet";
      case "Income":
        return "green";
      case "Expense":
        return "orange";
      default:
        return "gray";
    }
  };

  const filteredAccounts = accounts.filter(account => {
    const matchesSearch = account.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         account.code.includes(searchTerm);
    const matchesType = selectedType === "" || account.type === selectedType;
    return matchesSearch && matchesType;
  });

  const formatBalance = (balance: number, type: string) => {
    const formattedBalance = new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(Math.abs(balance));

    // For liability and equity, show as credit balance
    if (type === "Liability" || type === "Equity" || type === "Income") {
      return `${formattedBalance} CR`;
    }
    return `${formattedBalance} DR`;
  };

  const handleAddAccount = () => {
    setEditingAccount(null);
    setFormData({
      code: "",
      name: "",
      type: "",
      subType: "",
      balance: 0,
      isActive: true
    });
    open();
  };

  const handleEditAccount = (account: Account) => {
    setEditingAccount(account);
    setFormData({
      code: account.code,
      name: account.name,
      type: account.type,
      subType: account.subType,
      balance: account.balance,
      isActive: account.isActive
    });
    open();
  };

  const handleDeleteAccount = (accountId: number) => {
    setAccounts(accounts.filter(acc => acc.id !== accountId));
  };

  const handleSaveAccount = () => {
    if (editingAccount) {
      // Update existing account
      setAccounts(accounts.map(acc => 
        acc.id === editingAccount.id 
          ? { ...acc, ...formData }
          : acc
      ));
    } else {
      // Add new account
      const newAccount: Account = {
        id: Math.max(...accounts.map(a => a.id)) + 1,
        ...formData
      };
      setAccounts([...accounts, newAccount]);
    }
    close();
  };

  const handleExport = () => {
    // Export functionality
    console.log("Exporting accounts...");
  };

  const handleImport = () => {
    // Import functionality
    console.log("Importing accounts...");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Chart of Accounts</h1>
            <p className="text-gray-600 mt-1">Manage your accounting structure and account balances</p>
          </div>
          <div className="flex gap-2">
            <Button
              leftSection={<IconDownload size={16} />}
              variant="outline"
              color="#a33da1"
              onClick={handleExport}
              radius="md"
            >
              Export
            </Button>
            <Button
              leftSection={<IconUpload size={16} />}
              variant="outline"
              color="#a33da1"
              onClick={handleImport}
              radius="md"
            >
              Import
            </Button>
            <Button
              leftSection={<IconPlus size={16} />}
              onClick={handleAddAccount}
              color="#a33da1"
              variant="filled"
              radius="md"
            >
              Add Account
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Paper p="md" shadow="sm" radius="md">
          <div className="flex flex-col sm:flex-row gap-4">
            <TextInput
              placeholder="Search accounts..."
              leftSection={<IconSearch size={16} />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
              variant="filled"
              radius="md"
            />
            <Select
              placeholder="Filter by type"
              data={accountTypes}
              value={selectedType}
              onChange={(value) => setSelectedType(value || "")}
              className="sm:w-48"
              variant="filled"
              radius="md"
            />
            <TextInput
              placeholder="Date filter"
              type="date"
              leftSection={<IconCalendar size={16} />}
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="sm:w-48"
              variant="filled"
              radius="md"
            />
          </div>
        </Paper>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="bg-blue-50 rounded-md p-4 border-l-4 border-blue-500">
            <div className="flex items-center">
              <IconBuildingBank className="text-blue-600 mr-2" size={20} />
              <div>
                <p className="text-sm font-medium text-blue-900">Assets</p>
                <p className="text-lg font-bold text-blue-700">
                  {accounts.filter(a => a.type === "Asset").length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-red-50 rounded-md p-4 border-l-4 border-red-500">
            <div className="flex items-center">
              <IconCreditCard className="text-red-600 mr-2" size={20} />
              <div>
                <p className="text-sm font-medium text-red-900">Liabilities</p>
                <p className="text-lg font-bold text-red-700">
                  {accounts.filter(a => a.type === "Liability").length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-purple-50 rounded-md p-4 border-l-4 border-purple-500">
            <div className="flex items-center">
              <IconTrendingUp className="text-purple-600 mr-2" size={20} />
              <div>
                <p className="text-sm font-medium text-purple-900">Equity</p>
                <p className="text-lg font-bold text-purple-700">
                  {accounts.filter(a => a.type === "Equity").length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-green-50 rounded-md p-4 border-l-4 border-green-500">
            <div className="flex items-center">
              <IconMoneybag className="text-green-600 mr-2" size={20} />
              <div>
                <p className="text-sm font-medium text-green-900">Income</p>
                <p className="text-lg font-bold text-green-700">
                  {accounts.filter(a => a.type === "Income").length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-orange-50 rounded-md p-4 border-l-4 border-orange-500">
            <div className="flex items-center">
              <IconFileText className="text-orange-600 mr-2" size={20} />
              <div>
                <p className="text-sm font-medium text-orange-900">Expenses</p>
                <p className="text-lg font-bold text-orange-700">
                  {accounts.filter(a => a.type === "Expense").length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Accounts Table */}
        <Paper shadow="sm" p="md" radius="md">
          <Table striped highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Account Code</Table.Th>
                <Table.Th>Account Name</Table.Th>
                <Table.Th>Type</Table.Th>
                <Table.Th>Sub Type</Table.Th>
                <Table.Th>Balance</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filteredAccounts.map((account) => (
                <Table.Tr key={account.id}>
                  <Table.Td>
                    <div className="flex items-center">
                      {getAccountIcon(account.type)}
                      <span className="ml-2 font-mono">{account.code}</span>
                    </div>
                  </Table.Td>
                  <Table.Td className="font-medium">{account.name}</Table.Td>
                  <Table.Td>
                    <Badge color={getTypeColor(account.type)} variant="light" radius="md">
                      {account.type}
                    </Badge>
                  </Table.Td>
                  <Table.Td className="text-gray-600">{account.subType}</Table.Td>
                  <Table.Td className="font-mono">
                    {formatBalance(account.balance, account.type)}
                  </Table.Td>
                  <Table.Td>
                    <Badge color={account.isActive ? "green" : "red"} variant="light" radius="md">
                      {account.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </Table.Td>
                  <Table.Td>
                    <Menu shadow="md">
                      <Menu.Target>
                        <ActionIcon variant="subtle" color="#a33da1" radius="md">
                          <IconDots size={16} />
                        </ActionIcon>
                      </Menu.Target>
                      <Menu.Dropdown>
                        <Menu.Item
                          leftSection={<IconEdit size={14} />}
                          onClick={() => handleEditAccount(account)}
                        >
                          Edit
                        </Menu.Item>
                        <Menu.Item
                          leftSection={<IconTrash size={14} />}
                          color="red"
                          onClick={() => handleDeleteAccount(account.id)}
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

        {/* Account Form Drawer */}
        <Drawer
          opened={opened}
          onClose={close}
          title={editingAccount ? "Edit Account" : "Add New Account"}
          size="md"
          position="right"
          offset={8}
          radius="md"
          overlayProps={{ opacity: 0.6 }}
        >
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <TextInput
                label="Account Code"
                placeholder="e.g., 1000"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                required
                variant="filled"
                radius="md"
              />
              <Select
                label="Account Type"
                placeholder="Select type"
                data={accountTypes.slice(1)}
                value={formData.type}
                onChange={(value) => setFormData({ ...formData, type: value || "" })}
                required
                variant="filled"
                radius="md"
              />
            </div>
            <TextInput
              label="Account Name"
              placeholder="e.g., Cash in Hand"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              variant="filled"
              radius="md"
            />
            <TextInput
              label="Sub Type"
              placeholder="e.g., Current Assets"
              value={formData.subType}
              onChange={(e) => setFormData({ ...formData, subType: e.target.value })}
              variant="filled"
              radius="md"
            />
            <TextInput
              label="Opening Balance"
              placeholder="0.00"
              type="number"
              value={formData.balance}
              onChange={(e) => setFormData({ ...formData, balance: Number(e.target.value) })}
              variant="filled"
              radius="md"
            />
            <Select
              label="Status"
              data={[
                { value: "true", label: "Active" },
                { value: "false", label: "Inactive" }
              ]}
              value={formData.isActive.toString()}
              onChange={(value) => setFormData({ ...formData, isActive: value === "true" })}
              variant="filled"
              radius="md"
            />
            
            <Divider my="md" />
            
            <div className="flex gap-2 pt-4">
              <Button 
                onClick={handleSaveAccount} 
                color="#a33da1"
                variant="filled"
                className="flex-1" 
                radius="md"
              >
                {editingAccount ? "Update Account" : "Create Account"}
              </Button>
              <Button variant="outline" color="#ff6900" onClick={close} className="flex-1" radius="md">
                Cancel
              </Button>
            </div>
          </div>
        </Drawer>
      </div>
    </DashboardLayout>
  );
}
