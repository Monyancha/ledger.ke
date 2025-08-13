"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import EnhancedStatCard from "@/components/ui/enhanced-stat-card";
import ChartWrapper from "@/components/charts/chart-wrapper";
import { 
  IconMaximize, 
  IconMinimize, 
  IconCash,
  IconReceipt,
  IconCreditCard,
  IconTrendingUp,
  IconUsers,
  IconBuilding,
  IconChartPie,
  IconCoin,
  IconBuildingBank,
  IconWallet,
  IconTarget,
  IconCalendar,
  IconEye,
  IconFileInvoice,
  IconFileDollar,
  IconArrowUpRight,
  IconArrowDownRight,
  IconDots,
  IconPlus
} from "@tabler/icons-react";
import { TextInput, Skeleton, Tooltip, ActionIcon, Button, Badge, Table, Progress, Paper } from "@mantine/core";
import {
  formatNumber,
  getDateFilterFrom,
  getDateFilterTo,
} from "@/lib/shared/data-formatters";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useSession } from "next-auth/react";

export default function AccountingDashboard() {
  const { data: session, status } = useSession();
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    d.setMonth(d.getMonth() - 1);
    return d.toISOString().slice(0, 10);
  });
  const [endDate, setEndDate] = useState(getDateFilterTo());
  const [expandedChart, setExpandedChart] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Mock accounting data - replace with real API calls
  const accountingData = {
    totalRevenue: 2850000,
    totalExpenses: 1650000,
    netProfit: 1200000,
    totalAssets: 15600000,
    totalLiabilities: 8900000,
    equity: 6700000,
    cashFlow: 850000,
    accountsReceivable: 1250000,
    accountsPayable: 780000,
    inventory: 450000,
    totalCustomers: 1245,
    totalSuppliers: 187,
    openInvoices: 47,
    overdueInvoices: 12,
    bankBalance: 3200000,
  };

  // Enhanced data for comprehensive dashboard
  const dashboardMetrics = {
    customers: 11,
    vendors: 10,
    invoices: 17,
    bills: 14,
    accounts: [
      { name: "Cash", holder: "", balance: 545.35, type: "cash" },
      { name: "EQUITY BANK", holder: "Benjamin Adams", balance: 5250.00, type: "bank" },
      { name: "COOP BANK", holder: "Evelyn Carroll", balance: 8000.00, type: "bank" },
      { name: "US BANK, NA", holder: "Earl Harper MD", balance: 5180.00, type: "bank" },
      { name: "CHARITY BANK", holder: "Deborah Hawkins", balance: 8000.00, type: "bank" },
      { name: "CABINET BANK", holder: "Pearl Reed", balance: 1125.00, type: "bank" }
    ],
    latestIncome: [
      { date: "Mar 12, 2017", customer: "Customer", amount: 7100.00 },
      { date: "Nov 18, 2025", customer: "Ida E. Mullen", amount: 5100.00 },
      { date: "Jul 24, 2025", customer: "Processing", amount: 5450.00 },
      { date: "Dec 10, 2025", customer: "Remington Hewett", amount: 5400.00 },
      { date: "Jan 8, 2025", customer: "Isaac Wong", amount: 5200.00 }
    ],
    latestExpense: [
      { date: "Dec 14, 2025", vendor: "Adrienne J Berril", amount: 5200.00 },
      { date: "Nov 18, 2025", vendor: "Eugenie A Hughes", amount: 5500.00 },
      { date: "Oct 30, 2025", vendor: "Bella McCann", amount: 5200.00 },
      { date: "Feb 27, 2025", vendor: "Anthony R Martinez", amount: 5425.00 },
      { date: "Jan 7, 2025", vendor: "Amy J Gibson", amount: 5300.00 }
    ],
    recentInvoices: [
      { id: "#INV000003", customer: "Teresa B Mathis", issueDate: "May 21, 2025", dueDate: "Jul 5, 2025", amount: 70500.00, status: "Paid" },
      { id: "#INV000025", customer: "Bentley Dean", issueDate: "May 9, 2025", dueDate: "May 10, 2025", amount: 311.00, status: "Paid" },
      { id: "#INV000024", customer: "Jasper Gardner", issueDate: "Nov 4, 2025", dueDate: "Dec 2, 2025", amount: 350.00, status: "Paid" },
      { id: "#INV000023", customer: "Ida E. Mullen", issueDate: "Sep 17, 2025", dueDate: "Sep 30, 2025", amount: 5155.95, status: "Paid" },
      { id: "#INV000032", customer: "Ida E. Mullen", issueDate: "Oct 8, 2025", dueDate: "Oct 10, 2025", amount: 5300.00, status: "Sent" }
    ],
    recentBills: [
      { id: "#BILL000011", vendor: "Adrienne J Berril", billDate: "Jul 1, 2025", dueDate: "Aug 1, 2025", amount: 717.49, status: "Paid" },
      { id: "#BILL000062", vendor: "Pearl M Poole", billDate: "Apr 23, 2025", dueDate: "May 5, 2025", amount: 354.60, status: "Draft" },
      { id: "#BILL000061", vendor: "Amy J Gibson", billDate: "Apr 29, 2025", dueDate: "Aug 28, 2025", amount: 669.30, status: "Sent" },
      { id: "#BILL000060", vendor: "Pearl M Poole", billDate: "Apr 7, 2025", dueDate: "May 10, 2025", amount: 550.00, status: "Draft" },
      { id: "#BILL000059", vendor: "Pearl M Poole", billDate: "Jun 1, 2025", dueDate: "Jul 20, 2025", amount: 1055.00, status: "Paid" }
    ],
    goals: [
      { type: "Invoice", target: "Invoice", period: "2025-01-01 to 2025-12-31", target_amount: 516762.33, achieved: 500000.00, progress: 22.41 },
      { type: "Bill", target: "Bill", period: "2025-01-01 to 2025-12-31", target_amount: 34471.34, achieved: 30000.00, progress: 18.24 },
      { type: "Revenue", target: "Revenue", period: "2024-11-30 to 2025-10-31", target_amount: 84000.00, achieved: 60000.00, progress: 8.70 },
      { type: "Payment", target: "Payment", period: "2024-11-01 to 2025-11-28", target_amount: 83500.00, achieved: 70000.00, progress: 1.67 }
    ]
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'paid': return '#10b981';
      case 'sent': return '#3b82f6';
      case 'draft': return '#6b7280';
      case 'overdue': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const profitLossData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: "Revenue",
        data: [285000, 312000, 298000, 345000, 367000, 398000, 402000, 385000, 415000, 442000, 428000, 465000],
        borderColor: "#ff6900",
        backgroundColor: "rgba(255, 105, 0, 0.1)",
        tension: 0.4,
        fill: true,
      },
      {
        label: "Expenses",
        data: [165000, 178000, 172000, 189000, 195000, 208000, 212000, 201000, 225000, 238000, 231000, 248000],
        borderColor: "#a33da1",
        backgroundColor: "rgba(163, 61, 161, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const cashFlowData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: "Cash Inflow",
        data: [125000, 138000, 142000, 135000],
        backgroundColor: "#ff6900",
        borderRadius: 8,
      },
      {
        label: "Cash Outflow",
        data: [98000, 112000, 108000, 115000],
        backgroundColor: "#a33da1",
        borderRadius: 8,
      },
    ],
  };

  const incomeExpenseData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: "Income",
        data: [285000, 312000, 298000, 345000, 367000, 398000, 402000, 385000, 415000, 442000, 428000, 465000],
        backgroundColor: "#ff6900",
        borderColor: "#ff6900",
        tension: 0.4,
      },
      {
        label: "Expense",
        data: [165000, 178000, 172000, 189000, 195000, 208000, 212000, 201000, 225000, 238000, 231000, 248000],
        backgroundColor: "#a33da1",
        borderColor: "#a33da1",
        tension: 0.4,
      },
    ],
  };

  const incomeCategoryData = {
    labels: ['Category 1', 'Category 2', 'Category 3', 'Category 4'],
    datasets: [
      {
        data: [1650000, 785000, 320000, 275000],
        backgroundColor: ["#ff6900", "#a33da1", "#10b981", "#3b82f6"],
        borderWidth: 0,
      },
    ],
  };

  const expenseCategoryData = {
    labels: ['Category A', 'Category B', 'Category C', 'Category D'],
    datasets: [
      {
        data: [850000, 280000, 125000, 180000],
        backgroundColor: ["#ff6900", "#a33da1", "#ef4444", "#f59e0b"],
        borderWidth: 0,
      },
    ],
  };

  const balanceSheetData = {
    labels: ['Assets', 'Liabilities', 'Equity'],
    datasets: [
      {
        label: "Amount (KES)",
        data: [accountingData.totalAssets, accountingData.totalLiabilities, accountingData.equity],
        backgroundColor: ["#10b981", "#ef4444", "#3b82f6"],
        borderRadius: 12,
      },
    ],
  };

  const accountsAgeingData = {
    labels: ['0-30 Days', '31-60 Days', '61-90 Days', '90+ Days'],
    datasets: [
      {
        label: "Accounts Receivable",
        data: [680000, 320000, 180000, 70000],
        backgroundColor: "#3b82f6",
        borderRadius: 8,
      },
      {
        label: "Accounts Payable", 
        data: [420000, 220000, 98000, 40000],
        backgroundColor: "#ef4444",
        borderRadius: 8,
      },
    ],
  };

  const toggleExpand = (chart) => {
    setExpandedChart(expandedChart === chart ? null : chart);
  };

  const renderChart = (key, type, data, title) => (
    <div
      className={`relative bg-white rounded-xl p-4 shadow-sm ${
        expandedChart === key ? "col-span-full" : ""
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        <Tooltip color="orange" label={expandedChart === key ? "Collapse" : "Expand"}>
          <ActionIcon color="purple" variant="subtle" onClick={() => toggleExpand(key)}>
            {expandedChart === key ? <IconMinimize size={18} /> : <IconMaximize size={18} />}
          </ActionIcon>
        </Tooltip>
      </div>
      {isLoading ? (
        <Skeleton height={350} radius="md" />
      ) : (
        <ChartWrapper type={type} data={data} height={400} />
      )}
    </div>
  );

  const renderStatCard = (title, value, change, color, subtitle, trend, icon) => (
    isLoading ? (
      <div className="bg-white rounded-xl p-4 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <Skeleton height={14} width="60%" radius="xl" />
          <div className="bg-gray-100 p-2 rounded-full">
            <Skeleton width={32} height={32} radius="xl" />
          </div>
        </div>
        <Skeleton height={24} width="80%" radius="xl" />
        <Skeleton height={14} width="50%" radius="xl" />
      </div>
    ) : (
      <EnhancedStatCard
        title={title}
        value={value}
        change={change}
        changeType="positive"
        color={color}
        subtitle={subtitle}
        trend={trend}
        icon={icon}
      />
    )
  );

  return (
    <DashboardLayout>
      <div className="space-y-8 fade-in">
        {/* Header */}
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 bg-white rounded-xl p-4 shadow-sm">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Accounting Dashboard</h1>
            <p className="text-gray-600 mt-2">Comprehensive overview of your financial performance</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex flex-col w-full">
              <label className="text-sm font-medium text-gray-700 mb-1">From:</label>
              <TextInput
                type="date"
                radius="md"
                variant="filled"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="flex flex-col w-full">
              <label className="text-sm font-medium text-gray-700 mb-1">To:</label>
              <TextInput
                type="date"
                radius="md"
                variant="filled"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
            <div className="flex flex-col justify-end">
              <Button 
                style={{ backgroundColor: '#a33da1' }}
                onClick={() => {}} 
                loading={isLoading} 
                radius="md" 
                variant="filled" 
                className="w-full"
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Summary Cards - Original KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-[#ff6900] to-[#ff8533] rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm font-medium">Customers</p>
                <p className="text-3xl font-bold">{dashboardMetrics.customers}</p>
              </div>
              <IconUsers className="text-white/80" size={32} />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-[#a33da1] to-[#c466c7] rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm font-medium">Vendors</p>
                <p className="text-3xl font-bold">{dashboardMetrics.vendors}</p>
              </div>
              <IconBuilding className="text-white/80" size={32} />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-[#ff6900] to-[#a33da1] rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm font-medium">Invoices</p>
                <p className="text-3xl font-bold">{dashboardMetrics.invoices}</p>
              </div>
              <IconFileInvoice className="text-white/80" size={32} />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-[#a33da1] to-[#ff6900] rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm font-medium">Bills</p>
                <p className="text-3xl font-bold">{dashboardMetrics.bills}</p>
              </div>
              <IconFileDollar className="text-white/80" size={32} />
            </div>
          </div>
        </div>

        {/* Financial KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {renderStatCard(
            "Total Revenue",
            `KES ${formatNumber(accountingData.totalRevenue)}`,
            "+12.5% from last month",
            "green",
            "Gross revenue",
            [65, 78, 82, 95, 88, 92],
            <IconTrendingUp size={24} />
          )}
          {renderStatCard(
            "Net Profit",
            `KES ${formatNumber(accountingData.netProfit)}`,
            "+8.2% from last month",
            "blue",
            "After all expenses",
            [45, 52, 48, 61, 55, 67],
            <IconCash size={24} />
          )}
          {renderStatCard(
            "Total Assets",
            `KES ${formatNumber(accountingData.totalAssets)}`,
            "+5.1% from last month",
            "purple",
            "Current asset value",
            [85, 88, 92, 89, 95, 98],
            <IconBuilding size={24} />
          )}
          {renderStatCard(
            "Cash Flow",
            `KES ${formatNumber(accountingData.cashFlow)}`,
            "+15.3% from last month",
            "orange",
            "Operating cash flow",
            [25, 38, 42, 55, 48, 62],
            <IconCash size={24} />
          )}
        </div>

        {/* Accounts Receivable & Payable */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {renderStatCard(
            "Accounts Receivable",
            `KES ${formatNumber(accountingData.accountsReceivable)}`,
            `${accountingData.openInvoices} open invoices`,
            "blue",
            "Outstanding receivables",
            [35, 42, 38, 51, 45, 57],
            <IconReceipt size={24} />
          )}
          {renderStatCard(
            "Accounts Payable",
            `KES ${formatNumber(accountingData.accountsPayable)}`,
            `${accountingData.overdueInvoices} overdue bills`,
            "red",
            "Outstanding payables",
            [65, 58, 62, 55, 48, 52],
            <IconCreditCard size={24} />
          )}
          {renderStatCard(
            "Bank Balance",
            `KES ${formatNumber(accountingData.bankBalance)}`,
            "Across all accounts",
            "green",
            "Available cash",
            [75, 82, 88, 85, 92, 89],
            <IconCoin size={24} />
          )}
          {renderStatCard(
            "Inventory Value",
            `KES ${formatNumber(accountingData.inventory)}`,
            "Current stock value",
            "purple",
            "Total inventory",
            [55, 48, 52, 65, 58, 72],
            <IconChartPie size={24} />
          )}
        </div>

        {/* Main Financial Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {renderChart("profitLoss", "line", profitLossData, "Profit & Loss Trends")}
          {renderChart("cashFlow", "bar", cashFlowData, "Weekly Cash Flow")}
        </div>

        {/* Additional Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {renderChart("expenseBreakdown", "doughnut", expenseCategoryData, "Expense Breakdown")}
          {renderChart("revenueSource", "pie", incomeCategoryData, "Revenue by Source")}
        </div>

        {/* Balance Sheet & Aging */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {renderChart("balanceSheet", "bar", balanceSheetData, "Balance Sheet Overview")}
          {renderChart("accountsAging", "bar", accountsAgeingData, "Accounts Aging Analysis")}
        </div>

        {/* Business Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {renderStatCard(
            "Total Customers",
            formatNumber(accountingData.totalCustomers),
            "+24 this month",
            "indigo",
            "Active customers",
            [125, 138, 142, 155, 148, 162],
            <IconUsers size={24} />
          )}
          {renderStatCard(
            "Total Suppliers",
            formatNumber(accountingData.totalSuppliers),
            "+3 this month",
            "pink",
            "Active suppliers",
            [85, 88, 92, 89, 95, 98],
            <IconBuilding size={24} />
          )}
          {renderStatCard(
            "Gross Margin",
            "42.1%",
            "+2.3% from last month",
            "orange",
            "Profit margin ratio",
            [35, 42, 38, 51, 45, 57],
            <IconChartPie size={24} />
          )}
          {renderStatCard(
            "Debt-to-Equity",
            "1.33",
            "Healthy ratio",
            "green",
            "Financial leverage",
            [1.45, 1.38, 1.42, 1.35, 1.33, 1.28],
            <IconTrendingUp size={24} />
          )}
        </div>

        {/* NEW SECTIONS FROM IMAGE */}

        {/* Account Balance Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Account Balance</h2>
            <Button 
              size="sm" 
              variant="light" 
              style={{ color: '#a33da1' }}
              leftSection={<IconEye size={16} />}
            >
              View All
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {dashboardMetrics.accounts.map((account, index) => (
              <Paper 
                key={index} 
                shadow="sm" 
                p="md" 
                radius="lg" 
                className="border border-gray-100 hover:border-[#ff6900]/30 transition-all duration-200 hover:shadow-md cursor-pointer"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-xl ${account.type === 'cash' ? 'bg-[#ff6900]/10' : 'bg-[#a33da1]/10'}`}>
                    {account.type === 'cash' ? 
                      <IconCash size={20} style={{ color: '#ff6900' }} /> : 
                      <IconBuildingBank size={20} style={{ color: '#a33da1' }} />
                    }
                  </div>
                  <ActionIcon 
                    variant="subtle" 
                    color="gray" 
                    size="sm"
                  >
                    <IconDots size={16} />
                  </ActionIcon>
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-gray-900 text-sm">{account.name}</p>
                  {account.holder && <p className="text-xs text-gray-500">{account.holder}</p>}
                </div>
                <div className="mt-3">
                  <p className="font-bold text-lg" style={{ color: account.balance >= 0 ? '#10b981' : '#ef4444' }}>
                    {formatCurrency(account.balance)}
                  </p>
                </div>
              </Paper>
            ))}
          </div>
        </div>

        {/* Latest Income & Expense */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Latest Income */}
          <Paper shadow="sm" p="lg" radius="lg" className="border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Latest Income</h2>
              <Button 
                size="sm" 
                variant="light" 
                style={{ color: '#ff6900' }}
                leftSection={<IconArrowUpRight size={16} />}
              >
                View All
              </Button>
            </div>
            <Table>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Date</Table.Th>
                  <Table.Th>Customer</Table.Th>
                  <Table.Th className="text-right">Amount Due</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {dashboardMetrics.latestIncome.map((income, index) => (
                  <Table.Tr key={index} className="hover:bg-gray-50">
                    <Table.Td>{income.date}</Table.Td>
                    <Table.Td>{income.customer}</Table.Td>
                    <Table.Td className="text-right font-semibold" style={{ color: '#10b981' }}>
                      {formatCurrency(income.amount)}
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Paper>

          {/* Latest Expense */}
          <Paper shadow="sm" p="lg" radius="lg" className="border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Latest Expense</h2>
              <Button 
                size="sm" 
                variant="light" 
                style={{ color: '#a33da1' }}
                leftSection={<IconArrowDownRight size={16} />}
              >
                View All
              </Button>
            </div>
            <Table>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Date</Table.Th>
                  <Table.Th>Latest Expense</Table.Th>
                  <Table.Th className="text-right">Amount Due</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {dashboardMetrics.latestExpense.map((expense, index) => (
                  <Table.Tr key={index} className="hover:bg-gray-50">
                    <Table.Td>{expense.date}</Table.Td>
                    <Table.Td>{expense.vendor}</Table.Td>
                    <Table.Td className="text-right font-semibold" style={{ color: '#ef4444' }}>
                      {formatCurrency(expense.amount)}
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Paper>
        </div>

        {/* Recent Invoices & Bills */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Invoices */}
          <Paper shadow="sm" p="lg" radius="lg" className="border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Invoices</h2>
              <div className="flex gap-2">
                <Badge size="sm" style={{ backgroundColor: '#10b981', color: 'white' }}>
                  Invoice Weekly Invoices
                </Badge>
                <Badge size="sm" style={{ backgroundColor: '#6b7280', color: 'white' }}>
                  Monthly Invoices
                </Badge>
              </div>
            </div>
            <Table>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Invoice</Table.Th>
                  <Table.Th>Customer</Table.Th>
                  <Table.Th>Issue Date</Table.Th>
                  <Table.Th>Due Date</Table.Th>
                  <Table.Th>Amount</Table.Th>
                  <Table.Th>Status</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {dashboardMetrics.recentInvoices.map((invoice, index) => (
                  <Table.Tr key={index} className="hover:bg-gray-50">
                    <Table.Td>
                      <span className="font-medium">{invoice.id}</span>
                    </Table.Td>
                    <Table.Td>{invoice.customer}</Table.Td>
                    <Table.Td>{invoice.issueDate}</Table.Td>
                    <Table.Td>{invoice.dueDate}</Table.Td>
                    <Table.Td>
                      <div className="text-right">
                        <span className="font-semibold">Total</span>
                        <div className="font-bold">{formatCurrency(invoice.amount)}</div>
                      </div>
                    </Table.Td>
                    <Table.Td>
                      <Badge 
                        size="sm" 
                        style={{ 
                          backgroundColor: getStatusColor(invoice.status), 
                          color: 'white' 
                        }}
                      >
                        {invoice.status}
                      </Badge>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Paper>

          {/* Recent Bills */}
          <Paper shadow="sm" p="lg" radius="lg" className="border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Bills</h2>
              <div className="flex gap-2">
                <Badge size="sm" style={{ backgroundColor: '#10b981', color: 'white' }}>
                  Bills Weekly Summary
                </Badge>
                <Badge size="sm" style={{ backgroundColor: '#6b7280', color: 'white' }}>
                  Bills Monthly Summary
                </Badge>
              </div>
            </div>
            <Table>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Bill</Table.Th>
                  <Table.Th>Vendor</Table.Th>
                  <Table.Th>Bill Date</Table.Th>
                  <Table.Th>Due Date</Table.Th>
                  <Table.Th>Amount</Table.Th>
                  <Table.Th>Status</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {dashboardMetrics.recentBills.map((bill, index) => (
                  <Table.Tr key={index} className="hover:bg-gray-50">
                    <Table.Td>
                      <span className="font-medium">{bill.id}</span>
                    </Table.Td>
                    <Table.Td>{bill.vendor}</Table.Td>
                    <Table.Td>{bill.billDate}</Table.Td>
                    <Table.Td>{bill.dueDate}</Table.Td>
                    <Table.Td>
                      <div className="text-right">
                        <span className="font-semibold">Total</span>
                        <div className="font-bold">{formatCurrency(bill.amount)}</div>
                      </div>
                    </Table.Td>
                    <Table.Td>
                      <Badge 
                        size="sm" 
                        style={{ 
                          backgroundColor: getStatusColor(bill.status), 
                          color: 'white' 
                        }}
                      >
                        {bill.status}
                      </Badge>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Paper>
        </div>

      
      </div>
    </DashboardLayout>
  );
}
