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
  Modal
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { 
  IconPlus,
  IconDownload,
  IconDots,
  IconEdit,
  IconTrash,
  IconEye,
  IconCash,
  IconCreditCard,
  IconTrendingUp,
  IconTrendingDown,
  IconWallet,
  IconBuildingBank
} from "@tabler/icons-react";
import { useState } from "react";

interface CashAccount {
  id: string;
  name: string;
  type: "Bank" | "Cash" | "Mobile Money" | "Credit Card";
  balance: number;
  currency: string;
  lastTransaction: string;
  status: "Active" | "Inactive" | "Frozen";
}

interface CashTransaction {
  id: string;
  date: string;
  description: string;
  type: "Deposit" | "Withdrawal" | "Transfer";
  account: string;
  amount: number;
  reference: string;
  status: "Completed" | "Pending" | "Failed";
  category: string;
}

export default function CashManagementPage() {
  const [cashDrawerOpened, { open: openCashDrawer, close: closeCashDrawer }] = useDisclosure(false);
  const [transferDrawerOpened, { open: openTransferDrawer, close: closeTransferDrawer }] = useDisclosure(false);
  const [selectedAccount, setSelectedAccount] = useState<CashAccount | null>(null);
  const [activeTab, setActiveTab] = useState("accounts");

  // Sample cash accounts data
  const [cashAccounts, setCashAccounts] = useState<CashAccount[]>([
    {
      id: "1",
      name: "KCB Main Account",
      type: "Bank",
      balance: 2450000,
      currency: "KES",
      lastTransaction: "2024-12-29",
      status: "Active"
    },
    {
      id: "2", 
      name: "Equity Bank Savings",
      type: "Bank",
      balance: 875000,
      currency: "KES",
      lastTransaction: "2024-12-28",
      status: "Active"
    },
    {
      id: "3",
      name: "Cash Till",
      type: "Cash",
      balance: 45000,
      currency: "KES",
      lastTransaction: "2024-12-29",
      status: "Active"
    },
    {
      id: "4",
      name: "M-Pesa Business",
      type: "Mobile Money",
      balance: 125000,
      currency: "KES",
      lastTransaction: "2024-12-29",
      status: "Active"
    },
    {
      id: "5",
      name: "Corporate Credit Card",
      type: "Credit Card",
      balance: -85000,
      currency: "KES",
      lastTransaction: "2024-12-27",
      status: "Active"
    }
  ]);

  // Sample transactions data
  const [transactions, setTransactions] = useState<CashTransaction[]>([
    {
      id: "1",
      date: "2024-12-29",
      description: "Customer Payment - INV-001",
      type: "Deposit",
      account: "KCB Main Account",
      amount: 150000,
      reference: "TXN001",
      status: "Completed",
      category: "Sales"
    },
    {
      id: "2",
      date: "2024-12-29",
      description: "Office Supplies Purchase",
      type: "Withdrawal",
      account: "Cash Till",
      amount: -12000,
      reference: "TXN002",
      status: "Completed",
      category: "Office Expenses"
    },
    {
      id: "3",
      date: "2024-12-28",
      description: "Bank Transfer to Equity",
      type: "Transfer",
      account: "KCB Main Account",
      amount: -200000,
      reference: "TXN003",
      status: "Completed",
      category: "Internal Transfer"
    },
    {
      id: "4",
      date: "2024-12-28",
      description: "Salary Payment",
      type: "Withdrawal",
      account: "KCB Main Account",
      amount: -350000,
      reference: "TXN004",
      status: "Completed",
      category: "Payroll"
    },
    {
      id: "5",
      date: "2024-12-27",
      description: "Utility Bills",
      type: "Withdrawal",
      account: "Corporate Credit Card",
      amount: -25000,
      reference: "TXN005",
      status: "Pending",
      category: "Utilities"
    }
  ]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getAccountTypeIcon = (type: string) => {
    switch (type) {
      case "Bank": return <IconBuildingBank size={16} />;
      case "Cash": return <IconCash size={16} />;
      case "Mobile Money": return <IconWallet size={16} />;
      case "Credit Card": return <IconCreditCard size={16} />;
      default: return <IconCash size={16} />;
    }
  };

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case "Bank": return "blue";
      case "Cash": return "green";
      case "Mobile Money": return "orange";
      case "Credit Card": return "purple";
      default: return "gray";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "green";
      case "Inactive": return "gray";
      case "Frozen": return "red";
      case "Completed": return "green";
      case "Pending": return "yellow";
      case "Failed": return "red";
      default: return "gray";
    }
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "Deposit": return <IconTrendingUp size={16} className="text-green-600" />;
      case "Withdrawal": return <IconTrendingDown size={16} className="text-red-600" />;
      case "Transfer": return <IconCash size={16} className="text-blue-600" />;
      default: return <IconCash size={16} />;
    }
  };

  // Calculate totals
  const totalCashBalance = cashAccounts
    .filter(account => account.type === "Cash")
    .reduce((sum, account) => sum + account.balance, 0);
  
  const totalBankBalance = cashAccounts
    .filter(account => account.type === "Bank")
    .reduce((sum, account) => sum + account.balance, 0);
  
  const totalMobileBalance = cashAccounts
    .filter(account => account.type === "Mobile Money")
    .reduce((sum, account) => sum + account.balance, 0);
  
  const totalCreditBalance = cashAccounts
    .filter(account => account.type === "Credit Card")
    .reduce((sum, account) => sum + account.balance, 0);

  const totalLiquidAssets = totalCashBalance + totalBankBalance + totalMobileBalance;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Cash Management</h1>
            <p className="text-gray-600 mt-1">Manage cash accounts, transfers, and transactions</p>
          </div>
          <div className="flex gap-2">
            <Button 
              leftSection={<IconDownload size={16} />}
              variant="outline"
              style={{ borderColor: '#ff6900', color: '#ff6900' }}
            >
              Export
            </Button>
            <Button 
              leftSection={<IconPlus size={16} />}
              style={{ backgroundColor: '#a33da1' }}
              onClick={openTransferDrawer}
            >
              Transfer Money
            </Button>
            <Button 
              leftSection={<IconPlus size={16} />}
              style={{ backgroundColor: '#ff6900' }}
              onClick={openCashDrawer}
            >
              Add Account
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Bank Balance</p>
                <p className="text-2xl font-bold text-blue-700">{formatCurrency(totalBankBalance)}</p>
              </div>
              <IconBuildingBank className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Cash on Hand</p>
                <p className="text-2xl font-bold text-green-700">{formatCurrency(totalCashBalance)}</p>
              </div>
              <IconCash className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">Mobile Money</p>
                <p className="text-2xl font-bold text-orange-700">{formatCurrency(totalMobileBalance)}</p>
              </div>
              <IconWallet className="text-orange-600" size={32} />
            </div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-900">Total Liquid Assets</p>
                <p className="text-2xl font-bold text-purple-700">{formatCurrency(totalLiquidAssets)}</p>
              </div>
              <IconTrendingUp className="text-purple-600" size={32} />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Paper shadow="sm">
          <Tabs value={activeTab} onChange={(value) => setActiveTab(value || "cash-flow")} color="#ff6900">
            <Tabs.List>
              <Tabs.Tab value="accounts">Cash Accounts</Tabs.Tab>
              <Tabs.Tab value="transactions">Recent Transactions</Tabs.Tab>
              <Tabs.Tab value="reconciliation">Bank Reconciliation</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="accounts" pt="md">
              <div className="p-4">
                <Table>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Account Name</Table.Th>
                      <Table.Th>Type</Table.Th>
                      <Table.Th>Balance</Table.Th>
                      <Table.Th>Last Transaction</Table.Th>
                      <Table.Th>Status</Table.Th>
                      <Table.Th>Actions</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {cashAccounts.map((account) => (
                      <Table.Tr key={account.id}>
                        <Table.Td>
                          <div className="flex items-center gap-2">
                            {getAccountTypeIcon(account.type)}
                            <span className="font-medium">{account.name}</span>
                          </div>
                        </Table.Td>
                        <Table.Td>
                          <Badge color={getAccountTypeColor(account.type)} variant="light">
                            {account.type}
                          </Badge>
                        </Table.Td>
                        <Table.Td>
                          <span className={`font-mono font-semibold ${
                            account.balance >= 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {formatCurrency(account.balance)}
                          </span>
                        </Table.Td>
                        <Table.Td>{new Date(account.lastTransaction).toLocaleDateString()}</Table.Td>
                        <Table.Td>
                          <Badge color={getStatusColor(account.status)} variant="light">
                            {account.status}
                          </Badge>
                        </Table.Td>
                        <Table.Td>
                          <Menu shadow="md">
                            <Menu.Target>
                              <ActionIcon variant="subtle" style={{ color: '#ff6900' }}>
                                <IconDots size={16} />
                              </ActionIcon>
                            </Menu.Target>
                            <Menu.Dropdown>
                              <Menu.Item leftSection={<IconEye size={14} />}>
                                View Details
                              </Menu.Item>
                              <Menu.Item leftSection={<IconEdit size={14} />}>
                                Edit Account
                              </Menu.Item>
                              <Menu.Item leftSection={<IconCash size={14} />}>
                                View Statement
                              </Menu.Item>
                              <Menu.Divider />
                              <Menu.Item leftSection={<IconTrash size={14} />} color="red">
                                Delete Account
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

            <Tabs.Panel value="transactions" pt="md">
              <div className="p-4">
                <Table>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Date</Table.Th>
                      <Table.Th>Description</Table.Th>
                      <Table.Th>Type</Table.Th>
                      <Table.Th>Account</Table.Th>
                      <Table.Th>Amount</Table.Th>
                      <Table.Th>Status</Table.Th>
                      <Table.Th>Actions</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {transactions.map((transaction) => (
                      <Table.Tr key={transaction.id}>
                        <Table.Td>{new Date(transaction.date).toLocaleDateString()}</Table.Td>
                        <Table.Td>
                          <div>
                            <div className="font-medium">{transaction.description}</div>
                            <div className="text-sm text-gray-500">Ref: {transaction.reference}</div>
                          </div>
                        </Table.Td>
                        <Table.Td>
                          <div className="flex items-center gap-2">
                            {getTransactionIcon(transaction.type)}
                            <span>{transaction.type}</span>
                          </div>
                        </Table.Td>
                        <Table.Td>{transaction.account}</Table.Td>
                        <Table.Td>
                          <span className={`font-mono font-semibold ${
                            transaction.amount >= 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {formatCurrency(transaction.amount)}
                          </span>
                        </Table.Td>
                        <Table.Td>
                          <Badge color={getStatusColor(transaction.status)} variant="light">
                            {transaction.status}
                          </Badge>
                        </Table.Td>
                        <Table.Td>
                          <Menu shadow="md">
                            <Menu.Target>
                              <ActionIcon variant="subtle" style={{ color: '#a33da1' }}>
                                <IconDots size={16} />
                              </ActionIcon>
                            </Menu.Target>
                            <Menu.Dropdown>
                              <Menu.Item leftSection={<IconEye size={14} />}>
                                View Details
                              </Menu.Item>
                              <Menu.Item leftSection={<IconEdit size={14} />}>
                                Edit Transaction
                              </Menu.Item>
                              <Menu.Divider />
                              <Menu.Item leftSection={<IconTrash size={14} />} color="red">
                                Delete Transaction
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

            <Tabs.Panel value="reconciliation" pt="md">
              <div className="p-4">
                <div className="text-center py-12">
                  <IconBuildingBank size={64} className="mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">Bank Reconciliation</h3>
                  <p className="text-gray-500 mb-4">
                    Reconcile your bank statements with your recorded transactions
                  </p>
                  <Button style={{ backgroundColor: '#10b981' }}>
                    Start Reconciliation
                  </Button>
                </div>
              </div>
            </Tabs.Panel>
          </Tabs>
        </Paper>

        {/* Add Cash Account Drawer */}
        <Drawer
          opened={cashDrawerOpened}
          onClose={closeCashDrawer}
          title="Add Cash Account"
          position="right"
          size="md"
          overlayProps={{ opacity: 0.6 }}
          offset={8}
          radius="md"
        >
          <div className="space-y-4">
            <TextInput
              label="Account Name"
              placeholder="Enter account name"
              variant="filled"
              required
            />
            <Select
              label="Account Type"
              placeholder="Select account type"
              variant="filled"
              data={[
                { value: "Bank", label: "Bank Account" },
                { value: "Cash", label: "Cash Account" },
                { value: "Mobile Money", label: "Mobile Money" },
                { value: "Credit Card", label: "Credit Card" }
              ]}
              required
            />
            <TextInput
              label="Account Number"
              placeholder="Enter account number"
              variant="filled"
            />
            <TextInput
              label="Bank/Institution"
              placeholder="Enter bank or institution name"
              variant="filled"
            />
            <TextInput
              label="Initial Balance"
              placeholder="0.00"
              variant="filled"
              type="number"
            />
            <Select
              label="Currency"
              placeholder="Select currency"
              variant="filled"
              data={[
                { value: "KES", label: "KES - Kenyan Shilling" },
                { value: "USD", label: "USD - US Dollar" },
                { value: "EUR", label: "EUR - Euro" }
              ]}
              defaultValue="KES"
            />
            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                style={{ borderColor: '#ff6900', color: '#ff6900' }}
                onClick={closeCashDrawer}
                fullWidth
              >
                Cancel
              </Button>
              <Button
                style={{ backgroundColor: '#a33da1' }}
                onClick={closeCashDrawer}
                fullWidth
              >
                Add Account
              </Button>
            </div>
          </div>
        </Drawer>

        {/* Transfer Money Drawer */}
        <Drawer
          opened={transferDrawerOpened}
          onClose={closeTransferDrawer}
          title="Transfer Money"
          position="right"
          size="md"
          overlayProps={{ opacity: 0.6 }}
          offset={8}
          radius="md"
        >
          <div className="space-y-4">
            <Select
              label="From Account"
              placeholder="Select source account"
              variant="filled"
              data={cashAccounts.map(account => ({
                value: account.id,
                label: `${account.name} (${formatCurrency(account.balance)})`
              }))}
              required
            />
            <Select
              label="To Account"
              placeholder="Select destination account"
              variant="filled"
              data={cashAccounts.map(account => ({
                value: account.id,
                label: account.name
              }))}
              required
            />
            <TextInput
              label="Amount"
              placeholder="0.00"
              variant="filled"
              type="number"
              required
            />
            <TextInput
              label="Reference Number"
              placeholder="Enter reference number"
              variant="filled"
            />
            <TextInput
              label="Description"
              placeholder="Enter transfer description"
              variant="filled"
              required
            />
            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                style={{ borderColor: '#ff6900', color: '#ff6900' }}
                onClick={closeTransferDrawer}
                fullWidth
              >
                Cancel
              </Button>
              <Button
                style={{ backgroundColor: '#a33da1' }}
                onClick={closeTransferDrawer}
                fullWidth
              >
                Transfer Money
              </Button>
            </div>
          </div>
        </Drawer>
      </div>
    </DashboardLayout>
  );
}
