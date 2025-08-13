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
  IconInvoice
} from "@tabler/icons-react"
import DashboardLayout from "../../../components/layout/dashboard-layout"

export default function InvoiceSummaryPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [customerFilter, setCustomerFilter] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")

  // Sample invoice data
  const [invoices, setInvoices] = useState([
    {
      id: 1,
      invoiceNumber: "INV-2024-001",
      customer: "ABC Corporation",
      issueDate: "2024-01-15",
      dueDate: "2024-02-14",
      subtotal: 25000,
      taxAmount: 4000,
      totalAmount: 29000,
      paidAmount: 29000,
      status: "Paid",
      paymentDate: "2024-02-10"
    },
    {
      id: 2,
      invoiceNumber: "INV-2024-002",
      customer: "XYZ Limited",
      issueDate: "2024-01-20",
      dueDate: "2024-02-19",
      subtotal: 15000,
      taxAmount: 2400,
      totalAmount: 17400,
      paidAmount: 8700,
      status: "Partially Paid",
      paymentDate: null
    },
    {
      id: 3,
      invoiceNumber: "INV-2024-003",
      customer: "Tech Solutions Inc",
      issueDate: "2024-01-25",
      dueDate: "2024-02-24",
      subtotal: 35000,
      taxAmount: 5600,
      totalAmount: 40600,
      paidAmount: 0,
      status: "Unpaid",
      paymentDate: null
    },
    {
      id: 4,
      invoiceNumber: "INV-2024-004",
      customer: "Global Enterprises",
      issueDate: "2024-01-30",
      dueDate: "2024-01-30",
      subtotal: 12500,
      taxAmount: 2000,
      totalAmount: 14500,
      paidAmount: 0,
      status: "Overdue",
      paymentDate: null
    },
    {
      id: 5,
      invoiceNumber: "INV-2024-005",
      customer: "Startup Hub",
      issueDate: "2024-02-01",
      dueDate: "2024-03-02",
      subtotal: 8000,
      taxAmount: 1280,
      totalAmount: 9280,
      paidAmount: 0,
      status: "Draft",
      paymentDate: null
    }
  ])

  // Filter invoices
  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = searchTerm === "" || 
      invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.customer.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "" || invoice.status === statusFilter
    const matchesCustomer = customerFilter === "" || invoice.customer === customerFilter
    
    return matchesSearch && matchesStatus && matchesCustomer
  })

  // Calculate summary
  const totalInvoices = filteredInvoices.length
  const totalAmount = filteredInvoices.reduce((sum, inv) => sum + inv.totalAmount, 0)
  const totalPaid = filteredInvoices.reduce((sum, inv) => sum + inv.paidAmount, 0)
  const totalOutstanding = totalAmount - totalPaid
  const paidCount = filteredInvoices.filter(inv => inv.status === "Paid").length
  const unpaidCount = filteredInvoices.filter(inv => inv.status === "Unpaid").length
  const overdueCount = filteredInvoices.filter(inv => inv.status === "Overdue").length
  const partiallyPaidCount = filteredInvoices.filter(inv => inv.status === "Partially Paid").length

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "Paid": return "green"
      case "Partially Paid": return "orange"
      case "Unpaid": return "blue"
      case "Overdue": return "red"
      case "Draft": return "gray"
      default: return "gray"
    }
  }

  const getUniqueCustomers = () => {
    return [...new Set(invoices.map(inv => inv.customer))]
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Invoice Summary</h1>
            <p className="text-gray-600">Comprehensive overview of invoices and receivables</p>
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
                <Text size="sm" weight={500} color="dimmed">Total Invoices</Text>
                <Text size="xl" weight={700}>{totalInvoices}</Text>
              </div>
              <IconInvoice className="text-blue-600" size={32} />
            </div>
          </Card>
          <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <Text size="sm" weight={500} color="dimmed">Total Amount</Text>
                <Text size="xl" weight={700}>{formatCurrency(totalAmount)}</Text>
              </div>
              <IconCurrencyDollar className="text-green-600" size={32} />
            </div>
          </Card>
          <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <Text size="sm" weight={500} color="dimmed">Amount Paid</Text>
                <Text size="xl" weight={700} color="green">{formatCurrency(totalPaid)}</Text>
              </div>
              <IconTrendingUp className="text-green-600" size={32} />
            </div>
          </Card>
          <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <Text size="sm" weight={500} color="dimmed">Outstanding</Text>
                <Text size="xl" weight={700} color="red">{formatCurrency(totalOutstanding)}</Text>
              </div>
              <IconTrendingDown className="text-red-600" size={32} />
            </div>
          </Card>
        </div>

        {/* Payment Status Distribution */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          <Text size="lg" weight={600} mb="md">Payment Status Distribution</Text>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <Text size="sm" weight={500}>Paid</Text>
                <Text size="sm" color="green">{paidCount}</Text>
              </div>
              <Progress value={(paidCount / totalInvoices) * 100} color="green" size="lg" radius="xl" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <Text size="sm" weight={500}>Partially Paid</Text>
                <Text size="sm" color="orange">{partiallyPaidCount}</Text>
              </div>
              <Progress value={(partiallyPaidCount / totalInvoices) * 100} color="orange" size="lg" radius="xl" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <Text size="sm" weight={500}>Unpaid</Text>
                <Text size="sm" color="blue">{unpaidCount}</Text>
              </div>
              <Progress value={(unpaidCount / totalInvoices) * 100} color="blue" size="lg" radius="xl" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <Text size="sm" weight={500}>Overdue</Text>
                <Text size="sm" color="red">{overdueCount}</Text>
              </div>
              <Progress value={(overdueCount / totalInvoices) * 100} color="red" size="lg" radius="xl" />
            </div>
          </div>
        </Paper>

        {/* Filters */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          <Grid>
            <Grid.Col span={12} md={3}>
              <TextInput
                placeholder="Search invoices..."
                leftSection={<IconSearch size={16} />}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Grid.Col>
            <Grid.Col span={6} md={2}>
              <Select
                placeholder="Status"
                value={statusFilter}
                onChange={(value) => setStatusFilter(value || "")}
                data={[
                  { value: "", label: "All Status" },
                  { value: "Paid", label: "Paid" },
                  { value: "Partially Paid", label: "Partially Paid" },
                  { value: "Unpaid", label: "Unpaid" },
                  { value: "Overdue", label: "Overdue" },
                  { value: "Draft", label: "Draft" }
                ]}
              />
            </Grid.Col>
            <Grid.Col span={6} md={2}>
              <Select
                placeholder="Customer"
                value={customerFilter}
                onChange={(value) => setCustomerFilter(value || "")}
                data={[
                  { value: "", label: "All Customers" },
                  ...getUniqueCustomers().map(customer => ({
                    value: customer,
                    label: customer
                  }))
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

        {/* Invoices Table */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          <Table striped highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Invoice #</Table.Th>
                <Table.Th>Customer</Table.Th>
                <Table.Th>Issue Date</Table.Th>
                <Table.Th>Due Date</Table.Th>
                <Table.Th>Subtotal</Table.Th>
                <Table.Th>Tax</Table.Th>
                <Table.Th>Total</Table.Th>
                <Table.Th>Paid</Table.Th>
                <Table.Th>Outstanding</Table.Th>
                <Table.Th>Status</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filteredInvoices.map((invoice) => (
                <Table.Tr key={invoice.id}>
                  <Table.Td>
                    <Text size="sm" weight={500}>{invoice.invoiceNumber}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{invoice.customer}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{new Date(invoice.issueDate).toLocaleDateString()}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{new Date(invoice.dueDate).toLocaleDateString()}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{formatCurrency(invoice.subtotal)}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{formatCurrency(invoice.taxAmount)}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text weight={600}>{formatCurrency(invoice.totalAmount)}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text color="green" weight={500}>
                      {formatCurrency(invoice.paidAmount)}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Text color="red" weight={500}>
                      {formatCurrency(invoice.totalAmount - invoice.paidAmount)}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Badge 
                      color={getStatusColor(invoice.status)} 
                      variant="filled"
                    >
                      {invoice.status}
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
                <Text size="sm" color="dimmed">{filteredInvoices.length} invoices</Text>
              </Grid.Col>
              <Grid.Col span={12} md={6}>
                <div className="flex justify-end space-x-6">
                  <div>
                    <Text size="sm" color="dimmed">Total Amount:</Text>
                    <Text weight={600}>{formatCurrency(totalAmount)}</Text>
                  </div>
                  <div>
                    <Text size="sm" color="dimmed">Amount Paid:</Text>
                    <Text weight={600} color="green">{formatCurrency(totalPaid)}</Text>
                  </div>
                  <div>
                    <Text size="sm" color="dimmed">Outstanding:</Text>
                    <Text weight={600} color="red">{formatCurrency(totalOutstanding)}</Text>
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
