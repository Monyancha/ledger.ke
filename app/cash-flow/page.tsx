"use client";

import React from "react";
import DashboardLayout from "@/components/layout/dashboard-layout";
import { 
  Button, 
  Table, 
  Paper,
  Select,
  Group,
  Text,
  Divider
} from "@mantine/core";
import { 
  IconDownload,
  IconCash,
  IconTrendingUp,
  IconTrendingDown,
  IconBuildingBank,
  IconCurrencyDollar
} from "@tabler/icons-react";
import { useState } from "react";

interface CashFlowItem {
  category: "Operating" | "Investing" | "Financing";
  subcategory: string;
  amount: number;
  previousYear: number;
}

export default function CashFlowPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("2024");

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(Math.abs(amount));
  };

  // Sample cash flow data
  const cashFlowData: CashFlowItem[] = [
    // Operating Activities
    { category: "Operating", subcategory: "Net Income", amount: 2500000, previousYear: 2200000 },
    { category: "Operating", subcategory: "Depreciation & Amortization", amount: 450000, previousYear: 420000 },
    { category: "Operating", subcategory: "Changes in Accounts Receivable", amount: -150000, previousYear: -100000 },
    { category: "Operating", subcategory: "Changes in Inventory", amount: -70000, previousYear: -50000 },
    { category: "Operating", subcategory: "Changes in Accounts Payable", amount: 70000, previousYear: 80000 },
    { category: "Operating", subcategory: "Changes in Accrued Expenses", amount: 30000, previousYear: 25000 },
    { category: "Operating", subcategory: "Other Operating Activities", amount: 20000, previousYear: 15000 },
    
    // Investing Activities
    { category: "Investing", subcategory: "Purchase of Property, Plant & Equipment", amount: -800000, previousYear: -600000 },
    { category: "Investing", subcategory: "Purchase of Investments", amount: -200000, previousYear: -150000 },
    { category: "Investing", subcategory: "Sale of Assets", amount: 50000, previousYear: 30000 },
    { category: "Investing", subcategory: "Other Investing Activities", amount: -25000, previousYear: -20000 },
    
    // Financing Activities
    { category: "Financing", subcategory: "Proceeds from Long-term Debt", amount: 300000, previousYear: 500000 },
    { category: "Financing", subcategory: "Repayment of Long-term Debt", amount: -200000, previousYear: -150000 },
    { category: "Financing", subcategory: "Proceeds from Short-term Borrowings", amount: 100000, previousYear: 80000 },
    { category: "Financing", subcategory: "Repayment of Short-term Borrowings", amount: -50000, previousYear: -40000 },
    { category: "Financing", subcategory: "Dividends Paid", amount: -400000, previousYear: -350000 },
    { category: "Financing", subcategory: "Other Financing Activities", amount: -30000, previousYear: -25000 }
  ];

  // Calculate totals by category
  const operatingCashFlow = cashFlowData
    .filter(item => item.category === "Operating")
    .reduce((sum, item) => sum + item.amount, 0);
    
  const investingCashFlow = cashFlowData
    .filter(item => item.category === "Investing")
    .reduce((sum, item) => sum + item.amount, 0);
    
  const financingCashFlow = cashFlowData
    .filter(item => item.category === "Financing")
    .reduce((sum, item) => sum + item.amount, 0);
    
  const netCashFlow = operatingCashFlow + investingCashFlow + financingCashFlow;
  
  // Previous year totals
  const prevOperatingCashFlow = cashFlowData
    .filter(item => item.category === "Operating")
    .reduce((sum, item) => sum + item.previousYear, 0);
    
  const prevInvestingCashFlow = cashFlowData
    .filter(item => item.category === "Investing")
    .reduce((sum, item) => sum + item.previousYear, 0);
    
  const prevFinancingCashFlow = cashFlowData
    .filter(item => item.category === "Financing")
    .reduce((sum, item) => sum + item.previousYear, 0);
    
  const prevNetCashFlow = prevOperatingCashFlow + prevInvestingCashFlow + prevFinancingCashFlow;

  // Opening and closing cash
  const openingCash = 1500000; // Sample opening cash
  const closingCash = openingCash + netCashFlow;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Cash Flow Statement</h1>
            <p className="text-gray-600 mt-1">Track cash inflows and outflows across operating, investing, and financing activities</p>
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
          <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Operating Cash Flow</p>
                <p className="text-2xl font-bold text-green-700">{formatCurrency(operatingCashFlow)}</p>
              </div>
              <IconCash className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Investing Cash Flow</p>
                <p className="text-2xl font-bold text-blue-700">{investingCashFlow < 0 ? '-' : ''}{formatCurrency(investingCashFlow)}</p>
              </div>
              <IconBuildingBank className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-900">Financing Cash Flow</p>
                <p className="text-2xl font-bold text-purple-700">{financingCashFlow < 0 ? '-' : ''}{formatCurrency(financingCashFlow)}</p>
              </div>
              <IconCurrencyDollar className="text-purple-600" size={32} />
            </div>
          </div>
          <div className={`rounded-xl p-4 border-l-4 ${netCashFlow >= 0 ? 'bg-green-50 border-green-500' : 'bg-red-50 border-red-500'}`} style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium ${netCashFlow >= 0 ? 'text-green-900' : 'text-red-900'}`}>Net Cash Flow</p>
                <p className={`text-2xl font-bold ${netCashFlow >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                  {netCashFlow < 0 ? '-' : ''}{formatCurrency(netCashFlow)}
                </p>
              </div>
              {netCashFlow >= 0 ? 
                <IconTrendingUp className="text-green-600" size={32} /> : 
                <IconTrendingDown className="text-red-600" size={32} />
              }
            </div>
          </div>
        </div>

        {/* Cash Flow Statement */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold">Cash Flow Statement</h2>
            <p className="text-gray-600">For the Year Ended December 31, {selectedPeriod}</p>
          </div>

          <div className="space-y-8">
            {/* Cash Flows from Operating Activities */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-green-700 border-b-2 border-green-200 pb-2">
                CASH FLOWS FROM OPERATING ACTIVITIES
              </h3>
              
              <Table>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Description</Table.Th>
                    <Table.Th className="text-right">{selectedPeriod}</Table.Th>
                    <Table.Th className="text-right">{parseInt(selectedPeriod) - 1}</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {cashFlowData
                    .filter(item => item.category === "Operating")
                    .map((item, index) => (
                      <Table.Tr key={index}>
                        <Table.Td className="pl-4">{item.subcategory}</Table.Td>
                        <Table.Td className="text-right font-mono">
                          {item.amount < 0 ? `(${formatCurrency(item.amount)})` : formatCurrency(item.amount)}
                        </Table.Td>
                        <Table.Td className="text-right font-mono text-gray-500">
                          {item.previousYear < 0 ? `(${formatCurrency(item.previousYear)})` : formatCurrency(item.previousYear)}
                        </Table.Td>
                      </Table.Tr>
                    ))}
                  <Table.Tr className="border-t-2 bg-green-50">
                    <Table.Td className="font-bold text-green-800">Net Cash from Operating Activities</Table.Td>
                    <Table.Td className="text-right font-bold text-green-800 font-mono">
                      {operatingCashFlow < 0 ? `(${formatCurrency(operatingCashFlow)})` : formatCurrency(operatingCashFlow)}
                    </Table.Td>
                    <Table.Td className="text-right font-mono text-gray-600">
                      {prevOperatingCashFlow < 0 ? `(${formatCurrency(prevOperatingCashFlow)})` : formatCurrency(prevOperatingCashFlow)}
                    </Table.Td>
                  </Table.Tr>
                </Table.Tbody>
              </Table>
            </div>

            {/* Cash Flows from Investing Activities */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-blue-700 border-b-2 border-blue-200 pb-2">
                CASH FLOWS FROM INVESTING ACTIVITIES
              </h3>
              
              <Table>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Description</Table.Th>
                    <Table.Th className="text-right">{selectedPeriod}</Table.Th>
                    <Table.Th className="text-right">{parseInt(selectedPeriod) - 1}</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {cashFlowData
                    .filter(item => item.category === "Investing")
                    .map((item, index) => (
                      <Table.Tr key={index}>
                        <Table.Td className="pl-4">{item.subcategory}</Table.Td>
                        <Table.Td className="text-right font-mono">
                          {item.amount < 0 ? `(${formatCurrency(item.amount)})` : formatCurrency(item.amount)}
                        </Table.Td>
                        <Table.Td className="text-right font-mono text-gray-500">
                          {item.previousYear < 0 ? `(${formatCurrency(item.previousYear)})` : formatCurrency(item.previousYear)}
                        </Table.Td>
                      </Table.Tr>
                    ))}
                  <Table.Tr className="border-t-2 bg-blue-50">
                    <Table.Td className="font-bold text-blue-800">Net Cash from Investing Activities</Table.Td>
                    <Table.Td className="text-right font-bold text-blue-800 font-mono">
                      {investingCashFlow < 0 ? `(${formatCurrency(investingCashFlow)})` : formatCurrency(investingCashFlow)}
                    </Table.Td>
                    <Table.Td className="text-right font-mono text-gray-600">
                      {prevInvestingCashFlow < 0 ? `(${formatCurrency(prevInvestingCashFlow)})` : formatCurrency(prevInvestingCashFlow)}
                    </Table.Td>
                  </Table.Tr>
                </Table.Tbody>
              </Table>
            </div>

            {/* Cash Flows from Financing Activities */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-purple-700 border-b-2 border-purple-200 pb-2">
                CASH FLOWS FROM FINANCING ACTIVITIES
              </h3>
              
              <Table>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Description</Table.Th>
                    <Table.Th className="text-right">{selectedPeriod}</Table.Th>
                    <Table.Th className="text-right">{parseInt(selectedPeriod) - 1}</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {cashFlowData
                    .filter(item => item.category === "Financing")
                    .map((item, index) => (
                      <Table.Tr key={index}>
                        <Table.Td className="pl-4">{item.subcategory}</Table.Td>
                        <Table.Td className="text-right font-mono">
                          {item.amount < 0 ? `(${formatCurrency(item.amount)})` : formatCurrency(item.amount)}
                        </Table.Td>
                        <Table.Td className="text-right font-mono text-gray-500">
                          {item.previousYear < 0 ? `(${formatCurrency(item.previousYear)})` : formatCurrency(item.previousYear)}
                        </Table.Td>
                      </Table.Tr>
                    ))}
                  <Table.Tr className="border-t-2 bg-purple-50">
                    <Table.Td className="font-bold text-purple-800">Net Cash from Financing Activities</Table.Td>
                    <Table.Td className="text-right font-bold text-purple-800 font-mono">
                      {financingCashFlow < 0 ? `(${formatCurrency(financingCashFlow)})` : formatCurrency(financingCashFlow)}
                    </Table.Td>
                    <Table.Td className="text-right font-mono text-gray-600">
                      {prevFinancingCashFlow < 0 ? `(${formatCurrency(prevFinancingCashFlow)})` : formatCurrency(prevFinancingCashFlow)}
                    </Table.Td>
                  </Table.Tr>
                </Table.Tbody>
              </Table>
            </div>

            {/* Net Change in Cash */}
            <div className="space-y-4">
              <Divider />
              
              <Table>
                <Table.Tbody>
                  <Table.Tr className="bg-gray-50">
                    <Table.Td className="font-bold text-gray-800">Net Change in Cash and Cash Equivalents</Table.Td>
                    <Table.Td className="text-right font-bold text-gray-800 font-mono">
                      {netCashFlow < 0 ? `(${formatCurrency(netCashFlow)})` : formatCurrency(netCashFlow)}
                    </Table.Td>
                    <Table.Td className="text-right font-mono text-gray-600">
                      {prevNetCashFlow < 0 ? `(${formatCurrency(prevNetCashFlow)})` : formatCurrency(prevNetCashFlow)}
                    </Table.Td>
                  </Table.Tr>
                  <Table.Tr>
                    <Table.Td className="font-medium">Cash and Cash Equivalents at Beginning of Year</Table.Td>
                    <Table.Td className="text-right font-mono">{formatCurrency(openingCash)}</Table.Td>
                    <Table.Td className="text-right font-mono text-gray-500">{formatCurrency(openingCash - prevNetCashFlow)}</Table.Td>
                  </Table.Tr>
                  <Table.Tr className="border-t-2 bg-gray-100">
                    <Table.Td className="font-bold text-gray-800 text-lg">Cash and Cash Equivalents at End of Year</Table.Td>
                    <Table.Td className="text-right font-bold text-gray-800 font-mono text-lg">
                      {formatCurrency(closingCash)}
                    </Table.Td>
                    <Table.Td className="text-right font-mono text-gray-600 text-lg">
                      {formatCurrency(openingCash)}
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
