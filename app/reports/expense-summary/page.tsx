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
  RingProgress,
  SimpleGrid
} from "@mantine/core"
import { 
  IconDownload,
  IconPrinter,
  IconTrendingDown,
  IconCurrencyDollar,
  IconCalendarEvent,
  IconChartPie,
  IconReceiptTax,
  IconAlertTriangle
} from "@tabler/icons-react"
import DashboardLayout from "../../../components/layout/dashboard-layout"

export default function ExpenseSummaryPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("monthly")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("")

  // Sample expense data
  const [expenseData, setExpenseData] = useState({
    totalExpenses: 285000,
    previousPeriod: 320000,
    categories: [
      {
        id: 1,
        name: "Salaries & Benefits",
        amount: 125000,
        percentage: 43.9,
        transactions: 24,
        color: "#ef4444",
        budget: 130000,
        variance: -5000
      },
      {
        id: 2,
        name: "Office Expenses",
        amount: 45000,
        percentage: 15.8,
        transactions: 67,
        color: "#f59e0b",
        budget: 40000,
        variance: 5000
      },
      {
        id: 3,
        name: "Marketing & Advertising",
        amount: 38000,
        percentage: 13.3,
        transactions: 23,
        color: "#8b5cf6",
        budget: 35000,
        variance: 3000
      },
      {
        id: 4,
        name: "Utilities",
        amount: 25000,
        percentage: 8.8,
        transactions: 12,
        color: "#06b6d4",
        budget: 28000,
        variance: -3000
      },
      {
        id: 5,
        name: "Professional Services",
        amount: 22000,
        percentage: 7.7,
        transactions: 18,
        color: "#84cc16",
        budget: 25000,
        variance: -3000
      },
      {
        id: 6,
        name: "Travel & Entertainment",
        amount: 18000,
        percentage: 6.3,
        transactions: 45,
        color: "#f97316",
        budget: 20000,
        variance: -2000
      },
      {
        id: 7,
        name: "Equipment & Maintenance",
        amount: 12000,
        percentage: 4.2,
        transactions: 8,
        color: "#6366f1",
        budget: 15000,
        variance: -3000
      }
    ],
    monthlyBreakdown: [
      { month: "Jan", amount: 28000 },
      { month: "Feb", amount: 26000 },
      { month: "Mar", amount: 24000 },
      { month: "Apr", amount: 22000 },
      { month: "May", amount: 25000 },
      { month: "Jun", amount: 23000 },
      { month: "Jul", amount: 21000 },
      { month: "Aug", amount: 19000 },
      { month: "Sep", amount: 22000 },
      { month: "Oct", amount: 24000 },
      { month: "Nov", amount: 26000 },
      { month: "Dec", amount: 25000 }
    ]
  })

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const calculateGrowth = () => {
    const growth = ((expenseData.totalExpenses - expenseData.previousPeriod) / expenseData.previousPeriod) * 100
    return growth.toFixed(1)
  }

  const getHighestExpenseCategory = () => {
    return expenseData.categories.reduce((prev, current) => 
      prev.amount > current.amount ? prev : current
    )
  }

  const getTotalTransactions = () => {
    return expenseData.categories.reduce((sum, category) => sum + category.transactions, 0)
  }

  const getAverageTransactionValue = () => {
    const totalTransactions = getTotalTransactions()
    return totalTransactions > 0 ? expenseData.totalExpenses / totalTransactions : 0
  }

  const getTotalBudget = () => {
    return expenseData.categories.reduce((sum, category) => sum + category.budget, 0)
  }

  const getBudgetVariance = () => {
    return expenseData.categories.reduce((sum, category) => sum + category.variance, 0)
  }

  const ringData = expenseData.categories.map(category => ({
    value: category.percentage,
    color: category.color,
    tooltip: `${category.name}: ${formatCurrency(category.amount)}`
  }))

  const getVarianceColor = (variance) => {
    if (variance > 0) return "red" // Over budget
    if (variance < 0) return "green" // Under budget
    return "gray" // On budget
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Expense Summary Report</h1>
            <p className="text-gray-600">Comprehensive overview of expense categories and budget analysis</p>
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
                { value: "daily", label: "Daily" },
                { value: "weekly", label: "Weekly" },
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
              label="Expense Category"
              placeholder="All categories"
              value={categoryFilter}
              onChange={setCategoryFilter}
              data={[
                { value: "", label: "All Categories" },
                { value: "salaries", label: "Salaries & Benefits" },
                { value: "office", label: "Office Expenses" },
                { value: "marketing", label: "Marketing & Advertising" },
                { value: "utilities", label: "Utilities" },
                { value: "professional", label: "Professional Services" },
                { value: "travel", label: "Travel & Entertainment" },
                { value: "equipment", label: "Equipment & Maintenance" }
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

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <Text size="sm" weight={500} color="dimmed">Total Expenses</Text>
              <Text size="xl" weight={700} color="red">
                {formatCurrency(expenseData.totalExpenses)}
              </Text>
              <Text size="xs" color={calculateGrowth() < 0 ? "green" : "red"}>
                {calculateGrowth()}% vs last period
              </Text>
            </div>
            <IconCurrencyDollar className="text-red-600" size={32} />
          </div>
        </Card>
        <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <Text size="sm" weight={500} color="dimmed">Total Transactions</Text>
              <Text size="xl" weight={700}>{getTotalTransactions()}</Text>
              <Text size="xs" color="blue">
                Avg: {formatCurrency(getAverageTransactionValue())}
              </Text>
            </div>
            <IconReceiptTax className="text-blue-600" size={32} />
          </div>
        </Card>
        <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <Text size="sm" weight={500} color="dimmed">Budget Variance</Text>
              <Text size="xl" weight={700} color={getBudgetVariance() > 0 ? "red" : "green"}>
                {formatCurrency(Math.abs(getBudgetVariance()))}
              </Text>
              <Text size="xs" color={getBudgetVariance() > 0 ? "red" : "green"}>
                {getBudgetVariance() > 0 ? "Over" : "Under"} budget
              </Text>
            </div>
            <IconAlertTriangle className={getBudgetVariance() > 0 ? "text-red-600" : "text-green-600"} size={32} />
          </div>
        </Card>
        <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <Text size="sm" weight={500} color="dimmed">Largest Category</Text>
              <Text size="lg" weight={700}>{getHighestExpenseCategory().name.split(" ")[0]}</Text>
              <Text size="xs" color="purple">
                {formatCurrency(getHighestExpenseCategory().amount)}
              </Text>
            </div>
            <IconChartPie className="text-purple-600" size={32} />
          </div>
        </Card>
      </div>

      {/* Expense Breakdown with Budget Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Category Breakdown */}
        <div className="lg:col-span-2">
          <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
            <Text size="lg" weight={600} mb="md">Expenses by Category (vs Budget)</Text>
            <Stack gap="md">
              {expenseData.categories.map((category) => (
                <div key={category.id}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-4 h-4 rounded-full" 
                        style={{ backgroundColor: category.color }}
                      ></div>
                      <Text weight={500}>{category.name}</Text>
                    </div>
                    <div className="text-right">
                      <Text weight={600}>{formatCurrency(category.amount)}</Text>
                      <Text size="sm" color="dimmed">Budget: {formatCurrency(category.budget)}</Text>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <Progress 
                      value={category.percentage} 
                      color={category.color}
                      size="sm"
                      radius="xl"
                    />
                    <Progress 
                      value={(category.amount / category.budget) * 100} 
                      color={category.variance > 0 ? "red" : "green"}
                      size="xs"
                      radius="xl"
                    />
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <Text size="xs" color="dimmed">
                      {category.percentage}% of total expenses
                    </Text>
                    <Text 
                      size="xs" 
                      color={getVarianceColor(category.variance)}
                      weight={600}
                    >
                      {category.variance > 0 ? "+" : ""}{formatCurrency(category.variance)} vs budget
                    </Text>
                  </div>
                </div>
              ))}
            </Stack>
          </Paper>
        </div>

        {/* Pie Chart */}
        <div>
          <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
            <Text size="lg" weight={600} mb="md">Expense Distribution</Text>
            <div className="flex justify-center">
              <RingProgress
                size={200}
                thickness={20}
                sections={ringData}
                label={
                  <div className="text-center">
                    <Text size="xs" color="dimmed">Total Expenses</Text>
                    <Text weight={700} size="lg">
                      {formatCurrency(expenseData.totalExpenses)}
                    </Text>
                  </div>
                }
              />
            </div>
            <Stack gap="xs" mt="md">
              {expenseData.categories.slice(0, 3).map((category) => (
                <div key={category.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: category.color }}
                    ></div>
                    <Text size="sm">{category.name.split(" ")[0]}</Text>
                  </div>
                  <Text size="sm" weight={600}>
                    {category.percentage}%
                  </Text>
                </div>
              ))}
            </Stack>
          </Paper>
        </div>
      </div>

      {/* Monthly Trend */}
      <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
        <Text size="lg" weight={600} mb="md">Monthly Expense Trend</Text>
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4">
          {expenseData.monthlyBreakdown.map((month, index) => (
            <Card key={index} padding="sm" radius="md" className="text-center bg-gray-50">
              <Text size="xs" color="dimmed" mb={4}>{month.month}</Text>
              <Text weight={600} size="sm">{formatCurrency(month.amount)}</Text>
              <div className="mt-2">
                <Progress 
                  value={(month.amount / Math.max(...expenseData.monthlyBreakdown.map(m => m.amount))) * 100}
                  size="xs"
                  color="red"
                />
              </div>
            </Card>
          ))}
        </div>
      </Paper>

      {/* Budget Analysis */}
      <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
        <Text size="lg" weight={600} mb="md">Budget vs Actual Analysis</Text>
        <Grid>
          <Grid.Col span={12} md={8}>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <Text weight={600}>Total Budget</Text>
                <Text weight={600}>{formatCurrency(getTotalBudget())}</Text>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <Text weight={600}>Total Actual</Text>
                <Text weight={600} color="red">{formatCurrency(expenseData.totalExpenses)}</Text>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <Text weight={600}>Variance</Text>
                <Text 
                  weight={600} 
                  color={getBudgetVariance() > 0 ? "red" : "green"}
                >
                  {getBudgetVariance() > 0 ? "+" : ""}{formatCurrency(getBudgetVariance())}
                </Text>
              </div>
            </div>
          </Grid.Col>
          <Grid.Col span={12} md={4}>
            <div className="bg-red-50 p-4 rounded-lg">
              <Text weight={600} color="red" mb={8}>Budget Alerts</Text>
              <Stack gap="xs">
                {expenseData.categories
                  .filter(cat => cat.variance > 0)
                  .map(cat => (
                    <Text key={cat.id} size="sm">
                      • {cat.name} over budget by {formatCurrency(cat.variance)}
                    </Text>
                  ))}
                {expenseData.categories.filter(cat => cat.variance > 0).length === 0 && (
                  <Text size="sm" color="green">✓ All categories within budget</Text>
                )}
              </Stack>
            </div>
          </Grid.Col>
        </Grid>
      </Paper>

      {/* Summary */}
      <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
        <Text size="lg" weight={600} mb="md">Executive Summary</Text>
        <Grid>
          <Grid.Col span={12} md={6}>
            <Stack gap="xs">
              <Text>
                <strong>Period Performance:</strong> Total expenses of {formatCurrency(expenseData.totalExpenses)} 
                represent a {Math.abs(calculateGrowth())}% {calculateGrowth() < 0 ? "decrease" : "increase"} from the previous period.
              </Text>
              <Text>
                <strong>Largest Expense:</strong> {getHighestExpenseCategory().name} accounts for 
                {formatCurrency(getHighestExpenseCategory().amount)} ({getHighestExpenseCategory().percentage}% of total).
              </Text>
              <Text>
                <strong>Budget Status:</strong> {getBudgetVariance() > 0 ? "Over" : "Under"} budget by 
                {formatCurrency(Math.abs(getBudgetVariance()))} across all categories.
              </Text>
            </Stack>
          </Grid.Col>
          <Grid.Col span={12} md={6}>
            <div className="bg-blue-50 p-4 rounded-lg">
              <Text weight={600} color="blue" mb={8}>Key Recommendations</Text>
              <Stack gap="xs">
                <Text size="sm">• Monitor and control office expenses growth</Text>
                <Text size="sm">• Optimize marketing spend for better ROI</Text>
                <Text size="sm">• Review utility contracts for cost savings</Text>
                <Text size="sm">• Consider salary structure optimization</Text>
              </Stack>
            </div>
          </Grid.Col>
        </Grid>
      </Paper>
    </div>
    </DashboardLayout>
  )
}
