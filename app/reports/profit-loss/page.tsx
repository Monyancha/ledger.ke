"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import ChartWrapper from "@/components/charts/chart-wrapper";
import { Button, Select, Paper, Table, Tabs, TextInput } from "@mantine/core";
import { 
  IconDownload, 
  IconPrinter,
  IconCalendar,
  IconChartPie,
  IconTrendingUp,
  IconFileAnalytics
} from "@tabler/icons-react";
import { useState } from "react";

export default function FinancialReports() {
  const [selectedPeriod, setSelectedPeriod] = useState("2024");
  const [startDate, setStartDate] = useState("2024-01-01");
  const [endDate, setEndDate] = useState("2024-12-31");

  // Sample financial data
  const profitLossData = [
    { category: "Revenue", subcategory: "Sales Revenue", amount: 2850000, percentage: 85.5 },
    { category: "Revenue", subcategory: "Service Revenue", amount: 485000, percentage: 14.5 },
    { category: "Cost of Sales", subcategory: "Cost of Goods Sold", amount: -1200000, percentage: 100 },
    { category: "Operating Expenses", subcategory: "Salaries & Wages", amount: -850000, percentage: 51.5 },
    { category: "Operating Expenses", subcategory: "Rent Expense", amount: -280000, percentage: 17.0 },
    { category: "Operating Expenses", subcategory: "Utilities", amount: -125000, percentage: 7.6 },
    { category: "Operating Expenses", subcategory: "Marketing", amount: -180000, percentage: 10.9 },
    { category: "Operating Expenses", subcategory: "Insurance", amount: -90000, percentage: 5.5 },
    { category: "Operating Expenses", subcategory: "Depreciation", amount: -125000, percentage: 7.6 },
  ];

  const balanceSheetData = [
    // Assets
    { category: "Current Assets", account: "Cash in Hand", amount: 250000 },
    { category: "Current Assets", account: "Bank Account - KCB", amount: 1500000 },
    { category: "Current Assets", account: "Bank Account - Equity", amount: 850000 },
    { category: "Current Assets", account: "Accounts Receivable", amount: 1250000 },
    { category: "Current Assets", account: "Inventory", amount: 450000 },
    { category: "Fixed Assets", account: "Office Equipment", amount: 750000 },
    { category: "Fixed Assets", account: "Vehicles", amount: 2500000 },
    { category: "Fixed Assets", account: "Accumulated Depreciation", amount: -500000 },
    
    // Liabilities
    { category: "Current Liabilities", account: "Accounts Payable", amount: 780000 },
    { category: "Current Liabilities", account: "VAT Payable", amount: 125000 },
    { category: "Current Liabilities", account: "Accrued Expenses", amount: 95000 },
    { category: "Long Term Liabilities", account: "Long Term Loan", amount: 3500000 },
    
    // Equity
    { category: "Equity", account: "Share Capital", amount: 5000000 },
    { category: "Equity", account: "Retained Earnings", amount: 1200000 },
  ];

  const cashFlowData = [
    { category: "Operating Activities", item: "Net Income", amount: 985000 },
    { category: "Operating Activities", item: "Depreciation", amount: 125000 },
    { category: "Operating Activities", item: "Changes in Accounts Receivable", amount: -150000 },
    { category: "Operating Activities", item: "Changes in Accounts Payable", amount: 80000 },
    { category: "Operating Activities", item: "Changes in Inventory", amount: -75000 },
    
    { category: "Investing Activities", item: "Purchase of Equipment", amount: -350000 },
    { category: "Investing Activities", item: "Sale of Assets", amount: 125000 },
    
    { category: "Financing Activities", item: "Loan Repayment", amount: -200000 },
    { category: "Financing Activities", item: "Dividend Payments", amount: -150000 },
  ];

  // Chart data for visual representations
  const revenueExpenseChart = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: "Revenue",
        data: [285000, 312000, 298000, 345000, 367000, 398000, 402000, 385000, 415000, 442000, 428000, 465000],
        borderColor: "#10b981",
        backgroundColor: "rgba(16, 185, 129, 0.1)",
        fill: true,
      },
      {
        label: "Expenses",
        data: [165000, 178000, 172000, 189000, 195000, 208000, 212000, 201000, 225000, 238000, 231000, 248000],
        borderColor: "#ef4444",
        backgroundColor: "rgba(239, 68, 68, 0.1)",
        fill: true,
      },
    ],
  };

  const assetBreakdownChart = {
    labels: ['Current Assets', 'Fixed Assets', 'Other Assets'],
    datasets: [
      {
        data: [4300000, 2750000, 200000],
        backgroundColor: ["#3b82f6", "#10b981", "#f59e0b"],
        borderWidth: 0,
      },
    ],
  };

  const expenseBreakdownChart = {
    labels: ['Salaries', 'Rent', 'Marketing', 'Utilities', 'Insurance', 'Other'],
    datasets: [
      {
        data: [850000, 280000, 180000, 125000, 90000, 125000],
        backgroundColor: [
          "#3b82f6",
          "#ef4444", 
          "#f59e0b",
          "#10b981",
          "#8b5cf6",
          "#6b7280"
        ],
        borderWidth: 0,
      },
    ],
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(Math.abs(amount));
  };

  const calculateTotals = (data: any[], category: string) => {
    return data
      .filter(item => item.category === category)
      .reduce((sum, item) => sum + Math.abs(item.amount), 0);
  };

  const ProfitLossStatement = () => {
    const totalRevenue = profitLossData
      .filter(item => item.category === "Revenue")
      .reduce((sum, item) => sum + item.amount, 0);

    const costOfSales = Math.abs(profitLossData
      .filter(item => item.category === "Cost of Sales")
      .reduce((sum, item) => sum + item.amount, 0));

    const operatingExpenses = Math.abs(profitLossData
      .filter(item => item.category === "Operating Expenses")
      .reduce((sum, item) => sum + item.amount, 0));

    const grossProfit = totalRevenue - costOfSales;
    const netIncome = grossProfit - operatingExpenses;

    return (
      <div className="space-y-6">
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Account</Table.Th>
              <Table.Th className="text-right">Amount</Table.Th>
              <Table.Th className="text-right">%</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {/* Revenue Section */}
            <Table.Tr className="bg-green-50">
              <Table.Td className="font-bold">REVENUE</Table.Td>
              <Table.Td className="text-right font-bold">{formatCurrency(totalRevenue)}</Table.Td>
              <Table.Td className="text-right font-bold">100.0%</Table.Td>
            </Table.Tr>
            {profitLossData
              .filter(item => item.category === "Revenue")
              .map((item, index) => (
                <Table.Tr key={index}>
                  <Table.Td className="pl-8">{item.subcategory}</Table.Td>
                  <Table.Td className="text-right">{formatCurrency(item.amount)}</Table.Td>
                  <Table.Td className="text-right">{item.percentage.toFixed(1)}%</Table.Td>
                </Table.Tr>
              ))}
            
            {/* Cost of Sales */}
            <Table.Tr className="bg-red-50">
              <Table.Td className="font-bold">COST OF SALES</Table.Td>
              <Table.Td className="text-right font-bold">({formatCurrency(costOfSales)})</Table.Td>
              <Table.Td className="text-right font-bold">{((costOfSales / totalRevenue) * 100).toFixed(1)}%</Table.Td>
            </Table.Tr>
            {profitLossData
              .filter(item => item.category === "Cost of Sales")
              .map((item, index) => (
                <Table.Tr key={index}>
                  <Table.Td className="pl-8">{item.subcategory}</Table.Td>
                  <Table.Td className="text-right">({formatCurrency(Math.abs(item.amount))})</Table.Td>
                  <Table.Td className="text-right">{item.percentage.toFixed(1)}%</Table.Td>
                </Table.Tr>
              ))}

            {/* Gross Profit */}
            <Table.Tr className="bg-blue-50 border-t-2">
              <Table.Td className="font-bold">GROSS PROFIT</Table.Td>
              <Table.Td className="text-right font-bold">{formatCurrency(grossProfit)}</Table.Td>
              <Table.Td className="text-right font-bold">{((grossProfit / totalRevenue) * 100).toFixed(1)}%</Table.Td>
            </Table.Tr>

            {/* Operating Expenses */}
            <Table.Tr className="bg-orange-50">
              <Table.Td className="font-bold">OPERATING EXPENSES</Table.Td>
              <Table.Td className="text-right font-bold">({formatCurrency(operatingExpenses)})</Table.Td>
              <Table.Td className="text-right font-bold">{((operatingExpenses / totalRevenue) * 100).toFixed(1)}%</Table.Td>
            </Table.Tr>
            {profitLossData
              .filter(item => item.category === "Operating Expenses")
              .map((item, index) => (
                <Table.Tr key={index}>
                  <Table.Td className="pl-8">{item.subcategory}</Table.Td>
                  <Table.Td className="text-right">({formatCurrency(Math.abs(item.amount))})</Table.Td>
                  <Table.Td className="text-right">{item.percentage.toFixed(1)}%</Table.Td>
                </Table.Tr>
              ))}

            {/* Net Income */}
            <Table.Tr className="bg-green-100 border-t-2">
              <Table.Td className="font-bold text-lg">NET INCOME</Table.Td>
              <Table.Td className="text-right font-bold text-lg">{formatCurrency(netIncome)}</Table.Td>
              <Table.Td className="text-right font-bold text-lg">{((netIncome / totalRevenue) * 100).toFixed(1)}%</Table.Td>
            </Table.Tr>
          </Table.Tbody>
        </Table>
      </div>
    );
  };

  const BalanceSheet = () => {
    const currentAssets = balanceSheetData
      .filter(item => item.category === "Current Assets")
      .reduce((sum, item) => sum + item.amount, 0);

    const fixedAssets = balanceSheetData
      .filter(item => item.category === "Fixed Assets")
      .reduce((sum, item) => sum + item.amount, 0);

    const totalAssets = currentAssets + fixedAssets;

    const currentLiabilities = balanceSheetData
      .filter(item => item.category === "Current Liabilities")
      .reduce((sum, item) => sum + item.amount, 0);

    const longTermLiabilities = balanceSheetData
      .filter(item => item.category === "Long Term Liabilities")
      .reduce((sum, item) => sum + item.amount, 0);

    const totalLiabilities = currentLiabilities + longTermLiabilities;

    const totalEquity = balanceSheetData
      .filter(item => item.category === "Equity")
      .reduce((sum, item) => sum + item.amount, 0);

    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Assets */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-blue-600">ASSETS</h3>
          <Table>
            <Table.Tbody>
              <Table.Tr className="bg-blue-50">
                <Table.Td className="font-bold">Current Assets</Table.Td>
                <Table.Td className="text-right font-bold">{formatCurrency(currentAssets)}</Table.Td>
              </Table.Tr>
              {balanceSheetData
                .filter(item => item.category === "Current Assets")
                .map((item, index) => (
                  <Table.Tr key={index}>
                    <Table.Td className="pl-6">{item.account}</Table.Td>
                    <Table.Td className="text-right">{formatCurrency(item.amount)}</Table.Td>
                  </Table.Tr>
                ))}
              
              <Table.Tr className="bg-blue-50">
                <Table.Td className="font-bold">Fixed Assets</Table.Td>
                <Table.Td className="text-right font-bold">{formatCurrency(fixedAssets)}</Table.Td>
              </Table.Tr>
              {balanceSheetData
                .filter(item => item.category === "Fixed Assets")
                .map((item, index) => (
                  <Table.Tr key={index}>
                    <Table.Td className="pl-6">{item.account}</Table.Td>
                    <Table.Td className="text-right">
                      {item.amount < 0 ? `(${formatCurrency(Math.abs(item.amount))})` : formatCurrency(item.amount)}
                    </Table.Td>
                  </Table.Tr>
                ))}

              <Table.Tr className="bg-blue-100 border-t-2">
                <Table.Td className="font-bold text-lg">TOTAL ASSETS</Table.Td>
                <Table.Td className="text-right font-bold text-lg">{formatCurrency(totalAssets)}</Table.Td>
              </Table.Tr>
            </Table.Tbody>
          </Table>
        </div>

        {/* Liabilities & Equity */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-red-600">LIABILITIES & EQUITY</h3>
          <Table>
            <Table.Tbody>
              <Table.Tr className="bg-red-50">
                <Table.Td className="font-bold">Current Liabilities</Table.Td>
                <Table.Td className="text-right font-bold">{formatCurrency(currentLiabilities)}</Table.Td>
              </Table.Tr>
              {balanceSheetData
                .filter(item => item.category === "Current Liabilities")
                .map((item, index) => (
                  <Table.Tr key={index}>
                    <Table.Td className="pl-6">{item.account}</Table.Td>
                    <Table.Td className="text-right">{formatCurrency(item.amount)}</Table.Td>
                  </Table.Tr>
                ))}
              
              <Table.Tr className="bg-red-50">
                <Table.Td className="font-bold">Long Term Liabilities</Table.Td>
                <Table.Td className="text-right font-bold">{formatCurrency(longTermLiabilities)}</Table.Td>
              </Table.Tr>
              {balanceSheetData
                .filter(item => item.category === "Long Term Liabilities")
                .map((item, index) => (
                  <Table.Tr key={index}>
                    <Table.Td className="pl-6">{item.account}</Table.Td>
                    <Table.Td className="text-right">{formatCurrency(item.amount)}</Table.Td>
                  </Table.Tr>
                ))}

              <Table.Tr className="bg-purple-50">
                <Table.Td className="font-bold">Equity</Table.Td>
                <Table.Td className="text-right font-bold">{formatCurrency(totalEquity)}</Table.Td>
              </Table.Tr>
              {balanceSheetData
                .filter(item => item.category === "Equity")
                .map((item, index) => (
                  <Table.Tr key={index}>
                    <Table.Td className="pl-6">{item.account}</Table.Td>
                    <Table.Td className="text-right">{formatCurrency(item.amount)}</Table.Td>
                  </Table.Tr>
                ))}

              <Table.Tr className="bg-red-100 border-t-2">
                <Table.Td className="font-bold text-lg">TOTAL LIABILITIES & EQUITY</Table.Td>
                <Table.Td className="text-right font-bold text-lg">{formatCurrency(totalLiabilities + totalEquity)}</Table.Td>
              </Table.Tr>
            </Table.Tbody>
          </Table>
        </div>
      </div>
    );
  };

  const CashFlowStatement = () => {
    const operatingCashFlow = cashFlowData
      .filter(item => item.category === "Operating Activities")
      .reduce((sum, item) => sum + item.amount, 0);

    const investingCashFlow = cashFlowData
      .filter(item => item.category === "Investing Activities")
      .reduce((sum, item) => sum + item.amount, 0);

    const financingCashFlow = cashFlowData
      .filter(item => item.category === "Financing Activities")
      .reduce((sum, item) => sum + item.amount, 0);

    const netCashFlow = operatingCashFlow + investingCashFlow + financingCashFlow;

    return (
      <Table>
        <Table.Tbody>
          {/* Operating Activities */}
          <Table.Tr className="bg-blue-50">
            <Table.Td className="font-bold">CASH FLOWS FROM OPERATING ACTIVITIES</Table.Td>
            <Table.Td className="text-right font-bold">{formatCurrency(operatingCashFlow)}</Table.Td>
          </Table.Tr>
          {cashFlowData
            .filter(item => item.category === "Operating Activities")
            .map((item, index) => (
              <Table.Tr key={index}>
                <Table.Td className="pl-8">{item.item}</Table.Td>
                <Table.Td className="text-right">
                  {item.amount < 0 ? `(${formatCurrency(Math.abs(item.amount))})` : formatCurrency(item.amount)}
                </Table.Td>
              </Table.Tr>
            ))}

          {/* Investing Activities */}
          <Table.Tr className="bg-green-50">
            <Table.Td className="font-bold">CASH FLOWS FROM INVESTING ACTIVITIES</Table.Td>
            <Table.Td className="text-right font-bold">
              {investingCashFlow < 0 ? `(${formatCurrency(Math.abs(investingCashFlow))})` : formatCurrency(investingCashFlow)}
            </Table.Td>
          </Table.Tr>
          {cashFlowData
            .filter(item => item.category === "Investing Activities")
            .map((item, index) => (
              <Table.Tr key={index}>
                <Table.Td className="pl-8">{item.item}</Table.Td>
                <Table.Td className="text-right">
                  {item.amount < 0 ? `(${formatCurrency(Math.abs(item.amount))})` : formatCurrency(item.amount)}
                </Table.Td>
              </Table.Tr>
            ))}

          {/* Financing Activities */}
          <Table.Tr className="bg-purple-50">
            <Table.Td className="font-bold">CASH FLOWS FROM FINANCING ACTIVITIES</Table.Td>
            <Table.Td className="text-right font-bold">
              {financingCashFlow < 0 ? `(${formatCurrency(Math.abs(financingCashFlow))})` : formatCurrency(financingCashFlow)}
            </Table.Td>
          </Table.Tr>
          {cashFlowData
            .filter(item => item.category === "Financing Activities")
            .map((item, index) => (
              <Table.Tr key={index}>
                <Table.Td className="pl-8">{item.item}</Table.Td>
                <Table.Td className="text-right">
                  {item.amount < 0 ? `(${formatCurrency(Math.abs(item.amount))})` : formatCurrency(item.amount)}
                </Table.Td>
              </Table.Tr>
            ))}

          {/* Net Cash Flow */}
          <Table.Tr className="bg-yellow-100 border-t-2">
            <Table.Td className="font-bold text-lg">NET CHANGE IN CASH</Table.Td>
            <Table.Td className="text-right font-bold text-lg">
              {netCashFlow < 0 ? `(${formatCurrency(Math.abs(netCashFlow))})` : formatCurrency(netCashFlow)}
            </Table.Td>
          </Table.Tr>
        </Table.Tbody>
      </Table>
    );
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Financial Reports</h1>
            <p className="text-gray-600 mt-1">Comprehensive financial statements and analysis</p>
          </div>
          <div className="flex gap-2">
            <Button leftSection={<IconDownload size={16} />} variant="outline" color="#a33da1">
              Export PDF
            </Button>
            <Button leftSection={<IconPrinter size={16} />} variant="outline" color="#a33da1">
              Print
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Paper p="md" shadow="sm">
          <div className="flex flex-col sm:flex-row gap-4">
            <Select
              label="Reporting Period"
              placeholder="Select period"
              data={[
                { value: "2024", label: "Year 2024" },
                { value: "2023", label: "Year 2023" },
                { value: "Q4-2024", label: "Q4 2024" },
                { value: "Q3-2024", label: "Q3 2024" },
                { value: "custom", label: "Custom Range" },
              ]}
              value={selectedPeriod}
              onChange={(value) => setSelectedPeriod(value || "2024")}
              className="sm:w-48"
            />
            <TextInput
              label="Start Date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="sm:w-48"
            />
            <TextInput
              label="End Date"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="sm:w-48"
            />
          </div>
        </Paper>

        {/* Financial Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Total Revenue</p>
                <p className="text-2xl font-bold text-green-700">KES 3.3M</p>
              </div>
              <IconTrendingUp className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Net Income</p>
                <p className="text-2xl font-bold text-blue-700">KES 985K</p>
              </div>
              <IconChartPie className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-900">Total Assets</p>
                <p className="text-2xl font-bold text-purple-700">KES 7.05M</p>
              </div>
              <IconFileAnalytics className="text-purple-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">Gross Margin</p>
                <p className="text-2xl font-bold text-orange-700">64.0%</p>
              </div>
              <IconCalendar className="text-orange-600" size={32} />
            </div>
          </div>
        </div>

        {/* Financial Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Paper p="md" shadow="sm" style={{ borderRadius: '10px' }}>
            <ChartWrapper 
              type="line" 
              data={revenueExpenseChart} 
              title="Revenue vs Expenses Trend" 
              height={300} 
            />
          </Paper>
          <Paper p="md" shadow="sm" style={{ borderRadius: '10px' }}>
            <ChartWrapper 
              type="doughnut" 
              data={assetBreakdownChart} 
              title="Asset Breakdown" 
              height={300} 
            />
          </Paper>
        </div>

        <Paper p="md" shadow="sm" style={{ borderRadius: '10px' }}>
          <ChartWrapper 
            type="pie" 
            data={expenseBreakdownChart} 
            title="Expense Breakdown" 
            height={400} 
          />
        </Paper>

        {/* Financial Statements Tabs */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          <Tabs defaultValue="profit-loss" color="#a33da1">
            <Tabs.List>
              <Tabs.Tab value="profit-loss">Profit & Loss Statement</Tabs.Tab>
              <Tabs.Tab value="balance-sheet">Balance Sheet</Tabs.Tab>
              <Tabs.Tab value="cash-flow">Cash Flow Statement</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="profit-loss" className="pt-6">
              <div className="mb-4">
                <h2 className="text-xl font-bold">Profit & Loss Statement</h2>
                <p className="text-gray-600">For the year ended December 31, 2024</p>
              </div>
              <ProfitLossStatement />
            </Tabs.Panel>

            <Tabs.Panel value="balance-sheet" className="pt-6">
              <div className="mb-4">
                <h2 className="text-xl font-bold">Balance Sheet</h2>
                <p className="text-gray-600">As at December 31, 2024</p>
              </div>
              <BalanceSheet />
            </Tabs.Panel>

            <Tabs.Panel value="cash-flow" className="pt-6">
              <div className="mb-4">
                <h2 className="text-xl font-bold">Cash Flow Statement</h2>
                <p className="text-gray-600">For the year ended December 31, 2024</p>
              </div>
              <CashFlowStatement />
            </Tabs.Panel>
          </Tabs>
        </Paper>
      </div>
    </DashboardLayout>
  );
}
