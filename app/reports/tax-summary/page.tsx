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
  Progress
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
  IconFileText,
  IconReceipt,
  IconCalculator
} from "@tabler/icons-react"
import DashboardLayout from "../../../components/layout/dashboard-layout"

export default function TaxSummaryPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [taxTypeFilter, setTaxTypeFilter] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")

  // Sample tax data
  const [taxSummary, setTaxSummary] = useState([
    {
      id: 1,
      period: "Q1 2024",
      taxType: "VAT",
      taxableAmount: 150000,
      taxRate: 16,
      taxAmount: 24000,
      status: "Filed",
      dueDate: "2024-04-30",
      filedDate: "2024-04-25",
      reference: "VAT-Q1-2024"
    },
    {
      id: 2,
      period: "Q2 2024",
      taxType: "VAT",
      taxableAmount: 180000,
      taxRate: 16,
      taxAmount: 28800,
      status: "Pending",
      dueDate: "2024-07-30",
      filedDate: null,
      reference: "VAT-Q2-2024"
    },
    {
      id: 3,
      period: "2024",
      taxType: "PAYE",
      taxableAmount: 450000,
      taxRate: 25,
      taxAmount: 112500,
      status: "Filed",
      dueDate: "2024-03-31",
      filedDate: "2024-03-28",
      reference: "PAYE-2024"
    },
    {
      id: 4,
      period: "Q3 2024",
      taxType: "Withholding Tax",
      taxableAmount: 75000,
      taxRate: 5,
      taxAmount: 3750,
      status: "Overdue",
      dueDate: "2024-10-30",
      filedDate: null,
      reference: "WHT-Q3-2024"
    },
    {
      id: 5,
      period: "Q4 2024",
      taxType: "Corporate Tax",
      taxableAmount: 500000,
      taxRate: 30,
      taxAmount: 150000,
      status: "Draft",
      dueDate: "2025-01-31",
      filedDate: null,
      reference: "CT-Q4-2024"
    }
  ])

  // Filter tax data
  const filteredTaxes = taxSummary.filter(tax => {
    const matchesSearch = searchTerm === "" || 
      tax.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tax.period.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTaxType = taxTypeFilter === "" || tax.taxType === taxTypeFilter
    const matchesStatus = statusFilter === "" || tax.status === statusFilter
    
    return matchesSearch && matchesTaxType && matchesStatus
  })

  // Calculate summary
  const totalTaxable = filteredTaxes.reduce((sum, t) => sum + t.taxableAmount, 0)
  const totalTaxAmount = filteredTaxes.reduce((sum, t) => sum + t.taxAmount, 0)
  const filedCount = filteredTaxes.filter(t => t.status === "Filed").length
  const pendingCount = filteredTaxes.filter(t => t.status === "Pending" || t.status === "Draft").length
  const overdueCount = filteredTaxes.filter(t => t.status === "Overdue").length

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "Filed": return "green"
      case "Pending": return "orange"
      case "Draft": return "blue"
      case "Overdue": return "red"
      default: return "gray"
    }
  }

  const getTaxTypeColor = (taxType) => {
    switch (taxType) {
      case "VAT": return "blue"
      case "PAYE": return "green"
      case "Withholding Tax": return "orange"
      case "Corporate Tax": return "purple"
      default: return "gray"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Tax Summary</h1>
            <p className="text-gray-600">Comprehensive overview of tax obligations and compliance</p>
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
                <Text size="sm" weight={500} color="dimmed">Total Taxable Amount</Text>
                <Text size="xl" weight={700}>{formatCurrency(totalTaxable)}</Text>
              </div>
              <IconCalculator className="text-blue-600" size={32} />
            </div>
          </Card>
          <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <Text size="sm" weight={500} color="dimmed">Total Tax Amount</Text>
                <Text size="xl" weight={700} color="red">{formatCurrency(totalTaxAmount)}</Text>
              </div>
              <IconReceipt className="text-red-600" size={32} />
            </div>
          </Card>
          <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <Text size="sm" weight={500} color="dimmed">Filed Returns</Text>
                <Text size="xl" weight={700} color="green">{filedCount}</Text>
              </div>
              <IconFileText className="text-green-600" size={32} />
            </div>
          </Card>
          <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <Text size="sm" weight={500} color="dimmed">Overdue Returns</Text>
                <Text size="xl" weight={700} color="red">{overdueCount}</Text>
              </div>
              <IconTrendingDown className="text-red-600" size={32} />
            </div>
          </Card>
        </div>

        {/* Compliance Status */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          <Text size="lg" weight={600} mb="md">Tax Compliance Status</Text>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <Text size="sm" weight={500}>Filed</Text>
                <Text size="sm" color="green">{filedCount}</Text>
              </div>
              <Progress value={(filedCount / filteredTaxes.length) * 100} color="green" size="lg" radius="xl" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <Text size="sm" weight={500}>Pending</Text>
                <Text size="sm" color="orange">{pendingCount}</Text>
              </div>
              <Progress value={(pendingCount / filteredTaxes.length) * 100} color="orange" size="lg" radius="xl" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <Text size="sm" weight={500}>Overdue</Text>
                <Text size="sm" color="red">{overdueCount}</Text>
              </div>
              <Progress value={(overdueCount / filteredTaxes.length) * 100} color="red" size="lg" radius="xl" />
            </div>
          </div>
        </Paper>

        {/* Filters */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          <Grid>
            <Grid.Col span={12} md={3}>
              <TextInput
                placeholder="Search by reference or period..."
                leftSection={<IconSearch size={16} />}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Grid.Col>
            <Grid.Col span={6} md={2}>
              <Select
                placeholder="Tax Type"
                value={taxTypeFilter}
                onChange={(value) => setTaxTypeFilter(value || "")}
                data={[
                  { value: "", label: "All Types" },
                  { value: "VAT", label: "VAT" },
                  { value: "PAYE", label: "PAYE" },
                  { value: "Withholding Tax", label: "Withholding Tax" },
                  { value: "Corporate Tax", label: "Corporate Tax" }
                ]}
              />
            </Grid.Col>
            <Grid.Col span={6} md={2}>
              <Select
                placeholder="Status"
                value={statusFilter}
                onChange={(value) => setStatusFilter(value || "")}
                data={[
                  { value: "", label: "All Status" },
                  { value: "Filed", label: "Filed" },
                  { value: "Pending", label: "Pending" },
                  { value: "Draft", label: "Draft" },
                  { value: "Overdue", label: "Overdue" }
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

        {/* Tax Summary Table */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          <Table striped highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Period</Table.Th>
                <Table.Th>Tax Type</Table.Th>
                <Table.Th>Taxable Amount</Table.Th>
                <Table.Th>Tax Rate</Table.Th>
                <Table.Th>Tax Amount</Table.Th>
                <Table.Th>Due Date</Table.Th>
                <Table.Th>Filed Date</Table.Th>
                <Table.Th>Reference</Table.Th>
                <Table.Th>Status</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filteredTaxes.map((tax) => (
                <Table.Tr key={tax.id}>
                  <Table.Td>
                    <Text size="sm" weight={500}>{tax.period}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Badge 
                      color={getTaxTypeColor(tax.taxType)} 
                      variant="light"
                    >
                      {tax.taxType}
                    </Badge>
                  </Table.Td>
                  <Table.Td>
                    <Text weight={500}>
                      {formatCurrency(tax.taxableAmount)}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{tax.taxRate}%</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text weight={600} color="red">
                      {formatCurrency(tax.taxAmount)}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{new Date(tax.dueDate).toLocaleDateString()}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm" color={tax.filedDate ? "green" : "dimmed"}>
                      {tax.filedDate ? new Date(tax.filedDate).toLocaleDateString() : "Not Filed"}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm" color="dimmed">{tax.reference}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Badge 
                      color={getStatusColor(tax.status)} 
                      variant="filled"
                    >
                      {tax.status}
                    </Badge>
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
                <Text size="sm" color="dimmed">{filteredTaxes.length} tax returns</Text>
              </Grid.Col>
              <Grid.Col span={12} md={6}>
                <div className="flex justify-end space-x-6">
                  <div>
                    <Text size="sm" color="dimmed">Total Taxable:</Text>
                    <Text weight={600}>{formatCurrency(totalTaxable)}</Text>
                  </div>
                  <div>
                    <Text size="sm" color="dimmed">Total Tax:</Text>
                    <Text weight={600} color="red">{formatCurrency(totalTaxAmount)}</Text>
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
