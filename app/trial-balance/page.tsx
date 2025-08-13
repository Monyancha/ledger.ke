"use client";

import React from "react";
import DashboardLayout from "@/components/layout/dashboard-layout";
import { Button, TextInput, Select, Table, Badge, Paper } from "@mantine/core";
import { 
  IconDownload,
  IconPrinter,
  IconFileText,
  IconCalculator,
  IconTrendingUp,
  IconCash
} from "@tabler/icons-react";
import { useState } from "react";

interface TrialBalanceItem {
  accountCode: string;
  accountName: string;
  accountType: "Asset" | "Liability" | "Equity" | "Income" | "Expense";
  debit: number;
  credit: number;
}

export default function TrialBalancePage() {
  const [dateFrom, setDateFrom] = useState("2024-01-01");
  const [dateTo, setDateTo] = useState("2024-12-31");
  const [includeZeroBalances, setIncludeZeroBalances] = useState(false);

  // Sample trial balance data
  const [trialBalanceData, setTrialBalanceData] = useState<TrialBalanceItem[]>([
    // Assets
    { accountCode: "1000", accountName: "Cash in Hand", accountType: "Asset", debit: 45000, credit: 0 },
    { accountCode: "1010", accountName: "Bank Account - KCB", accountType: "Asset", debit: 470000, credit: 0 },
    { accountCode: "1020", accountName: "Bank Account - Equity", accountType: "Asset", debit: 125000, credit: 0 },
    { accountCode: "1100", accountName: "Accounts Receivable", accountType: "Asset", debit: 375000, credit: 0 },
    { accountCode: "1200", accountName: "Inventory", accountType: "Asset", debit: 680000, credit: 0 },
    { accountCode: "1300", accountName: "Prepaid Expenses", accountType: "Asset", debit: 85000, credit: 0 },
    { accountCode: "1500", accountName: "Office Equipment", accountType: "Asset", debit: 950000, credit: 0 },
    { accountCode: "1501", accountName: "Accumulated Depreciation - Equipment", accountType: "Asset", debit: 0, credit: 125000 },
    
    // Liabilities
    { accountCode: "2000", accountName: "Accounts Payable", accountType: "Liability", debit: 0, credit: 285000 },
    { accountCode: "2100", accountName: "VAT Payable", accountType: "Liability", debit: 0, credit: 92000 },
    { accountCode: "2200", accountName: "Accrued Expenses", accountType: "Liability", debit: 0, credit: 58000 },
    { accountCode: "2500", accountName: "Bank Loan", accountType: "Liability", debit: 0, credit: 750000 },
    
    // Equity
    { accountCode: "3000", accountName: "Share Capital", accountType: "Equity", debit: 0, credit: 500000 },
    { accountCode: "3500", accountName: "Retained Earnings", accountType: "Equity", debit: 0, credit: 425000 },
    
    // Income
    { accountCode: "4000", accountName: "Sales Revenue", accountType: "Income", debit: 0, credit: 1850000 },
    { accountCode: "4100", accountName: "Service Revenue", accountType: "Income", debit: 0, credit: 650000 },
    { accountCode: "4200", accountName: "Interest Income", accountType: "Income", debit: 0, credit: 15000 },
    
    // Expenses
    { accountCode: "5000", accountName: "Cost of Goods Sold", accountType: "Expense", debit: 920000, credit: 0 },
    { accountCode: "6000", accountName: "Salaries & Wages", accountType: "Expense", debit: 850000, credit: 0 },
    { accountCode: "6100", accountName: "Rent Expense", accountType: "Expense", debit: 280000, credit: 0 },
    { accountCode: "6200", accountName: "Utilities", accountType: "Expense", debit: 95000, credit: 0 },
    { accountCode: "6300", accountName: "Office Supplies", accountType: "Expense", debit: 45000, credit: 0 },
    { accountCode: "6400", accountName: "Marketing & Advertising", accountType: "Expense", debit: 125000, credit: 0 },
    { accountCode: "6500", accountName: "Depreciation Expense", accountType: "Expense", debit: 125000, credit: 0 },
    { accountCode: "6600", accountName: "Insurance Expense", accountType: "Expense", debit: 78000, credit: 0 },
    { accountCode: "6700", accountName: "Professional Fees", accountType: "Expense", debit: 95000, credit: 0 },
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

  // Filter data based on settings
  const filteredData = trialBalanceData.filter(item => {
    if (!includeZeroBalances && item.debit === 0 && item.credit === 0) {
      return false;
    }
    return true;
  });

  // Group by account type
  const groupedData = filteredData.reduce((acc, item) => {
    if (!acc[item.accountType]) {
      acc[item.accountType] = [];
    }
    acc[item.accountType].push(item);
    return acc;
  }, {} as Record<string, TrialBalanceItem[]>);

  // Calculate totals
  const totalDebits = filteredData.reduce((sum, item) => sum + item.debit, 0);
  const totalCredits = filteredData.reduce((sum, item) => sum + item.credit, 0);
  const difference = totalDebits - totalCredits;

  // Calculate totals by account type
  const accountTypeTotals = Object.keys(groupedData).map(type => ({
    type,
    debit: groupedData[type].reduce((sum, item) => sum + item.debit, 0),
    credit: groupedData[type].reduce((sum, item) => sum + item.credit, 0)
  }));

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Trial Balance</h1>
            <p className="text-gray-600 mt-1">Summary of all account balances for verification</p>
          </div>
          <div className="flex gap-2">
            <Button 
              leftSection={<IconPrinter size={16} />}
              variant="outline"
              color="#a33da1"
            >
              Print
            </Button>
            <Button 
              leftSection={<IconDownload size={16} />}
              color="#a33da1"
            >
              Export
            </Button>
          </div>
        </div>

        {/* Filter Controls */}
        <Paper p="md" shadow="sm">
          <div className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">From Date</label>
                <TextInput
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  variant="filled"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">To Date</label>
                <TextInput
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  variant="filled"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="includeZero"
                checked={includeZeroBalances}
                onChange={(e) => setIncludeZeroBalances(e.target.checked)}
                className="rounded"
              />
              <label htmlFor="includeZero" className="text-sm text-gray-700">
                Include zero balances
              </label>
            </div>
            <Button color="#a33da1" className="ml-auto">
              Generate Report
            </Button>
          </div>
        </Paper>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Debits</p>
                <p className="text-2xl font-bold text-blue-700">{formatCurrency(totalDebits)}</p>
              </div>
              <IconTrendingUp className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Total Credits</p>
                <p className="text-2xl font-bold text-green-700">{formatCurrency(totalCredits)}</p>
              </div>
              <IconCash className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">Difference</p>
                <p className={`text-2xl font-bold ${difference === 0 ? 'text-green-700' : 'text-red-700'}`}>
                  {formatCurrency(Math.abs(difference))}
                </p>
              </div>
              <IconCalculator className="text-orange-600" size={32} />
            </div>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-900">Status</p>
                <p className={`text-xl font-bold ${difference === 0 ? 'text-green-700' : 'text-red-700'}`}>
                  {difference === 0 ? 'Balanced' : 'Out of Balance'}
                </p>
              </div>
              <IconFileText className="text-purple-600" size={32} />
            </div>
          </div>
        </div>

        {/* Trial Balance Report */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          <div className="mb-6 text-center">
            <h2 className="text-xl font-bold">Ledger.ke Accounting</h2>
            <h3 className="text-lg font-semibold">Trial Balance</h3>
            <p className="text-gray-600">
              Period: {new Date(dateFrom).toLocaleDateString()} to {new Date(dateTo).toLocaleDateString()}
            </p>
          </div>

          <Table>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Account Code</Table.Th>
                <Table.Th>Account Name</Table.Th>
                <Table.Th>Type</Table.Th>
                <Table.Th className="text-right">Debit (KES)</Table.Th>
                <Table.Th className="text-right">Credit (KES)</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {Object.keys(groupedData).map(accountType => (
                <React.Fragment key={accountType}>
                  <Table.Tr className="bg-gray-50">
                    <Table.Td colSpan={3} className="font-bold text-gray-800">
                      {accountType.toUpperCase()}
                    </Table.Td>
                    <Table.Td className="text-right font-bold">
                      {formatCurrency(accountTypeTotals.find(t => t.type === accountType)?.debit || 0)}
                    </Table.Td>
                    <Table.Td className="text-right font-bold">
                      {formatCurrency(accountTypeTotals.find(t => t.type === accountType)?.credit || 0)}
                    </Table.Td>
                  </Table.Tr>
                  {groupedData[accountType].map((item) => (
                    <Table.Tr key={item.accountCode}>
                      <Table.Td className="font-mono pl-6">{item.accountCode}</Table.Td>
                      <Table.Td className="pl-6">{item.accountName}</Table.Td>
                      <Table.Td>
                        <Badge color={getAccountTypeColor(item.accountType)} variant="light" size="sm">
                          {item.accountType}
                        </Badge>
                      </Table.Td>
                      <Table.Td className="text-right font-mono">
                        {item.debit > 0 ? formatCurrency(item.debit) : "-"}
                      </Table.Td>
                      <Table.Td className="text-right font-mono">
                        {item.credit > 0 ? formatCurrency(item.credit) : "-"}
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </React.Fragment>
              ))}
              
              {/* Totals Row */}
              <Table.Tr className="border-t-2 border-gray-300 bg-gray-100">
                <Table.Td colSpan={3} className="font-bold text-lg">
                  TOTAL
                </Table.Td>
                <Table.Td className="text-right font-bold text-lg font-mono">
                  {formatCurrency(totalDebits)}
                </Table.Td>
                <Table.Td className="text-right font-bold text-lg font-mono">
                  {formatCurrency(totalCredits)}
                </Table.Td>
              </Table.Tr>
              
              {/* Difference Row */}
              {difference !== 0 && (
                <Table.Tr className="bg-red-50">
                  <Table.Td colSpan={3} className="font-bold text-red-800">
                    DIFFERENCE (OUT OF BALANCE)
                  </Table.Td>
                  <Table.Td className="text-right font-bold text-red-800 font-mono">
                    {difference > 0 ? formatCurrency(difference) : "-"}
                  </Table.Td>
                  <Table.Td className="text-right font-bold text-red-800 font-mono">
                    {difference < 0 ? formatCurrency(Math.abs(difference)) : "-"}
                  </Table.Td>
                </Table.Tr>
              )}
            </Table.Tbody>
          </Table>

          {/* Balance Verification */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-semibold">Balance Verification</h4>
                <p className="text-sm text-gray-600">
                  {difference === 0 
                    ? "Trial balance is in balance. Debits equal credits." 
                    : `Trial balance is out of balance by ${formatCurrency(Math.abs(difference))}.`
                  }
                </p>
              </div>
              <div className={`px-4 py-2 rounded-full text-sm font-medium ${
                difference === 0 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {difference === 0 ? 'BALANCED' : 'OUT OF BALANCE'}
              </div>
            </div>
          </div>
        </Paper>
      </div>
    </DashboardLayout>
  );
}
