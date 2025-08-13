"use client"

import { useState, useEffect } from "react"
import { 
  Paper, 
  Button, 
  Select, 
  Table, 
  Badge, 
  Grid,
  Group,
  Text,
  Card,
  Stack,
  Divider,
  TextInput,
  NumberInput
} from "@mantine/core"
import { 
  IconDownload,
  IconPrinter,
  IconTrendingUp,
  IconTrendingDown,
  IconCurrencyDollar,
  IconCalendarEvent,
  IconUser,
  IconBuildingBank
} from "@tabler/icons-react"
import DashboardLayout from "../../../components/layout/dashboard-layout"

export default function AccountStatementPage() {
  const [selectedAccount, setSelectedAccount] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [statementType, setStatementType] = useState("detailed")

  // Sample account data
  const [accounts, setAccounts] = useState([
    { value: "cash", label: "Cash - Petty Cash" },
    { value: "bank_main", label: "Bank - Main Account" },
    { value: "bank_savings", label: "Bank - Savings Account" },
    { value: "accounts_receivable", label: "Accounts Receivable" },
    { value: "accounts_payable", label: "Accounts Payable" },
    { value: "revenue", label: "Revenue Account" },
    { value: "expenses", label: "Operating Expenses" }
  ])

  // Sample statement data
  const [statementData, setStatementData] = useState({
    account: {
      name: "Bank - Main Account",
      number: "ACC-001",
      type: "Asset",
      openingBalance: 45750.00
    },
    transactions: [
      {
        id: 1,
        date: "2024-01-01",
        description: "Opening Balance",
        reference: "OB-001",
        debit: 0,
        credit: 45750.00,
        balance: 45750.00
      },
      {
        id: 2,
        date: "2024-01-05",
        description: "Customer Payment - ABC Corp",
        reference: "PAY-001",
        debit: 0,
        credit: 25000.00,
        balance: 70750.00
      },
      {
        id: 3,
        date: "2024-01-08",
        description: "Office Rent Payment",
        reference: "EXP-001",
        debit: 5000.00,
        credit: 0,
        balance: 65750.00
      },
      {
        id: 4,
        date: "2024-01-10",
        description: "Supplier Payment - XYZ Ltd",
        reference: "PAY-002",
        debit: 12500.00,
        credit: 0,
        balance: 53250.00
      },
      {
        id: 5,
        date: "2024-01-15",
        description: "Service Revenue",
        reference: "REV-001",
        debit: 0,
        credit: 18500.00,
        balance: 71750.00
      },
      {
        id: 6,
        date: "2024-01-18",
        description: "Bank Transfer Fee",
        reference: "FEE-001",
        debit: 25.00,
        credit: 0,
        balance: 71725.00
      },
      {
        id: 7,
        date: "2024-01-20",
        description: "Customer Payment - DEF Inc",
        reference: "PAY-003",
        debit: 0,
        credit: 15000.00,
        balance: 86725.00
      },
      {
        id: 8,
        date: "2024-01-22",
        description: "Utility Bill Payment",
        reference: "UTL-001",
        debit: 850.00,
        credit: 0,
        balance: 85875.00
      },
      {
        id: 9,
        date: "2024-01-25",
        description: "Equipment Purchase",
        reference: "PUR-001",
        debit: 8000.00,
        credit: 0,
        balance: 77875.00
      },
      {
        id: 10,
        date: "2024-01-28",
        description: "Consulting Revenue",
        reference: "REV-002",
        debit: 0,
        credit: 22000.00,
        balance: 99875.00
      }
    ]
  })

  // Calculate summary
  const totalDebits = statementData.transactions.reduce((sum, t) => sum + t.debit, 0)
  const totalCredits = statementData.transactions.reduce((sum, t) => sum + t.credit, 0)
  const closingBalance = statementData.transactions[statementData.transactions.length - 1]?.balance || 0
  const netMovement = closingBalance - statementData.account.openingBalance

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const getAccountTypeColor = (type) => {
    switch (type) {
      case "Asset": return "green"
      case "Liability": return "red"
      case "Equity": return "blue"
      case "Revenue": return "purple"
      case "Expense": return "orange"
      default: return "gray"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Account Statement</h1>
            <p className="text-gray-600">Detailed account transaction history</p>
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
            Export PDF
          </Button>
        </Group>
      </div>

      {/* Filters */}
      <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
        <Grid>
          <Grid.Col span={12} md={3}>
            <Select
              label="Select Account"
              placeholder="Choose account"
              value={selectedAccount}
              onChange={setSelectedAccount}
              data={accounts}
              required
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
          <Grid.Col span={6} md={2}>
            <Select
              label="Statement Type"
              value={statementType}
              onChange={setStatementType}
              data={[
                { value: "detailed", label: "Detailed" },
                { value: "summary", label: "Summary" },
                { value: "reconciliation", label: "Reconciliation" }
              ]}
            />
          </Grid.Col>
          <Grid.Col span={6} md={3}>
            <div className="flex items-end h-full">
              <Button fullWidth color="#a33da1">
                Generate Statement
              </Button>
            </div>
          </Grid.Col>
        </Grid>
      </Paper>

      {/* Account Info */}
      <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <IconBuildingBank className="text-blue-600" size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold">{statementData.account.name}</h3>
              <p className="text-gray-600">Account: {statementData.account.number}</p>
            </div>
          </div>
          <Badge 
            size="lg" 
            color={getAccountTypeColor(statementData.account.type)} 
            variant="light"
          >
            {statementData.account.type}
          </Badge>
        </div>
        <div className="text-sm text-gray-600">
          Statement Period: January 1, 2024 - January 31, 2024
        </div>
      </Paper>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <Text size="sm" weight={500} color="dimmed">Opening Balance</Text>
              <Text size="xl" weight={700}>
                {formatCurrency(statementData.account.openingBalance)}
              </Text>
            </div>
            <IconUser className="text-blue-600" size={32} />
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
              <Text size="sm" weight={500} color="dimmed">Closing Balance</Text>
              <Text size="xl" weight={700} color={closingBalance >= 0 ? "green" : "red"}>
                {formatCurrency(closingBalance)}
              </Text>
            </div>
            <IconCurrencyDollar className={closingBalance >= 0 ? "text-green-600" : "text-red-600"} size={32} />
          </div>
        </Card>
      </div>

      {/* Statement Table */}
      <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
        <div className="mb-4">
          <h3 className="text-lg font-semibold">Transaction Details</h3>
        </div>
        
        <Table striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Date</Table.Th>
              <Table.Th>Description</Table.Th>
              <Table.Th>Reference</Table.Th>
              <Table.Th>Debit</Table.Th>
              <Table.Th>Credit</Table.Th>
              <Table.Th>Balance</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {statementData.transactions.map((transaction) => (
              <Table.Tr key={transaction.id}>
                <Table.Td>{new Date(transaction.date).toLocaleDateString()}</Table.Td>
                <Table.Td>
                  <Text size="sm" weight={500}>{transaction.description}</Text>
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
                  <Text weight={600} color={transaction.balance >= 0 ? "dark" : "red"}>
                    {formatCurrency(transaction.balance)}
                  </Text>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>

        {/* Statement Summary */}
        <Divider my="md" />
        <div className="bg-gray-50 p-4 rounded-lg">
          <Grid>
            <Grid.Col span={12} md={6}>
              <Stack gap="xs">
                <Text weight={600}>Statement Summary</Text>
                <Text size="sm" color="dimmed">
                  Period: {statementData.transactions.length} transactions
                </Text>
                <Text size="sm" color={netMovement >= 0 ? "green" : "red"}>
                  Net Movement: {formatCurrency(netMovement)}
                </Text>
              </Stack>
            </Grid.Col>
            <Grid.Col span={12} md={6}>
              <div className="text-right">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Text size="sm" color="dimmed">Opening Balance:</Text>
                    <Text weight={600}>{formatCurrency(statementData.account.openingBalance)}</Text>
                  </div>
                  <div>
                    <Text size="sm" color="dimmed">Closing Balance:</Text>
                    <Text weight={700} size="lg" color={closingBalance >= 0 ? "green" : "red"}>
                      {formatCurrency(closingBalance)}
                    </Text>
                  </div>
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
