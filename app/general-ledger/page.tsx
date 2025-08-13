"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { Button, TextInput, Select, Table, Badge, Paper, Tabs } from "@mantine/core";
import { 
  IconSearch,
  IconDownload,
  IconFileText,
  IconCalculator,
  IconCash,
  IconTrendingUp
} from "@tabler/icons-react";
import { useState } from "react";

interface LedgerEntry {
  id: string;
  date: string;
  entryNumber: string;
  description: string;
  reference: string;
  debit: number;
  credit: number;
  balance: number;
}

interface AccountLedger {
  accountCode: string;
  accountName: string;
  accountType: string;
  openingBalance: number;
  currentBalance: number;
  entries: LedgerEntry[];
}

export default function GeneralLedgerPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAccount, setSelectedAccount] = useState<string>("all");
  const [dateFrom, setDateFrom] = useState("2024-01-01");
  const [dateTo, setDateTo] = useState("2024-12-31");

  // Sample ledger data
  const [accountLedgers, setAccountLedgers] = useState<AccountLedger[]>([
    {
      accountCode: "1010",
      accountName: "Bank Account - KCB",
      accountType: "Asset",
      openingBalance: 500000,
      currentBalance: 470000,
      entries: [
        {
          id: "1",
          date: "2024-01-15",
          entryNumber: "JE-2024-001",
          description: "Sales invoice payment received",
          reference: "INV-2024-001",
          debit: 580000,
          credit: 0,
          balance: 1080000
        },
        {
          id: "2",
          date: "2024-01-18",
          entryNumber: "JE-2024-002",
          description: "Office rent payment",
          reference: "BILL-2024-001",
          debit: 0,
          credit: 280000,
          balance: 800000
        },
        {
          id: "3",
          date: "2024-01-20",
          entryNumber: "JE-2024-003",
          description: "Monthly salary payments",
          reference: "SAL-2024-001",
          debit: 0,
          credit: 330000,
          balance: 470000
        }
      ]
    },
    {
      accountCode: "1100",
      accountName: "Accounts Receivable",
      accountType: "Asset",
      openingBalance: 750000,
      currentBalance: 375000,
      entries: [
        {
          id: "1",
          date: "2024-01-10",
          entryNumber: "JE-2024-005",
          description: "Sales invoice raised",
          reference: "INV-2024-002",
          debit: 205000,
          credit: 0,
          balance: 955000
        },
        {
          id: "2",
          date: "2024-01-15",
          entryNumber: "JE-2024-001",
          description: "Payment received",
          reference: "INV-2024-001",
          debit: 0,
          credit: 580000,
          balance: 375000
        }
      ]
    },
    {
      accountCode: "4000",
      accountName: "Sales Revenue",
      accountType: "Income",
      openingBalance: 0,
      currentBalance: 785000,
      entries: [
        {
          id: "1",
          date: "2024-01-10",
          entryNumber: "JE-2024-005",
          description: "Sales invoice raised",
          reference: "INV-2024-002",
          debit: 0,
          credit: 205000,
          balance: 205000
        },
        {
          id: "2",
          date: "2024-01-12",
          entryNumber: "JE-2024-006",
          description: "Cash sales",
          reference: "CASH-001",
          debit: 0,
          credit: 580000,
          balance: 785000
        }
      ]
    },
    {
      accountCode: "6100",
      accountName: "Rent Expense",
      accountType: "Expense",
      openingBalance: 0,
      currentBalance: 280000,
      entries: [
        {
          id: "1",
          date: "2024-01-18",
          entryNumber: "JE-2024-002",
          description: "Monthly office rent",
          reference: "BILL-2024-001",
          debit: 280000,
          credit: 0,
          balance: 280000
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

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case "Asset": return "blue";
      case "Liability": return "red";
      case "Equity": return "purple";
      case "Income": return "green";
      case "Expense": return "orange";
      default: return "gray";
    }
  };

  const filteredLedgers = accountLedgers.filter(ledger => {
    const matchesSearch = ledger.accountName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ledger.accountCode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAccount = selectedAccount === "all" || ledger.accountCode === selectedAccount;
    return matchesSearch && matchesAccount;
  });

  const totalAssets = accountLedgers
    .filter(l => l.accountType === "Asset")
    .reduce((sum, l) => sum + l.currentBalance, 0);

  const totalLiabilities = accountLedgers
    .filter(l => l.accountType === "Liability")
    .reduce((sum, l) => sum + l.currentBalance, 0);

  const totalIncome = accountLedgers
    .filter(l => l.accountType === "Income")
    .reduce((sum, l) => sum + l.currentBalance, 0);

  const totalExpenses = accountLedgers
    .filter(l => l.accountType === "Expense")
    .reduce((sum, l) => sum + l.currentBalance, 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">General Ledger</h1>
            <p className="text-gray-600 mt-1">View detailed account transactions and balances</p>
          </div>
          <div className="flex gap-2">
            <Button 
              leftSection={<IconDownload size={16} />}
              variant="outline"
              color="#a33da1"
            >
              Export
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Assets</p>
                <p className="text-2xl font-bold text-blue-700">{formatCurrency(totalAssets)}</p>
              </div>
              <IconCash className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-red-50 rounded-xl p-4 border-l-4 border-red-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-900">Total Liabilities</p>
                <p className="text-2xl font-bold text-red-700">{formatCurrency(totalLiabilities)}</p>
              </div>
              <IconFileText className="text-red-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Total Income</p>
                <p className="text-2xl font-bold text-green-700">{formatCurrency(totalIncome)}</p>
              </div>
              <IconTrendingUp className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">Total Expenses</p>
                <p className="text-2xl font-bold text-orange-700">{formatCurrency(totalExpenses)}</p>
              </div>
              <IconCalculator className="text-orange-600" size={32} />
            </div>
          </div>
        </div>

        {/* Filters */}
        <Paper p="md" shadow="sm" style={{ borderRadius: '10px' }}>
          <div className="flex flex-col sm:flex-row gap-4">
            <TextInput
              placeholder="Search accounts..."
              leftSection={<IconSearch size={16} />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
            <Select
              placeholder="Select account"
              data={[
                { value: "all", label: "All Accounts" },
                ...accountLedgers.map(ledger => ({ 
                  value: ledger.accountCode, 
                  label: `${ledger.accountCode} - ${ledger.accountName}` 
                }))
              ]}
              value={selectedAccount}
              onChange={(value) => setSelectedAccount(value || "all")}
              className="w-80"
            />
            <div className="flex gap-2">
              <TextInput
                label="From"
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="w-40"
              />
              <TextInput
                label="To"
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="w-40"
              />
            </div>
          </div>
        </Paper>

        {/* Ledger Content */}
        <Tabs defaultValue="summary" color="#a33da1">
          <Tabs.List>
            <Tabs.Tab value="summary">Account Summary</Tabs.Tab>
            <Tabs.Tab value="detailed">Detailed Ledger</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value="summary" className="pt-4">
            <Paper shadow="sm">
              <Table>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Account Code</Table.Th>
                    <Table.Th>Account Name</Table.Th>
                    <Table.Th>Type</Table.Th>
                    <Table.Th>Opening Balance</Table.Th>
                    <Table.Th>Current Balance</Table.Th>
                    <Table.Th>Movement</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {filteredLedgers.map((ledger) => (
                    <Table.Tr key={ledger.accountCode}>
                      <Table.Td className="font-mono font-medium">{ledger.accountCode}</Table.Td>
                      <Table.Td>{ledger.accountName}</Table.Td>
                      <Table.Td>
                        <Badge color={getAccountTypeColor(ledger.accountType)} variant="light">
                          {ledger.accountType}
                        </Badge>
                      </Table.Td>
                      <Table.Td className="font-mono">
                        {formatCurrency(ledger.openingBalance)}
                      </Table.Td>
                      <Table.Td className="font-mono font-medium">
                        {formatCurrency(ledger.currentBalance)}
                      </Table.Td>
                      <Table.Td className="font-mono">
                        <span className={ledger.currentBalance > ledger.openingBalance ? "text-green-600" : "text-red-600"}>
                          {formatCurrency(ledger.currentBalance - ledger.openingBalance)}
                        </span>
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Paper>
          </Tabs.Panel>

          <Tabs.Panel value="detailed" className="pt-4">
            <div className="space-y-6">
              {filteredLedgers.map((ledger) => (
                <Paper key={ledger.accountCode} shadow="sm" p="md" style={{ borderRadius: '10px' }}>
                  <div className="mb-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-lg font-semibold">
                          {ledger.accountCode} - {ledger.accountName}
                        </h3>
                        <Badge color={getAccountTypeColor(ledger.accountType)} variant="light" className="mt-1">
                          {ledger.accountType}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Current Balance</div>
                        <div className="text-2xl font-bold">{formatCurrency(ledger.currentBalance)}</div>
                      </div>
                    </div>
                  </div>

                  <Table>
                    <Table.Thead>
                      <Table.Tr>
                        <Table.Th>Date</Table.Th>
                        <Table.Th>Entry #</Table.Th>
                        <Table.Th>Description</Table.Th>
                        <Table.Th>Reference</Table.Th>
                        <Table.Th>Debit</Table.Th>
                        <Table.Th>Credit</Table.Th>
                        <Table.Th>Balance</Table.Th>
                      </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                      <Table.Tr className="bg-gray-50">
                        <Table.Td colSpan={6} className="font-medium">
                          Opening Balance
                        </Table.Td>
                        <Table.Td className="font-mono font-medium">
                          {formatCurrency(ledger.openingBalance)}
                        </Table.Td>
                      </Table.Tr>
                      {ledger.entries.map((entry) => (
                        <Table.Tr key={entry.id}>
                          <Table.Td>{new Date(entry.date).toLocaleDateString()}</Table.Td>
                          <Table.Td className="font-mono">{entry.entryNumber}</Table.Td>
                          <Table.Td>{entry.description}</Table.Td>
                          <Table.Td className="font-mono">{entry.reference}</Table.Td>
                          <Table.Td className="font-mono">
                            {entry.debit > 0 ? formatCurrency(entry.debit) : "-"}
                          </Table.Td>
                          <Table.Td className="font-mono">
                            {entry.credit > 0 ? formatCurrency(entry.credit) : "-"}
                          </Table.Td>
                          <Table.Td className="font-mono font-medium">
                            {formatCurrency(entry.balance)}
                          </Table.Td>
                        </Table.Tr>
                      ))}
                    </Table.Tbody>
                  </Table>
                </Paper>
              ))}
            </div>
          </Tabs.Panel>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
