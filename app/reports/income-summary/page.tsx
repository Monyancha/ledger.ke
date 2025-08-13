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
  IconTrendingUp,
  IconCurrencyDollar,
  IconCalendarEvent,
  IconChartPie,
  IconReceiptTax,
  IconCash
} from "@tabler/icons-react"
import DashboardLayout from "../../../components/layout/dashboard-layout"

export default function IncomeSummaryPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("monthly")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("")

  // Sample income data
  const [incomeData, setIncomeData] = useState({
    totalIncome: 485000,
    previousPeriod: 420000,
    categories: [
      {
        id: 1,
        name: "Service Revenue",
        amount: 285000,
        percentage: 58.8,
        transactions: 45,
        color: "#22c55e"
      },
      {
        id: 2,
        name: "Product Sales",
        amount: 125000,
        percentage: 25.8,
        transactions: 32,
        color: "#3b82f6"
      },
      {
        id: 3,
        name: "Consulting Fees",
        amount: 45000,
        percentage: 9.3,
        transactions: 12,
        color: "#8b5cf6"
      },
      {
        id: 4,
        name: "Interest Income",
        amount: 15000,
        percentage: 3.1,
        transactions: 8,
        color: "#f59e0b"
      },
      {
        id: 5,
        name: "Rental Income",
        amount: 10000,
        percentage: 2.1,
        transactions: 2,
        color: "#ef4444"
      },
      {
        id: 6,
        name: "Other Income",
        amount: 5000,
        percentage: 1.0,
        transactions: 5,
        color: "#6b7280"
      }
    ],
    monthlyBreakdown: [
      { month: "Jan", amount: 42000 },
      { month: "Feb", amount: 38000 },
      { month: "Mar", amount: 45000 },
      { month: "Apr", amount: 52000 },
      { month: "May", amount: 48000 },
      { month: "Jun", amount: 55000 },
      { month: "Jul", amount: 58000 },
      { month: "Aug", amount: 62000 },
      { month: "Sep", amount: 59000 },
      { month: "Oct", amount: 68000 },
      { month: "Nov", amount: 72000 },
      { month: "Dec", amount: 75000 }
    ]
  })

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const calculateGrowth = () => {
    const growth = ((incomeData.totalIncome - incomeData.previousPeriod) / incomeData.previousPeriod) * 100
    return growth.toFixed(1)
  }

  const getTopPerformingCategory = () => {
    return incomeData.categories.reduce((prev, current) => 
      prev.amount > current.amount ? prev : current
    )
  }

  const getTotalTransactions = () => {
    return incomeData.categories.reduce((sum, category) => sum + category.transactions, 0)
  }

  const getAverageTransactionValue = () => {
    const totalTransactions = getTotalTransactions()
    return totalTransactions > 0 ? incomeData.totalIncome / totalTransactions : 0
  }

  const ringData = incomeData.categories.map(category => ({
    value: category.percentage,
    color: category.color,
    tooltip: `${category.name}: ${formatCurrency(category.amount)}`
  }))

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Income Summary Report</h1>
            <p className="text-gray-600">Comprehensive overview of income sources and trends</p>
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
              label="Income Category"
              placeholder="All categories"
              value={categoryFilter}
              onChange={setCategoryFilter}
              data={[
                { value: "", label: "All Categories" },
                { value: "service", label: "Service Revenue" },
                { value: "product", label: "Product Sales" },
                { value: "consulting", label: "Consulting Fees" },
                { value: "interest", label: "Interest Income" },
                { value: "rental", label: "Rental Income" },
                { value: "other", label: "Other Income" }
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
              <Text size="sm" weight={500} color="dimmed">Total Income</Text>
              <Text size="xl" weight={700} color="green">
                {formatCurrency(incomeData.totalIncome)}
              </Text>
              <Text size="xs" color="green">
                +{calculateGrowth()}% vs last period
              </Text>
            </div>
            <IconCurrencyDollar className="text-green-600" size={32} />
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
              <Text size="sm" weight={500} color="dimmed">Top Category</Text>
              <Text size="lg" weight={700}>{getTopPerformingCategory().name}</Text>
              <Text size="xs" color="purple">
                {formatCurrency(getTopPerformingCategory().amount)}
              </Text>
            </div>
            <IconChartPie className="text-purple-600" size={32} />
          </div>
        </Card>
        <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <Text size="sm" weight={500} color="dimmed">Growth Rate</Text>
              <Text size="xl" weight={700} color={calculateGrowth() > 0 ? "green" : "red"}>
                {calculateGrowth()}%
              </Text>
              <Text size="xs" color="dimmed">
                vs previous period
              </Text>
            </div>
            <IconTrendingUp className="text-orange-600" size={32} />
          </div>
        </Card>
      </div>

      {/* Income Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Category Breakdown */}
        <div className="lg:col-span-2">
          <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
            <Text size="lg" weight={600} mb="md">Income by Category</Text>
            <Stack gap="md">
              {incomeData.categories.map((category) => (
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
                      <Text size="sm" color="dimmed">{category.transactions} transactions</Text>
                    </div>
                  </div>
                  <Progress 
                    value={category.percentage} 
                    color={category.color}
                    size="sm"
                    radius="xl"
                  />
                  <Text size="xs" color="dimmed" mt={4}>
                    {category.percentage}% of total income
                  </Text>
                </div>
              ))}
            </Stack>
          </Paper>
        </div>

        {/* Pie Chart */}
        <div>
          <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
            <Text size="lg" weight={600} mb="md">Income Distribution</Text>
            <div className="flex justify-center">
              <RingProgress
                size={200}
                thickness={20}
                sections={ringData}
                label={
                  <div className="text-center">
                    <Text size="xs" color="dimmed">Total Income</Text>
                    <Text weight={700} size="lg">
                      {formatCurrency(incomeData.totalIncome)}
                    </Text>
                  </div>
                }
              />
            </div>
            <Stack gap="xs" mt="md">
              {incomeData.categories.slice(0, 3).map((category) => (
                <div key={category.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: category.color }}
                    ></div>
                    <Text size="sm">{category.name}</Text>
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
        <Text size="lg" weight={600} mb="md">Monthly Income Trend</Text>
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4">
          {incomeData.monthlyBreakdown.map((month, index) => (
            <Card key={index} padding="sm" radius="md" className="text-center bg-gray-50">
              <Text size="xs" color="dimmed" mb={4}>{month.month}</Text>
              <Text weight={600} size="sm">{formatCurrency(month.amount)}</Text>
              <div className="mt-2">
                <Progress 
                  value={(month.amount / Math.max(...incomeData.monthlyBreakdown.map(m => m.amount))) * 100}
                  size="xs"
                  color="green"
                />
              </div>
            </Card>
          ))}
        </div>
      </Paper>

      {/* Summary */}
      <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
        <Text size="lg" weight={600} mb="md">Executive Summary</Text>
        <Grid>
          <Grid.Col span={12} md={6}>
            <Stack gap="xs">
              <Text>
                <strong>Period Performance:</strong> Generated {formatCurrency(incomeData.totalIncome)} 
                in total income, representing a {calculateGrowth()}% increase from the previous period.
              </Text>
              <Text>
                <strong>Top Revenue Source:</strong> {getTopPerformingCategory().name} contributed 
                {formatCurrency(getTopPerformingCategory().amount)} ({getTopPerformingCategory().percentage}% of total income).
              </Text>
              <Text>
                <strong>Transaction Activity:</strong> Processed {getTotalTransactions()} transactions 
                with an average value of {formatCurrency(getAverageTransactionValue())} per transaction.
              </Text>
            </Stack>
          </Grid.Col>
          <Grid.Col span={12} md={6}>
            <div className="bg-green-50 p-4 rounded-lg">
              <Text weight={600} color="green" mb={8}>Key Insights</Text>
              <Stack gap="xs">
                <Text size="sm">• Service Revenue remains the dominant income source</Text>
                <Text size="sm">• Product Sales showing consistent growth month-over-month</Text>
                <Text size="sm">• Consulting Fees have potential for expansion</Text>
                <Text size="sm">• Overall income trend is positive with steady growth</Text>
              </Stack>
            </div>
          </Grid.Col>
        </Grid>
      </Paper>
    </div>
    </DashboardLayout>
  )
}
