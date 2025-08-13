"use client"

import { useState, useEffect } from "react"
import { 
  Paper, 
  Button, 
  TextInput, 
  Select, 
  Table, 
  Badge, 
  Grid,
  Group,
  Text,
  Card,
  Stack,
  Divider,
  NumberInput,
  Drawer
} from "@mantine/core"
import { 
  IconSearch, 
  IconFilter, 
  IconDownload,
  IconPrinter,
  IconTrendingUp,
  IconTrendingDown,
  IconCurrencyDollar,
  IconCalendarEvent,
  IconFileText
} from "@tabler/icons-react"
import DashboardLayout from "../../../components/layout/dashboard-layout"

export default function TransactionReportPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [accountFilter, setAccountFilter] = useState("")
  const [typeFilter, setTypeFilter] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")

  // Sample transaction data
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      date: "2024-01-15",
      description: "Payment from Customer ABC",
      account: "Accounts Receivable",
      category: "Revenue",
      type: "Credit",
      debit: 0,
      credit: 25000,
      balance: 25000,
      reference: "INV-001"
    },
    {
      id: 2,
      date: "2024-01-16",
      description: "Office Supplies Purchase",
      account: "Office Expenses",
      category: "Expense",
      type: "Debit",
      debit: 1200,
      credit: 0,
      balance: 23800,
      reference: "EXP-001"
    },
    {
      id: 3,
      date: "2024-01-17",
      description: "Bank Transfer Fee",
      account: "Bank Charges",
      category: "Expense",
      type: "Debit",
      debit: 25,
      credit: 0,
      balance: 23775,
      reference: "BNK-001"
    },
    {
      id: 4,
      date: "2024-01-18",
      description: "Payment from Customer XYZ",
      account: "Accounts Receivable",
      category: "Revenue",
      type: "Credit",
      debit: 0,
      credit: 18500,
      balance: 42275,
      reference: "INV-002"
    },
    {
      id: 5,
      date: "2024-01-19",
      description: "Utility Bill Payment",
      account: "Utilities",
      category: "Expense",
      type: "Debit",
      debit: 850,
      credit: 0,
      balance: 41425,
      reference: "UTL-001"
    },
    {
      id: 6,
      date: "2024-01-20",
      description: "Equipment Purchase",
      account: "Fixed Assets",
      category: "Asset",
      type: "Debit",
      debit: 15000,
      credit: 0,
      balance: 26425,
      reference: "AST-001"
    },
    {
      id: 7,
      date: "2024-01-22",
      description: "Service Revenue",
      account: "Service Income",
      category: "Revenue",
      type: "Credit",
      debit: 0,
      credit: 12000,
      balance: 38425,
      reference: "SRV-001"
    }
  ])

  // Filter transactions
  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = searchTerm === "" || 
      transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.reference.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesAccount = accountFilter === "" || transaction.account === accountFilter
    const matchesType = typeFilter === "" || transaction.type === typeFilter
    
    return matchesSearch && matchesAccount && matchesType
  })

  // Calculate summary
  const totalDebits = filteredTransactions.reduce((sum, t) => sum + t.debit, 0)
  const totalCredits = filteredTransactions.reduce((sum, t) => sum + t.credit, 0)
  const netAmount = totalCredits - totalDebits
  const transactionCount = filteredTransactions.length

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const getTypeColor = (type) => {
    return type === "Credit" ? "green" : "red"
  }

  const getCategoryColor = (category) => {
    switch (category) {
      case "Revenue": return "green"
      case "Expense": return "red"
      case "Asset": return "blue"
      case "Liability": return "orange"
      default: return "gray"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Transaction Report</h1>
            <p className="text-gray-600">Detailed view of all financial transactions</p>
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

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <Text size="sm" weight={500} color="dimmed">Total Transactions</Text>
              <Text size="xl" weight={700}>{transactionCount}</Text>
            </div>
            <IconFileText className="text-blue-600" size={32} />
          </div>
        </Card>
        <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <Text size="sm" weight={500} color="dimmed">Total Debits</Text>
              <Text size="xl" weight={700} color="red">{formatCurrency(totalDebits)}</Text>
            </div>
            <IconTrendingDown className="text-red-600" size={32} />
          </div>
        </Card>
        <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <Text size="sm" weight={500} color="dimmed">Total Credits</Text>
              <Text size="xl" weight={700} color="green">{formatCurrency(totalCredits)}</Text>
            </div>
            <IconTrendingUp className="text-green-600" size={32} />
          </div>
        </Card>
        <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <Text size="sm" weight={500} color="dimmed">Net Amount</Text>
              <Text size="xl" weight={700} color={netAmount >= 0 ? "green" : "red"}>
                {formatCurrency(netAmount)}
              </Text>
            </div>
            <IconCurrencyDollar className={netAmount >= 0 ? "text-green-600" : "text-red-600"} size={32} />
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
        <Grid>
          <Grid.Col span={12} md={3}>
            <TextInput
              placeholder="Search transactions..."
              leftSection={<IconSearch size={16} />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Grid.Col>
          <Grid.Col span={6} md={2}>
            <Select
              placeholder="Account"
              value={accountFilter}
              onChange={(value) => setAccountFilter(value || "")}
              data={[
                { value: "", label: "All Accounts" },
                { value: "Accounts Receivable", label: "Accounts Receivable" },
                { value: "Office Expenses", label: "Office Expenses" },
                { value: "Bank Charges", label: "Bank Charges" },
                { value: "Utilities", label: "Utilities" },
                { value: "Fixed Assets", label: "Fixed Assets" },
                { value: "Service Income", label: "Service Income" }
              ]}
            />
          </Grid.Col>
          <Grid.Col span={6} md={2}>
            <Select
              placeholder="Type"
              value={typeFilter}
              onChange={(value) => setTypeFilter(value || "")}
              data={[
                { value: "", label: "All Types" },
                { value: "Debit", label: "Debit" },
                { value: "Credit", label: "Credit" }
              ]}
            />
          </Grid.Col>
          <Grid.Col span={6} md={2}>
            <TextInput
              type="date"
              variant="filled"
              placeholder="Start Date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              leftSection={<IconCalendarEvent size={16} />}
            />
          </Grid.Col>
          <Grid.Col span={6} md={2}>
            <TextInput
              type="date"
              variant="filled"
              placeholder="End Date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              leftSection={<IconCalendarEvent size={16} />}
            />
          </Grid.Col>
          <Grid.Col span={12} md={1}>
            <Button 
              fullWidth
              leftSection={<IconFilter size={16} />}
              variant="outline"
              color="#a33da1"
            >
              Filter
            </Button>
          </Grid.Col>
        </Grid>
      </Paper>

      {/* Transactions Table */}
      <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
        <Table striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Date</Table.Th>
              <Table.Th>Description</Table.Th>
              <Table.Th>Account</Table.Th>
              <Table.Th>Category</Table.Th>
              <Table.Th>Reference</Table.Th>
              <Table.Th>Debit</Table.Th>
              <Table.Th>Credit</Table.Th>
              <Table.Th>Balance</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {filteredTransactions.map((transaction) => (
              <Table.Tr key={transaction.id}>
                <Table.Td>{new Date(transaction.date).toLocaleDateString()}</Table.Td>
                <Table.Td>
                  <Text size="sm" weight={500}>{transaction.description}</Text>
                </Table.Td>
                <Table.Td>{transaction.account}</Table.Td>
                <Table.Td>
                  <Badge 
                    color={getCategoryColor(transaction.category)} 
                    variant="light"
                  >
                    {transaction.category}
                  </Badge>
                </Table.Td>
                <Table.Td>
                  <Text size="sm" color="dimmed">{transaction.reference}</Text>
                </Table.Td>
                <Table.Td>
                  <Text color="red" weight={transaction.debit > 0 ? 600 : 400}>
                    {transaction.debit > 0 ? formatCurrency(transaction.debit) : "-"}
                  </Text>
                </Table.Td>
                <Table.Td>
                  <Text color="green" weight={transaction.credit > 0 ? 600 : 400}>
                    {transaction.credit > 0 ? formatCurrency(transaction.credit) : "-"}
                  </Text>
                </Table.Td>
                <Table.Td>
                  <Text weight={600}>
                    {formatCurrency(transaction.balance)}
                  </Text>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>

        {/* Summary Row */}
        <Divider my="md" />
        <div className="bg-gray-50 p-4 rounded-lg">
          <Grid>
            <Grid.Col span={12} md={6}>
              <Text weight={600}>Summary:</Text>
              <Text size="sm" color="dimmed">{transactionCount} transactions found</Text>
            </Grid.Col>
            <Grid.Col span={12} md={6}>
              <div className="flex justify-end space-x-6">
                <div>
                  <Text size="sm" color="dimmed">Total Debits:</Text>
                  <Text weight={600} color="red">{formatCurrency(totalDebits)}</Text>
                </div>
                <div>
                  <Text size="sm" color="dimmed">Total Credits:</Text>
                  <Text weight={600} color="green">{formatCurrency(totalCredits)}</Text>
                </div>
                <div>
                  <Text size="sm" color="dimmed">Net Amount:</Text>
                  <Text weight={600} color={netAmount >= 0 ? "green" : "red"}>
                    {formatCurrency(netAmount)}
                  </Text>
                </div>
              </div>
            </Grid.Col>
          </Grid>
        </div>
      </Paper>
    </div>
    </DashboardLayout>
  )
}
