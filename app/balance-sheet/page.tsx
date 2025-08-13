"use client";

import React from "react";
import DashboardLayout from "@/components/layout/dashboard-layout";
import { 
  Button, 
  Table, 
  Paper,
  TextInput,
  Select,
  NumberInput,
  Grid,
  Divider,
  Group,
  Text
} from "@mantine/core";
import { 
  IconDownload,
  IconBuildingBank,
  IconTrendingUp,
  IconTrendingDown,
  IconCash,
  IconCurrencyDollar
} from "@tabler/icons-react";
import { useState } from "react";

interface BalanceSheetItem {
  category: string;
  subcategory: string;
  currentYear: number;
  previousYear: number;
}

export default function BalanceSheetPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("2024");

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(Math.abs(amount));
  };

  // Sample balance sheet data
  const balanceSheetData: BalanceSheetItem[] = [
    // Assets
    { category: "Current Assets", subcategory: "Cash and Cash Equivalents", currentYear: 2500000, previousYear: 2200000 },
    { category: "Current Assets", subcategory: "Accounts Receivable", currentYear: 1800000, previousYear: 1650000 },
    { category: "Current Assets", subcategory: "Inventory", currentYear: 950000, previousYear: 880000 },
    { category: "Current Assets", subcategory: "Prepaid Expenses", currentYear: 150000, previousYear: 120000 },
    
    { category: "Non-Current Assets", subcategory: "Property, Plant & Equipment", currentYear: 8500000, previousYear: 8200000 },
    { category: "Non-Current Assets", subcategory: "Intangible Assets", currentYear: 450000, previousYear: 380000 },
    { category: "Non-Current Assets", subcategory: "Long-term Investments", currentYear: 1200000, previousYear: 1000000 },
    
    // Liabilities
    { category: "Current Liabilities", subcategory: "Accounts Payable", currentYear: -850000, previousYear: -780000 },
    { category: "Current Liabilities", subcategory: "Short-term Loans", currentYear: -1200000, previousYear: -1100000 },
    { category: "Current Liabilities", subcategory: "Accrued Expenses", currentYear: -320000, previousYear: -290000 },
    
    { category: "Non-Current Liabilities", subcategory: "Long-term Debt", currentYear: -4500000, previousYear: -4200000 },
    { category: "Non-Current Liabilities", subcategory: "Deferred Tax Liability", currentYear: -180000, previousYear: -160000 },
    
    // Equity
    { category: "Equity", subcategory: "Share Capital", currentYear: 3000000, previousYear: 3000000 },
    { category: "Equity", subcategory: "Retained Earnings", currentYear: 4500000, previousYear: 4000000 },
    { category: "Equity", subcategory: "Other Comprehensive Income", currentYear: 50000, previousYear: 20000 }
  ];

  // Group data by category
  const groupedData = balanceSheetData.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, BalanceSheetItem[]>);

  // Calculate totals
  const currentAssets = balanceSheetData
    .filter(item => item.category === "Current Assets")
    .reduce((sum, item) => sum + item.currentYear, 0);
    
  const nonCurrentAssets = balanceSheetData
    .filter(item => item.category === "Non-Current Assets")
    .reduce((sum, item) => sum + item.currentYear, 0);
    
  const totalAssets = currentAssets + nonCurrentAssets;
  
  const currentLiabilities = Math.abs(balanceSheetData
    .filter(item => item.category === "Current Liabilities")
    .reduce((sum, item) => sum + item.currentYear, 0));
    
  const nonCurrentLiabilities = Math.abs(balanceSheetData
    .filter(item => item.category === "Non-Current Liabilities")
    .reduce((sum, item) => sum + item.currentYear, 0));
    
  const totalLiabilities = currentLiabilities + nonCurrentLiabilities;
  
  const totalEquity = balanceSheetData
    .filter(item => item.category === "Equity")
    .reduce((sum, item) => sum + item.currentYear, 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Balance Sheet</h1>
            <p className="text-gray-600 mt-1">Financial position statement showing assets, liabilities, and equity</p>
          </div>
          <div className="flex gap-2">
            <Select
              value={selectedPeriod}
              onChange={(value) => setSelectedPeriod(value || "2024")}
              data={[
                { value: "2024", label: "Year 2024" },
                { value: "2023", label: "Year 2023" },
                { value: "2022", label: "Year 2022" }
              ]}
              variant="filled"
            />
            <Button 
              leftSection={<IconDownload size={16} />}
              color="#a33da1"
            >
              Export PDF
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
              <IconBuildingBank className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-red-50 rounded-xl p-4 border-l-4 border-red-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-900">Total Liabilities</p>
                <p className="text-2xl font-bold text-red-700">{formatCurrency(totalLiabilities)}</p>
              </div>
              <IconTrendingDown className="text-red-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Total Equity</p>
                <p className="text-2xl font-bold text-green-700">{formatCurrency(totalEquity)}</p>
              </div>
              <IconTrendingUp className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-900">Net Worth</p>
                <p className="text-2xl font-bold text-purple-700">{formatCurrency(totalAssets - totalLiabilities)}</p>
              </div>
              <IconCurrencyDollar className="text-purple-600" size={32} />
            </div>
          </div>
        </div>

        {/* Balance Sheet */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold">Balance Sheet</h2>
            <p className="text-gray-600">As of December 31, {selectedPeriod}</p>
          </div>

          <div className="space-y-8">
            {/* Assets Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-blue-700 border-b-2 border-blue-200 pb-2">ASSETS</h3>
              
              {/* Current Assets */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-800 mb-3">Current Assets</h4>
                <Table>
                  <Table.Tbody>
                    {groupedData["Current Assets"]?.map((item, index) => (
                      <Table.Tr key={index}>
                        <Table.Td className="pl-8 text-gray-700">{item.subcategory}</Table.Td>
                        <Table.Td className="text-right font-mono">{formatCurrency(item.currentYear)}</Table.Td>
                        <Table.Td className="text-right font-mono text-gray-500">{formatCurrency(item.previousYear)}</Table.Td>
                      </Table.Tr>
                    ))}
                    <Table.Tr className="border-t-2">
                      <Table.Td className="font-semibold pl-4">Total Current Assets</Table.Td>
                      <Table.Td className="text-right font-bold font-mono">{formatCurrency(currentAssets)}</Table.Td>
                      <Table.Td className="text-right font-mono text-gray-500">
                        {formatCurrency(balanceSheetData
                          .filter(item => item.category === "Current Assets")
                          .reduce((sum, item) => sum + item.previousYear, 0))}
                      </Table.Td>
                    </Table.Tr>
                  </Table.Tbody>
                </Table>
              </div>

              {/* Non-Current Assets */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-800 mb-3">Non-Current Assets</h4>
                <Table>
                  <Table.Tbody>
                    {groupedData["Non-Current Assets"]?.map((item, index) => (
                      <Table.Tr key={index}>
                        <Table.Td className="pl-8 text-gray-700">{item.subcategory}</Table.Td>
                        <Table.Td className="text-right font-mono">{formatCurrency(item.currentYear)}</Table.Td>
                        <Table.Td className="text-right font-mono text-gray-500">{formatCurrency(item.previousYear)}</Table.Td>
                      </Table.Tr>
                    ))}
                    <Table.Tr className="border-t-2">
                      <Table.Td className="font-semibold pl-4">Total Non-Current Assets</Table.Td>
                      <Table.Td className="text-right font-bold font-mono">{formatCurrency(nonCurrentAssets)}</Table.Td>
                      <Table.Td className="text-right font-mono text-gray-500">
                        {formatCurrency(balanceSheetData
                          .filter(item => item.category === "Non-Current Assets")
                          .reduce((sum, item) => sum + item.previousYear, 0))}
                      </Table.Td>
                    </Table.Tr>
                  </Table.Tbody>
                </Table>
              </div>

              {/* Total Assets */}
              <div className="bg-blue-50 p-3 rounded-lg">
                <Table>
                  <Table.Tbody>
                    <Table.Tr>
                      <Table.Td className="font-bold text-blue-800">TOTAL ASSETS</Table.Td>
                      <Table.Td className="text-right font-bold text-blue-800 font-mono text-lg">{formatCurrency(totalAssets)}</Table.Td>
                      <Table.Td className="text-right font-mono text-gray-600">
                        {formatCurrency(balanceSheetData
                          .filter(item => item.category === "Current Assets" || item.category === "Non-Current Assets")
                          .reduce((sum, item) => sum + item.previousYear, 0))}
                      </Table.Td>
                    </Table.Tr>
                  </Table.Tbody>
                </Table>
              </div>
            </div>

            {/* Liabilities Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-red-700 border-b-2 border-red-200 pb-2">LIABILITIES</h3>
              
              {/* Current Liabilities */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-800 mb-3">Current Liabilities</h4>
                <Table>
                  <Table.Tbody>
                    {groupedData["Current Liabilities"]?.map((item, index) => (
                      <Table.Tr key={index}>
                        <Table.Td className="pl-8 text-gray-700">{item.subcategory}</Table.Td>
                        <Table.Td className="text-right font-mono">{formatCurrency(item.currentYear)}</Table.Td>
                        <Table.Td className="text-right font-mono text-gray-500">{formatCurrency(item.previousYear)}</Table.Td>
                      </Table.Tr>
                    ))}
                    <Table.Tr className="border-t-2">
                      <Table.Td className="font-semibold pl-4">Total Current Liabilities</Table.Td>
                      <Table.Td className="text-right font-bold font-mono">{formatCurrency(currentLiabilities)}</Table.Td>
                      <Table.Td className="text-right font-mono text-gray-500">
                        {formatCurrency(Math.abs(balanceSheetData
                          .filter(item => item.category === "Current Liabilities")
                          .reduce((sum, item) => sum + item.previousYear, 0)))}
                      </Table.Td>
                    </Table.Tr>
                  </Table.Tbody>
                </Table>
              </div>

              {/* Non-Current Liabilities */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-800 mb-3">Non-Current Liabilities</h4>
                <Table>
                  <Table.Tbody>
                    {groupedData["Non-Current Liabilities"]?.map((item, index) => (
                      <Table.Tr key={index}>
                        <Table.Td className="pl-8 text-gray-700">{item.subcategory}</Table.Td>
                        <Table.Td className="text-right font-mono">{formatCurrency(item.currentYear)}</Table.Td>
                        <Table.Td className="text-right font-mono text-gray-500">{formatCurrency(item.previousYear)}</Table.Td>
                      </Table.Tr>
                    ))}
                    <Table.Tr className="border-t-2">
                      <Table.Td className="font-semibold pl-4">Total Non-Current Liabilities</Table.Td>
                      <Table.Td className="text-right font-bold font-mono">{formatCurrency(nonCurrentLiabilities)}</Table.Td>
                      <Table.Td className="text-right font-mono text-gray-500">
                        {formatCurrency(Math.abs(balanceSheetData
                          .filter(item => item.category === "Non-Current Liabilities")
                          .reduce((sum, item) => sum + item.previousYear, 0)))}
                      </Table.Td>
                    </Table.Tr>
                  </Table.Tbody>
                </Table>
              </div>

              {/* Total Liabilities */}
              <div className="bg-red-50 p-3 rounded-lg">
                <Table>
                  <Table.Tbody>
                    <Table.Tr>
                      <Table.Td className="font-bold text-red-800">TOTAL LIABILITIES</Table.Td>
                      <Table.Td className="text-right font-bold text-red-800 font-mono text-lg">{formatCurrency(totalLiabilities)}</Table.Td>
                      <Table.Td className="text-right font-mono text-gray-600">
                        {formatCurrency(Math.abs(balanceSheetData
                          .filter(item => item.category === "Current Liabilities" || item.category === "Non-Current Liabilities")
                          .reduce((sum, item) => sum + item.previousYear, 0)))}
                      </Table.Td>
                    </Table.Tr>
                  </Table.Tbody>
                </Table>
              </div>
            </div>

            {/* Equity Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-green-700 border-b-2 border-green-200 pb-2">EQUITY</h3>
              
              <div className="mb-6">
                <Table>
                  <Table.Tbody>
                    {groupedData["Equity"]?.map((item, index) => (
                      <Table.Tr key={index}>
                        <Table.Td className="pl-8 text-gray-700">{item.subcategory}</Table.Td>
                        <Table.Td className="text-right font-mono">{formatCurrency(item.currentYear)}</Table.Td>
                        <Table.Td className="text-right font-mono text-gray-500">{formatCurrency(item.previousYear)}</Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </div>

              {/* Total Equity */}
              <div className="bg-green-50 p-3 rounded-lg">
                <Table>
                  <Table.Tbody>
                    <Table.Tr>
                      <Table.Td className="font-bold text-green-800">TOTAL EQUITY</Table.Td>
                      <Table.Td className="text-right font-bold text-green-800 font-mono text-lg">{formatCurrency(totalEquity)}</Table.Td>
                      <Table.Td className="text-right font-mono text-gray-600">
                        {formatCurrency(balanceSheetData
                          .filter(item => item.category === "Equity")
                          .reduce((sum, item) => sum + item.previousYear, 0))}
                      </Table.Td>
                    </Table.Tr>
                  </Table.Tbody>
                </Table>
              </div>
            </div>

            {/* Total Liabilities and Equity */}
            <div className="bg-gray-100 p-4 rounded-lg border-2 border-gray-300">
              <Table>
                <Table.Tbody>
                  <Table.Tr>
                    <Table.Td className="font-bold text-gray-800 text-lg">TOTAL LIABILITIES AND EQUITY</Table.Td>
                    <Table.Td className="text-right font-bold text-gray-800 font-mono text-xl">{formatCurrency(totalLiabilities + totalEquity)}</Table.Td>
                    <Table.Td className="text-right font-mono text-gray-600 text-lg">
                      {formatCurrency(Math.abs(balanceSheetData
                        .filter(item => item.category === "Current Liabilities" || item.category === "Non-Current Liabilities")
                        .reduce((sum, item) => sum + item.previousYear, 0)) + 
                        balanceSheetData
                        .filter(item => item.category === "Equity")
                        .reduce((sum, item) => sum + item.previousYear, 0))}
                    </Table.Td>
                  </Table.Tr>
                </Table.Tbody>
              </Table>
            </div>
          </div>
        </Paper>
      </div>
    </DashboardLayout>
  );
}
