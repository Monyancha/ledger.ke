"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import ChartWrapper from "@/components/charts/chart-wrapper";
import { Button, TextInput, Select, Table, Badge, Drawer, Tabs, Paper, Textarea } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { 
  IconPlus, 
  IconEdit, 
  IconTrash, 
  IconSearch,
  IconBuildingBank,
  IconCreditCard,
  IconCash,
  IconTransfer,
  IconDownload,
  IconUpload,
  IconCheck,
  IconX
} from "@tabler/icons-react";
import { useState } from "react";

interface BankAccount {
  id: string;
  accountName: string;
  accountNumber: string;
  bankName: string;
  accountType: "Checking" | "Savings" | "Credit" | "Petty Cash";
  currency: string;
  currentBalance: number;
  availableBalance: number;
  status: "Active" | "Inactive" | "Frozen";
  description?: string;
}

interface Transaction {
  id: string;
  date: string;
  accountId: string;
  transactionType: "Credit" | "Debit";
  category: string;
  description: string;
  reference: string;
  amount: number;
  runningBalance: number;
  status: "Cleared" | "Pending" | "Reconciled";
  reconciliationStatus?: "Matched" | "Unmatched" | "Disputed";
  payee?: string;
  chequeNumber?: string;
}

export default function BankingPage() {
  const [activeTab, setActiveTab] = useState("accounts");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [accountFilter, setAccountFilter] = useState<string>("all");
  const [accountDrawerOpened, { open: openAccountDrawer, close: closeAccountDrawer }] = useDisclosure(false);
  const [transactionDrawerOpened, { open: openTransactionDrawer, close: closeTransactionDrawer }] = useDisclosure(false);
  const [editingAccount, setEditingAccount] = useState<BankAccount | null>(null);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  // Sample bank accounts data
  const [bankAccounts, setBankAccounts] = useState<BankAccount[]>([
    {
      id: "ACC001",
      accountName: "KCB Business Account",
      accountNumber: "1234567890",
      bankName: "Kenya Commercial Bank",
      accountType: "Checking",
      currency: "KES",
      currentBalance: 2850000,
      availableBalance: 2650000,
      status: "Active",
      description: "Main business operating account"
    },
    {
      id: "ACC002",
      accountName: "Equity Savings Account",
      accountNumber: "9876543210",
      bankName: "Equity Bank",
      accountType: "Savings",
      currency: "KES",
      currentBalance: 1250000,
      availableBalance: 1250000,
      status: "Active",
      description: "Emergency fund and savings"
    },
    {
      id: "ACC003",
      accountName: "USD Account",
      accountNumber: "5555666677",
      bankName: "Standard Chartered",
      accountType: "Checking",
      currency: "USD",
      currentBalance: 15000,
      availableBalance: 14500,
      status: "Active",
      description: "Foreign currency transactions"
    },
    {
      id: "ACC004",
      accountName: "Petty Cash",
      accountNumber: "CASH001",
      bankName: "Cash Box",
      accountType: "Petty Cash",
      currency: "KES",
      currentBalance: 50000,
      availableBalance: 50000,
      status: "Active",
      description: "Office petty cash fund"
    }
  ]);

  // Sample transactions data
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: "TXN001",
      date: "2024-01-25",
      accountId: "ACC001",
      transactionType: "Credit",
      category: "Sales Revenue",
      description: "Customer payment - Invoice INV-001",
      reference: "TRF20240125001",
      amount: 450000,
      runningBalance: 2850000,
      status: "Cleared",
      reconciliationStatus: "Matched",
      payee: "ABC Company Ltd"
    },
    {
      id: "TXN002",
      date: "2024-01-24",
      accountId: "ACC001",
      transactionType: "Debit",
      category: "Office Expenses",
      description: "Office supplies purchase",
      reference: "CHQ001234",
      amount: -75000,
      runningBalance: 2400000,
      status: "Cleared",
      reconciliationStatus: "Matched",
      payee: "East Africa Supplies Ltd",
      chequeNumber: "001234"
    },
    {
      id: "TXN003",
      date: "2024-01-23",
      accountId: "ACC001",
      transactionType: "Debit",
      category: "Salary Payments",
      description: "Monthly salary payments",
      reference: "SAL20240123",
      amount: -850000,
      runningBalance: 2475000,
      status: "Cleared",
      reconciliationStatus: "Matched",
      payee: "Staff Payroll"
    },
    {
      id: "TXN004",
      date: "2024-01-22",
      accountId: "ACC002",
      transactionType: "Credit",
      category: "Interest Income",
      description: "Monthly interest earned",
      reference: "INT20240122",
      amount: 15000,
      runningBalance: 1250000,
      status: "Cleared",
      reconciliationStatus: "Matched",
      payee: "Equity Bank"
    },
    {
      id: "TXN005",
      date: "2024-01-21",
      accountId: "ACC001",
      transactionType: "Credit",
      category: "Sales Revenue",
      description: "Customer payment - Invoice INV-002",
      reference: "TRF20240121001",
      amount: 320000,
      runningBalance: 3325000,
      status: "Pending",
      reconciliationStatus: "Unmatched",
      payee: "XYZ Corporation"
    },
    {
      id: "TXN006",
      date: "2024-01-20",
      accountId: "ACC003",
      transactionType: "Credit",
      category: "Foreign Exchange",
      description: "USD payment received",
      reference: "USD20240120",
      amount: 5000,
      runningBalance: 15000,
      status: "Cleared",
      reconciliationStatus: "Matched",
      payee: "International Client"
    }
  ]);

  const [newAccount, setNewAccount] = useState<Partial<BankAccount>>({
    accountName: "",
    accountNumber: "",
    bankName: "",
    accountType: "Checking",
    currency: "KES",
    currentBalance: 0,
    availableBalance: 0,
    status: "Active",
    description: ""
  });

  const [newTransaction, setNewTransaction] = useState<Partial<Transaction>>({
    date: new Date().toISOString().split('T')[0],
    accountId: "",
    transactionType: "Credit",
    category: "",
    description: "",
    reference: "",
    amount: 0,
    status: "Pending",
    payee: ""
  });

  const formatCurrency = (amount: number, currency: string = "KES") => {
    const currencyCode = currency === "KES" ? "KES" : "USD";
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 0,
    }).format(Math.abs(amount));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": case "Cleared": case "Matched": return "green";
      case "Pending": case "Unmatched": return "yellow";
      case "Inactive": case "Frozen": case "Disputed": return "red";
      case "Reconciled": return "blue";
      default: return "gray";
    }
  };

  const getAccountById = (accountId: string) => {
    return bankAccounts.find(acc => acc.id === accountId);
  };

  const filteredTransactions = transactions.filter(transaction => {
    const account = getAccountById(transaction.accountId);
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (transaction.payee && transaction.payee.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === "all" || transaction.status === statusFilter;
    const matchesAccount = accountFilter === "all" || transaction.accountId === accountFilter;
    return matchesSearch && matchesStatus && matchesAccount;
  });

  const totalBalance = bankAccounts.reduce((sum, account) => 
    sum + (account.currency === "KES" ? account.currentBalance : account.currentBalance * 130), 0
  );

  const pendingTransactions = transactions.filter(t => t.status === "Pending").length;
  const unmatchedTransactions = transactions.filter(t => t.reconciliationStatus === "Unmatched").length;

  // Chart data for cash flow
  const cashFlowChart = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: "Cash Inflow",
        data: [450000, 320000, 680000, 520000],
        borderColor: "#10b981",
        backgroundColor: "rgba(16, 185, 129, 0.1)",
        fill: true,
      },
      {
        label: "Cash Outflow",
        data: [385000, 410000, 350000, 425000],
        borderColor: "#ef4444",
        backgroundColor: "rgba(239, 68, 68, 0.1)",
        fill: true,
      },
    ],
  };

  const accountBalanceChart = {
    labels: bankAccounts.map(acc => acc.accountName),
    datasets: [
      {
        data: bankAccounts.map(acc => acc.currentBalance),
        backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6"],
        borderWidth: 0,
      },
    ],
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Banking & Cash Management</h1>
            <p className="text-gray-600 mt-1">Manage bank accounts, transactions, and cash flow</p>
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
              leftSection={<IconUpload size={16} />}
              variant="outline"
              color="#a33da1"
            >
              Import Bank Statement
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Cash Balance</p>
                <p className="text-2xl font-bold text-blue-700">{formatCurrency(totalBalance)}</p>
              </div>
              <IconCash className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Bank Accounts</p>
                <p className="text-2xl font-bold text-green-700">{bankAccounts.length}</p>
              </div>
              <IconBuildingBank className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">Pending Transactions</p>
                <p className="text-2xl font-bold text-orange-700">{pendingTransactions}</p>
              </div>
              <IconTransfer className="text-orange-600" size={32} />
            </div>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-900">Unreconciled</p>
                <p className="text-2xl font-bold text-purple-700">{unmatchedTransactions}</p>
              </div>
              <IconCreditCard className="text-purple-600" size={32} />
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Paper p="md" shadow="sm" style={{ borderRadius: '10px' }}>
            <ChartWrapper 
              type="line" 
              data={cashFlowChart} 
              title="Weekly Cash Flow" 
              height={300} 
            />
          </Paper>
          <Paper p="md" shadow="sm" style={{ borderRadius: '10px' }}>
            <ChartWrapper 
              type="doughnut" 
              data={accountBalanceChart} 
              title="Account Balances" 
              height={300} 
            />
          </Paper>
        </div>

        {/* Main Content Tabs */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          <Tabs value={activeTab} onChange={(value) => setActiveTab(value || "accounts")} color="#a33da1">
            <Tabs.List>
              <Tabs.Tab value="accounts">Bank Accounts</Tabs.Tab>
              <Tabs.Tab value="transactions">Transactions</Tabs.Tab>
              <Tabs.Tab value="reconciliation">Reconciliation</Tabs.Tab>
            </Tabs.List>

            {/* Bank Accounts Tab */}
            <Tabs.Panel value="accounts" className="pt-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Bank Accounts</h3>
                <Button 
                  leftSection={<IconPlus size={16} />}
                  color="#a33da1"
                  onClick={() => openAccountDrawer()}
                  size="sm"
                >
                  Add Account
                </Button>
              </div>

              <Table>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Account Details</Table.Th>
                    <Table.Th>Bank</Table.Th>
                    <Table.Th>Type</Table.Th>
                    <Table.Th>Current Balance</Table.Th>
                    <Table.Th>Available Balance</Table.Th>
                    <Table.Th>Status</Table.Th>
                    <Table.Th>Actions</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {bankAccounts.map((account) => (
                    <Table.Tr key={account.id}>
                      <Table.Td>
                        <div>
                          <div className="font-medium">{account.accountName}</div>
                          <div className="text-sm text-gray-500">{account.accountNumber}</div>
                        </div>
                      </Table.Td>
                      <Table.Td>{account.bankName}</Table.Td>
                      <Table.Td>{account.accountType}</Table.Td>
                      <Table.Td>
                        <span className="font-medium">
                          {formatCurrency(account.currentBalance, account.currency)}
                        </span>
                      </Table.Td>
                      <Table.Td>
                        {formatCurrency(account.availableBalance, account.currency)}
                      </Table.Td>
                      <Table.Td>
                        <Badge color={getStatusColor(account.status)} variant="light">
                          {account.status}
                        </Badge>
                      </Table.Td>
                      <Table.Td>
                        <div className="flex gap-2">
                          <Button
                            size="xs"
                            variant="light"
                            color="#a33da1"
                            leftSection={<IconEdit size={14} />}
                            onClick={() => {
                              setEditingAccount(account);
                              openAccountDrawer();
                            }}
                          >
                            Edit
                          </Button>
                        </div>
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Tabs.Panel>

            {/* Transactions Tab */}
            <Tabs.Panel value="transactions" className="pt-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Transactions</h3>
                <Button 
                  leftSection={<IconPlus size={16} />}
                  color="#a33da1"
                  onClick={() => openTransactionDrawer()}
                  size="sm"
                >
                  Add Transaction
                </Button>
              </div>

              {/* Transaction Filters */}
              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <TextInput
                  placeholder="Search transactions..."
                  leftSection={<IconSearch size={16} />}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1"
                />
                <Select
                  placeholder="Filter by status"
                  data={[
                    { value: "all", label: "All Statuses" },
                    { value: "Cleared", label: "Cleared" },
                    { value: "Pending", label: "Pending" },
                    { value: "Reconciled", label: "Reconciled" },
                  ]}
                  value={statusFilter}
                  onChange={(value) => setStatusFilter(value || "all")}
                  className="w-48"
                />
                <Select
                  placeholder="Filter by account"
                  data={[
                    { value: "all", label: "All Accounts" },
                    ...bankAccounts.map(acc => ({ value: acc.id, label: acc.accountName }))
                  ]}
                  value={accountFilter}
                  onChange={(value) => setAccountFilter(value || "all")}
                  className="w-64"
                />
              </div>

              <Table>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Date</Table.Th>
                    <Table.Th>Account</Table.Th>
                    <Table.Th>Description</Table.Th>
                    <Table.Th>Reference</Table.Th>
                    <Table.Th>Amount</Table.Th>
                    <Table.Th>Balance</Table.Th>
                    <Table.Th>Status</Table.Th>
                    <Table.Th>Actions</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {filteredTransactions.map((transaction) => {
                    const account = getAccountById(transaction.accountId);
                    return (
                      <Table.Tr key={transaction.id}>
                        <Table.Td>{new Date(transaction.date).toLocaleDateString()}</Table.Td>
                        <Table.Td>{account?.accountName}</Table.Td>
                        <Table.Td>
                          <div>
                            <div className="font-medium">{transaction.description}</div>
                            <div className="text-sm text-gray-500">{transaction.payee}</div>
                          </div>
                        </Table.Td>
                        <Table.Td>{transaction.reference}</Table.Td>
                        <Table.Td>
                          <span className={transaction.transactionType === "Credit" ? "text-green-600" : "text-red-600"}>
                            {transaction.transactionType === "Credit" ? "+" : "-"}
                            {formatCurrency(Math.abs(transaction.amount), account?.currency)}
                          </span>
                        </Table.Td>
                        <Table.Td>{formatCurrency(transaction.runningBalance, account?.currency)}</Table.Td>
                        <Table.Td>
                          <div className="space-y-1">
                            <Badge color={getStatusColor(transaction.status)} variant="light" size="sm">
                              {transaction.status}
                            </Badge>
                            {transaction.reconciliationStatus && (
                              <Badge color={getStatusColor(transaction.reconciliationStatus)} variant="outline" size="xs">
                                {transaction.reconciliationStatus}
                              </Badge>
                            )}
                          </div>
                        </Table.Td>
                        <Table.Td>
                          <div className="flex gap-2">
                            <Button
                              size="xs"
                              variant="light"
                              color="#a33da1"
                              leftSection={<IconEdit size={14} />}
                              onClick={() => {
                                setEditingTransaction(transaction);
                                openTransactionDrawer();
                              }}
                            >
                              Edit
                            </Button>
                          </div>
                        </Table.Td>
                      </Table.Tr>
                    );
                  })}
                </Table.Tbody>
              </Table>
            </Tabs.Panel>

            {/* Reconciliation Tab */}
            <Tabs.Panel value="reconciliation" className="pt-6">
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Bank Reconciliation</h3>
                  <Button leftSection={<IconCheck size={16} />} color="#a33da1">
                    Start Reconciliation
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-green-900">Matched Transactions</p>
                        <p className="text-2xl font-bold text-green-700">
                          {transactions.filter(t => t.reconciliationStatus === "Matched").length}
                        </p>
                      </div>
                      <IconCheck className="text-green-600" size={32} />
                    </div>
                  </div>
                  <div className="bg-yellow-50 rounded-xl p-4 border-l-4 border-yellow-500" style={{ borderRadius: '10px' }}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-yellow-900">Unmatched Transactions</p>
                        <p className="text-2xl font-bold text-yellow-700">{unmatchedTransactions}</p>
                      </div>
                      <IconX className="text-yellow-600" size={32} />
                    </div>
                  </div>
                  <div className="bg-red-50 rounded-xl p-4 border-l-4 border-red-500" style={{ borderRadius: '10px' }}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-red-900">Disputed Transactions</p>
                        <p className="text-2xl font-bold text-red-700">
                          {transactions.filter(t => t.reconciliationStatus === "Disputed").length}
                        </p>
                      </div>
                      <IconX className="text-red-600" size={32} />
                    </div>
                  </div>
                </div>

                <Paper p="md" shadow="sm" style={{ borderRadius: '10px' }}>
                  <h4 className="font-semibold mb-4">Unmatched Transactions</h4>
                  <Table>
                    <Table.Thead>
                      <Table.Tr>
                        <Table.Th>Date</Table.Th>
                        <Table.Th>Description</Table.Th>
                        <Table.Th>Amount</Table.Th>
                        <Table.Th>Status</Table.Th>
                        <Table.Th>Actions</Table.Th>
                      </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                      {transactions
                        .filter(t => t.reconciliationStatus === "Unmatched")
                        .map((transaction) => {
                          const account = getAccountById(transaction.accountId);
                          return (
                            <Table.Tr key={transaction.id}>
                              <Table.Td>{new Date(transaction.date).toLocaleDateString()}</Table.Td>
                              <Table.Td>{transaction.description}</Table.Td>
                              <Table.Td>
                                <span className={transaction.transactionType === "Credit" ? "text-green-600" : "text-red-600"}>
                                  {transaction.transactionType === "Credit" ? "+" : "-"}
                                  {formatCurrency(Math.abs(transaction.amount), account?.currency)}
                                </span>
                              </Table.Td>
                              <Table.Td>
                                <Badge color="yellow" variant="light">
                                  {transaction.reconciliationStatus}
                                </Badge>
                              </Table.Td>
                              <Table.Td>
                                <div className="flex gap-2">
                                  <Button size="xs" variant="light" color="green">
                                    Match
                                  </Button>
                                  <Button size="xs" variant="light" color="red">
                                    Dispute
                                  </Button>
                                </div>
                              </Table.Td>
                            </Table.Tr>
                          );
                        })}
                    </Table.Tbody>
                  </Table>
                </Paper>
              </div>
            </Tabs.Panel>
          </Tabs>
        </Paper>

        {/* Add/Edit Account Drawer */}
        <Drawer
          opened={accountDrawerOpened}
          onClose={() => {
            closeAccountDrawer();
            setEditingAccount(null);
            setNewAccount({
              accountName: "",
              accountNumber: "",
              bankName: "",
              accountType: "Checking",
              currency: "KES",
              currentBalance: 0,
              availableBalance: 0,
              status: "Active",
              description: ""
            });
          }}
          title={editingAccount ? "Edit Bank Account" : "Add New Bank Account"}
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
              value={editingAccount ? editingAccount.accountName : newAccount.accountName}
              onChange={(e) => editingAccount 
                ? setEditingAccount({...editingAccount, accountName: e.target.value})
                : setNewAccount({...newAccount, accountName: e.target.value})
              }
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <TextInput
                label="Account Number"
                placeholder="Enter account number"
                value={editingAccount ? editingAccount.accountNumber : newAccount.accountNumber}
                onChange={(e) => editingAccount 
                  ? setEditingAccount({...editingAccount, accountNumber: e.target.value})
                  : setNewAccount({...newAccount, accountNumber: e.target.value})
                }
                required
              />
              <TextInput
                label="Bank Name"
                placeholder="Enter bank name"
                value={editingAccount ? editingAccount.bankName : newAccount.bankName}
                onChange={(e) => editingAccount 
                  ? setEditingAccount({...editingAccount, bankName: e.target.value})
                  : setNewAccount({...newAccount, bankName: e.target.value})
                }
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Select
                label="Account Type"
                data={[
                  { value: "Checking", label: "Checking" },
                  { value: "Savings", label: "Savings" },
                  { value: "Credit", label: "Credit" },
                  { value: "Petty Cash", label: "Petty Cash" }
                ]}
                value={editingAccount ? editingAccount.accountType : newAccount.accountType}
                onChange={(value) => editingAccount 
                  ? setEditingAccount({...editingAccount, accountType: value as BankAccount['accountType']})
                  : setNewAccount({...newAccount, accountType: value as BankAccount['accountType']})
                }
              />
              <Select
                label="Currency"
                data={[
                  { value: "KES", label: "KES - Kenyan Shilling" },
                  { value: "USD", label: "USD - US Dollar" },
                  { value: "EUR", label: "EUR - Euro" },
                  { value: "GBP", label: "GBP - British Pound" }
                ]}
                value={editingAccount ? editingAccount.currency : newAccount.currency}
                onChange={(value) => editingAccount 
                  ? setEditingAccount({...editingAccount, currency: value || "KES"})
                  : setNewAccount({...newAccount, currency: value || "KES"})
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <TextInput
                label="Current Balance"
                placeholder="0"
                type="number"
                value={editingAccount ? editingAccount.currentBalance : newAccount.currentBalance}
                onChange={(e) => editingAccount 
                  ? setEditingAccount({...editingAccount, currentBalance: Number(e.target.value)})
                  : setNewAccount({...newAccount, currentBalance: Number(e.target.value)})
                }
              />
              <TextInput
                label="Available Balance"
                placeholder="0"
                type="number"
                value={editingAccount ? editingAccount.availableBalance : newAccount.availableBalance}
                onChange={(e) => editingAccount 
                  ? setEditingAccount({...editingAccount, availableBalance: Number(e.target.value)})
                  : setNewAccount({...newAccount, availableBalance: Number(e.target.value)})
                }
              />
            </div>
            <Select
              label="Status"
              data={[
                { value: "Active", label: "Active" },
                { value: "Inactive", label: "Inactive" },
                { value: "Frozen", label: "Frozen" }
              ]}
              value={editingAccount ? editingAccount.status : newAccount.status}
              onChange={(value) => editingAccount 
                ? setEditingAccount({...editingAccount, status: value as BankAccount['status']})
                : setNewAccount({...newAccount, status: value as BankAccount['status']})
              }
            />
            <Textarea
              label="Description"
              placeholder="Enter account description..."
              value={editingAccount ? editingAccount.description : newAccount.description}
              onChange={(e) => editingAccount 
                ? setEditingAccount({...editingAccount, description: e.target.value})
                : setNewAccount({...newAccount, description: e.target.value})
              }
              rows={3}
            />
          </div>
          <div className="flex justify-end gap-2 mt-6">
            <Button variant="outline" color="#ff6900" onClick={() => closeAccountDrawer()}>
              Cancel
            </Button>
            <Button color="#a33da1" onClick={() => {
              if (editingAccount) {
                setBankAccounts(bankAccounts.map(a => a.id === editingAccount.id ? editingAccount : a));
              } else {
                const account: BankAccount = {
                  ...newAccount as BankAccount,
                  id: `ACC${String(bankAccounts.length + 1).padStart(3, '0')}`
                };
                setBankAccounts([...bankAccounts, account]);
              }
              closeAccountDrawer();
              setEditingAccount(null);
            }}>
              {editingAccount ? "Update Account" : "Add Account"}
            </Button>
          </div>
        </Drawer>

        {/* Add/Edit Transaction Drawer */}
        <Drawer
          opened={transactionDrawerOpened}
          onClose={() => {
            closeTransactionDrawer();
            setEditingTransaction(null);
            setNewTransaction({
              date: new Date().toISOString().split('T')[0],
              accountId: "",
              transactionType: "Credit",
              category: "",
              description: "",
              reference: "",
              amount: 0,
              status: "Pending",
              payee: ""
            });
          }}
          title={editingTransaction ? "Edit Transaction" : "Add New Transaction"}
          position="right"
          size="md"
          overlayProps={{ opacity: 0.6 }}
          offset={8}
          radius="md"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <TextInput
                label="Date"
                type="date"
                value={editingTransaction ? editingTransaction.date : newTransaction.date}
                onChange={(e) => editingTransaction 
                  ? setEditingTransaction({...editingTransaction, date: e.target.value})
                  : setNewTransaction({...newTransaction, date: e.target.value})
                }
                required
              />
              <Select
                label="Account"
                placeholder="Select account"
                data={bankAccounts.map(acc => ({ value: acc.id, label: acc.accountName }))}
                value={editingTransaction ? editingTransaction.accountId : newTransaction.accountId}
                onChange={(value) => editingTransaction 
                  ? setEditingTransaction({...editingTransaction, accountId: value || ""})
                  : setNewTransaction({...newTransaction, accountId: value || ""})
                }
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Select
                label="Type"
                data={[
                  { value: "Credit", label: "Credit (Money In)" },
                  { value: "Debit", label: "Debit (Money Out)" }
                ]}
                value={editingTransaction ? editingTransaction.transactionType : newTransaction.transactionType}
                onChange={(value) => editingTransaction 
                  ? setEditingTransaction({...editingTransaction, transactionType: value as Transaction['transactionType']})
                  : setNewTransaction({...newTransaction, transactionType: value as Transaction['transactionType']})
                }
              />
              <TextInput
                label="Amount"
                placeholder="0"
                type="number"
                value={editingTransaction ? editingTransaction.amount : newTransaction.amount}
                onChange={(e) => editingTransaction 
                  ? setEditingTransaction({...editingTransaction, amount: Number(e.target.value)})
                  : setNewTransaction({...newTransaction, amount: Number(e.target.value)})
                }
                required
              />
            </div>
            <TextInput
              label="Description"
              placeholder="Enter transaction description"
              value={editingTransaction ? editingTransaction.description : newTransaction.description}
              onChange={(e) => editingTransaction 
                ? setEditingTransaction({...editingTransaction, description: e.target.value})
                : setNewTransaction({...newTransaction, description: e.target.value})
              }
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <TextInput
                label="Reference"
                placeholder="Enter reference number"
                value={editingTransaction ? editingTransaction.reference : newTransaction.reference}
                onChange={(e) => editingTransaction 
                  ? setEditingTransaction({...editingTransaction, reference: e.target.value})
                  : setNewTransaction({...newTransaction, reference: e.target.value})
                }
              />
              <TextInput
                label="Payee"
                placeholder="Enter payee name"
                value={editingTransaction ? editingTransaction.payee : newTransaction.payee}
                onChange={(e) => editingTransaction 
                  ? setEditingTransaction({...editingTransaction, payee: e.target.value})
                  : setNewTransaction({...newTransaction, payee: e.target.value})
                }
              />
            </div>
            <Select
              label="Category"
              placeholder="Select category"
              data={[
                "Sales Revenue",
                "Interest Income",
                "Other Income",
                "Office Expenses",
                "Salary Payments",
                "Utilities",
                "Marketing",
                "Professional Services",
                "Transportation",
                "Equipment",
                "Other Expenses"
              ]}
              value={editingTransaction ? editingTransaction.category : newTransaction.category}
              onChange={(value) => editingTransaction 
                ? setEditingTransaction({...editingTransaction, category: value || ""})
                : setNewTransaction({...newTransaction, category: value || ""})
              }
            />
          </div>
          <div className="flex justify-end gap-2 mt-6">
            <Button variant="outline" color="#ff6900" onClick={() => closeTransactionDrawer()}>
              Cancel
            </Button>
            <Button color="#a33da1" onClick={() => {
              if (editingTransaction) {
                setTransactions(transactions.map(t => t.id === editingTransaction.id ? editingTransaction : t));
              } else {
                const transaction: Transaction = {
                  ...newTransaction as Transaction,
                  id: `TXN${String(transactions.length + 1).padStart(3, '0')}`,
                  runningBalance: 0, // This would be calculated based on account balance
                  reconciliationStatus: "Unmatched"
                };
                setTransactions([...transactions, transaction]);
              }
              closeTransactionDrawer();
              setEditingTransaction(null);
            }}>
              {editingTransaction ? "Update Transaction" : "Add Transaction"}
            </Button>
          </div>
        </Drawer>
      </div>
    </DashboardLayout>
  );
}
