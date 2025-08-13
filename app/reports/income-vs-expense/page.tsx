"use client"

import { useState, useEffect } from "react"
import { 
  Paper, 
  Button, 
  Select, 
  Grid,
  Group,
  Text,
  Card,
  Stack,
  Divider,
  TextInput,
  Progress,
  RingProgress
} from "@mantine/core"
import { 
  IconDownload,
  IconPrinter,
  IconTrendingUp,
  IconTrendingDown,
  IconCurrencyDollar,
  IconCalendarEvent,
  IconChartLine,
  IconScale,
  IconTargetArrow
} from "@tabler/icons-react"
import DashboardLayout from "../../../components/layout/dashboard-layout"

export default function IncomeVsExpensePage() {
  const [selectedPeriod, setSelectedPeriod] = useState("monthly")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [comparisonType, setComparisonType] = useState("absolute")

  // Sample comparison data
  const [comparisonData, setComparisonData] = useState({
    totalIncome: 485000,
    totalExpenses: 285000,
    netProfit: 200000,
    profitMargin: 41.2,
    previousPeriod: {
      income: 420000,
      expenses: 320000,
      netProfit: 100000,
      profitMargin: 23.8
    },
    monthlyComparison: [
      { month: "Jan", income: 42000, expenses: 28000, profit: 14000 },
      { month: "Feb", income: 38000, expenses: 26000, profit: 12000 },
      { month: "Mar", income: 45000, expenses: 24000, profit: 21000 },
      { month: "Apr", income: 52000, expenses: 22000, profit: 30000 },
      { month: "May", income: 48000, expenses: 25000, profit: 23000 },
      { month: "Jun", income: 55000, expenses: 23000, profit: 32000 },
      { month: "Jul", income: 58000, expenses: 21000, profit: 37000 },
      { month: "Aug", income: 62000, expenses: 19000, profit: 43000 },
      { month: "Sep", income: 59000, expenses: 22000, profit: 37000 },
      { month: "Oct", income: 68000, expenses: 24000, profit: 44000 },
      { month: "Nov", income: 72000, expenses: 26000, profit: 46000 },
      { month: "Dec", income: 75000, expenses: 25000, profit: 50000 }
    ],
    categoryComparison: [
      {
        category: "Operations",
        income: 285000,
        expenses: 125000,
        netContribution: 160000,
        margin: 56.1
      },
      {
        category: "Sales & Marketing",
        income: 125000,
        expenses: 83000,
        netContribution: 42000,
        margin: 33.6
      },
      {
        category: "Administration",
        income: 45000,
        expenses: 45000,
        netContribution: 0,
        margin: 0
      },
      {
        category: "Technology",
        income: 30000,
        expenses: 32000,
        netContribution: -2000,
        margin: -6.7
      }
    ]
  })

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const formatPercentage = (value) => {
    return `${value.toFixed(1)}%`
  }

  const calculateIncomeGrowth = () => {
    return ((comparisonData.totalIncome - comparisonData.previousPeriod.income) / comparisonData.previousPeriod.income) * 100
  }

  const calculateExpenseGrowth = () => {
    return ((comparisonData.totalExpenses - comparisonData.previousPeriod.expenses) / comparisonData.previousPeriod.expenses) * 100
  }

  const calculateProfitGrowth = () => {
    return ((comparisonData.netProfit - comparisonData.previousPeriod.netProfit) / comparisonData.previousPeriod.netProfit) * 100
  }

  const getFinancialHealth = () => {
    if (comparisonData.profitMargin > 20) return { status: "Excellent", color: "green" }
    if (comparisonData.profitMargin > 10) return { status: "Good", color: "blue" }
    if (comparisonData.profitMargin > 0) return { status: "Fair", color: "orange" }
    return { status: "Poor", color: "red" }
  }

  const ringData = [
    {
      value: (comparisonData.totalIncome / (comparisonData.totalIncome + comparisonData.totalExpenses)) * 100,
      color: "#22c55e",
      tooltip: `Income: ${formatCurrency(comparisonData.totalIncome)}`
    },
    {
      value: (comparisonData.totalExpenses / (comparisonData.totalIncome + comparisonData.totalExpenses)) * 100,
      color: "#ef4444",
      tooltip: `Expenses: ${formatCurrency(comparisonData.totalExpenses)}`
    }
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Income vs Expense Analysis</h1>
            <p className="text-gray-600">Comprehensive financial performance comparison and profitability analysis</p>
          </div>
        <Group>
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
        </Group>
      </div>

      {/* Filters */}
      <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
        <Grid>
          <Grid.Col span={12} md={3}>
            <Select
              label="Report Period"
              value={selectedPeriod}
              onChange={setSelectedPeriod}
              data={[
                { value: "monthly", label: "Monthly" },
                { value: "quarterly", label: "Quarterly" },
                { value: "yearly", label: "Yearly" },
                { value: "custom", label: "Custom Range" }
              ]}
            />
          </Grid.Col>
          <Grid.Col span={6} md={2}>
            <TextInput
              type="date"
              variant="filled"
              label="Start Date"
              placeholder="From date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              leftSection={<IconCalendarEvent size={16} />}
            />
          </Grid.Col>
          <Grid.Col span={6} md={2}>
            <TextInput
              type="date"
              variant="filled"
              label="End Date"
              placeholder="To date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              leftSection={<IconCalendarEvent size={16} />}
            />
          </Grid.Col>
          <Grid.Col span={6} md={3}>
            <Select
              label="Comparison Type"
              value={comparisonType}
              onChange={setComparisonType}
              data={[
                { value: "absolute", label: "Absolute Values" },
                { value: "percentage", label: "Percentage Analysis" },
                { value: "variance", label: "Variance Analysis" },
                { value: "trend", label: "Trend Analysis" }
              ]}
            />
          </Grid.Col>
          <Grid.Col span={6} md={2}>
            <div className="flex items-end h-full">
              <Button fullWidth color="#a33da1">
                Generate Report
              </Button>
            </div>
          </Grid.Col>
        </Grid>
      </Paper>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <Text size="sm" weight={500} color="dimmed">Net Profit</Text>
              <Text size="xl" weight={700} color="green">
                {formatCurrency(comparisonData.netProfit)}
              </Text>
              <Text size="xs" color="green">
                +{formatPercentage(calculateProfitGrowth())} vs last period
              </Text>
            </div>
            <IconCurrencyDollar className="text-green-600" size={32} />
          </div>
        </Card>
        <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <Text size="sm" weight={500} color="dimmed">Profit Margin</Text>
              <Text size="xl" weight={700}>{formatPercentage(comparisonData.profitMargin)}</Text>
              <Text size="xs" color={getFinancialHealth().color}>
                {getFinancialHealth().status}
              </Text>
            </div>
            <IconTargetArrow className="text-blue-600" size={32} />
          </div>
        </Card>
        <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <Text size="sm" weight={500} color="dimmed">Income Growth</Text>
              <Text size="xl" weight={700} color="green">
                {formatPercentage(calculateIncomeGrowth())}
              </Text>
              <Text size="xs" color="green">
                vs previous period
              </Text>
            </div>
            <IconTrendingUp className="text-green-600" size={32} />
          </div>
        </Card>
        <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <Text size="sm" weight={500} color="dimmed">Expense Control</Text>
              <Text size="xl" weight={700} color={calculateExpenseGrowth() < 0 ? "green" : "red"}>
                {formatPercentage(Math.abs(calculateExpenseGrowth()))}
              </Text>
              <Text size="xs" color={calculateExpenseGrowth() < 0 ? "green" : "red"}>
                {calculateExpenseGrowth() < 0 ? "Reduced" : "Increased"}
              </Text>
            </div>
            <IconTrendingDown className={calculateExpenseGrowth() < 0 ? "text-green-600" : "text-red-600"} size={32} />
          </div>
        </Card>
      </div>

      {/* Main Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Detailed Breakdown */}
        <div className="lg:col-span-2">
          <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
            <Text size="lg" weight={600} mb="md">Financial Breakdown</Text>
            <Stack gap="lg">
              {/* Income vs Expenses */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <Text weight={600}>Total Income</Text>
                  <Text weight={700} color="green">{formatCurrency(comparisonData.totalIncome)}</Text>
                </div>
                <Progress value={100} color="green" size="lg" radius="xl" />
                <Text size="xs" color="green" mt={4}>
                  +{formatPercentage(calculateIncomeGrowth())} from previous period
                </Text>
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <Text weight={600}>Total Expenses</Text>
                  <Text weight={700} color="red">{formatCurrency(comparisonData.totalExpenses)}</Text>
                </div>
                <Progress 
                  value={(comparisonData.totalExpenses / comparisonData.totalIncome) * 100} 
                  color="red" 
                  size="lg" 
                  radius="xl" 
                />
                <Text size="xs" color="red" mt={4}>
                  {calculateExpenseGrowth() > 0 ? "+" : ""}{formatPercentage(calculateExpenseGrowth())} from previous period
                </Text>
              </div>

              <Divider />

              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <Text weight={600} color="green">Net Profit</Text>
                  <Text size="xl" weight={700} color="green">
                    {formatCurrency(comparisonData.netProfit)}
                  </Text>
                </div>
                <Text size="sm" color="green">
                  Profit Margin: {formatPercentage(comparisonData.profitMargin)}
                </Text>
              </div>
            </Stack>
          </Paper>
        </div>

        {/* Visual Distribution */}
        <div>
          <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
            <Text size="lg" weight={600} mb="md">Income vs Expense Ratio</Text>
            <div className="flex justify-center mb-4">
              <RingProgress
                size={180}
                thickness={16}
                sections={ringData}
                label={
                  <div className="text-center">
                    <Text size="xs" color="dimmed">Profit Margin</Text>
                    <Text weight={700} size="lg" color="green">
                      {formatPercentage(comparisonData.profitMargin)}
                    </Text>
                  </div>
                }
              />
            </div>
            <Stack gap="xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <Text size="sm">Income</Text>
                </div>
                <Text size="sm" weight={600}>
                  {((comparisonData.totalIncome / (comparisonData.totalIncome + comparisonData.totalExpenses)) * 100).toFixed(1)}%
                </Text>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <Text size="sm">Expenses</Text>
                </div>
                <Text size="sm" weight={600}>
                  {((comparisonData.totalExpenses / (comparisonData.totalIncome + comparisonData.totalExpenses)) * 100).toFixed(1)}%
                </Text>
              </div>
            </Stack>
          </Paper>
        </div>
      </div>

      {/* Monthly Trend Analysis */}
      <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
        <Text size="lg" weight={600} mb="md">Monthly Income vs Expense Trend</Text>
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4">
          {comparisonData.monthlyComparison.map((month, index) => (
            <Card key={index} padding="sm" radius="md" className="text-center bg-gray-50">
              <Text size="xs" color="dimmed" mb={2}>{month.month}</Text>
              <div className="space-y-1 mb-2">
                <div className="flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-green-500 mr-1"></div>
                  <Text size="xs" weight={600}>
                    {(month.income / 1000).toFixed(0)}K
                  </Text>
                </div>
                <div className="flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-red-500 mr-1"></div>
                  <Text size="xs" weight={600}>
                    {(month.expenses / 1000).toFixed(0)}K
                  </Text>
                </div>
              </div>
              <Text 
                size="xs" 
                weight={700} 
                color={month.profit > 0 ? "green" : "red"}
              >
                {month.profit > 0 ? "+" : ""}{(month.profit / 1000).toFixed(0)}K
              </Text>
              <Progress 
                value={(month.profit / Math.max(...comparisonData.monthlyComparison.map(m => m.profit))) * 100}
                size="xs"
                color={month.profit > 0 ? "green" : "red"}
                mt={4}
              />
            </Card>
          ))}
        </div>
      </Paper>

      {/* Category Performance */}
      <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
        <Text size="lg" weight={600} mb="md">Performance by Category</Text>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {comparisonData.categoryComparison.map((category, index) => (
            <Card key={index} padding="md" radius="md" className="bg-gray-50">
              <Text weight={600} mb={8}>{category.category}</Text>
              <Stack gap="xs">
                <div className="flex justify-between">
                  <Text size="sm" color="green">Income:</Text>
                  <Text size="sm" weight={600} color="green">
                    {formatCurrency(category.income)}
                  </Text>
                </div>
                <div className="flex justify-between">
                  <Text size="sm" color="red">Expenses:</Text>
                  <Text size="sm" weight={600} color="red">
                    {formatCurrency(category.expenses)}
                  </Text>
                </div>
                <Divider size="xs" />
                <div className="flex justify-between">
                  <Text size="sm" weight={600}>Net:</Text>
                  <Text 
                    size="sm" 
                    weight={700} 
                    color={category.netContribution >= 0 ? "green" : "red"}
                  >
                    {formatCurrency(category.netContribution)}
                  </Text>
                </div>
                <Text 
                  size="xs" 
                  color={category.margin >= 0 ? "green" : "red"}
                  className="text-center"
                >
                  {formatPercentage(category.margin)} margin
                </Text>
              </Stack>
            </Card>
          ))}
        </div>
      </Paper>

      {/* Executive Summary */}
      <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
        <Text size="lg" weight={600} mb="md">Executive Summary & Insights</Text>
        <Grid>
          <Grid.Col span={12} md={6}>
            <Stack gap="xs">
              <Text>
                <strong>Financial Performance:</strong> Generated a net profit of {formatCurrency(comparisonData.netProfit)} 
                with a healthy profit margin of {formatPercentage(comparisonData.profitMargin)}.
              </Text>
              <Text>
                <strong>Growth Trajectory:</strong> Income increased by {formatPercentage(calculateIncomeGrowth())} 
                while expenses {calculateExpenseGrowth() < 0 ? "decreased" : "increased"} by {formatPercentage(Math.abs(calculateExpenseGrowth()))}.
              </Text>
              <Text>
                <strong>Efficiency:</strong> The expense-to-income ratio of {formatPercentage((comparisonData.totalExpenses / comparisonData.totalIncome) * 100)} 
                demonstrates {comparisonData.profitMargin > 20 ? "excellent" : comparisonData.profitMargin > 10 ? "good" : "adequate"} cost control.
              </Text>
            </Stack>
          </Grid.Col>
          <Grid.Col span={12} md={6}>
            <div className={`p-4 rounded-lg ${getFinancialHealth().color === "green" ? "bg-green-50" : getFinancialHealth().color === "blue" ? "bg-blue-50" : "bg-orange-50"}`}>
              <Text weight={600} color={getFinancialHealth().color} mb={8}>
                Financial Health: {getFinancialHealth().status}
              </Text>
              <Stack gap="xs">
                <Text size="sm">• Strong profit margins indicate healthy operations</Text>
                <Text size="sm">• Income growth outpacing expense growth</Text>
                <Text size="sm">• Operations category showing highest profitability</Text>
                <Text size="sm">• Consistent monthly profit generation</Text>
              </Stack>
            </div>
          </Grid.Col>
        </Grid>
      </Paper>
    </div>
    </DashboardLayout>
  )
}
