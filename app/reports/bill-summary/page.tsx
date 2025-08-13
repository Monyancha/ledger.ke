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
  IconShoppingCart
} from "@tabler/icons-react"
import DashboardLayout from "../../../components/layout/dashboard-layout"

export default function BillSummaryPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [vendorFilter, setVendorFilter] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")

  // Sample bill data
  const [bills, setBills] = useState([
    {
      id: 1,
      billNumber: "BILL-2024-001",
      vendor: "Office Supplies Co",
      billDate: "2024-01-15",
      dueDate: "2024-02-14",
      subtotal: 5000,
      taxAmount: 800,
      totalAmount: 5800,
      paidAmount: 5800,
      status: "Paid",
      paymentDate: "2024-02-10",
      category: "Office Expenses"
    },
    {
      id: 2,
      billNumber: "BILL-2024-002",
      vendor: "Tech Equipment Ltd",
      billDate: "2024-01-20",
      dueDate: "2024-02-19",
      subtotal: 25000,
      taxAmount: 4000,
      totalAmount: 29000,
      paidAmount: 15000,
      status: "Partially Paid",
      paymentDate: null,
      category: "Equipment"
    },
    {
      id: 3,
      billNumber: "BILL-2024-003",
      vendor: "Utility Services",
      billDate: "2024-01-25",
      dueDate: "2024-02-24",
      subtotal: 1200,
      taxAmount: 0,
      totalAmount: 1200,
      paidAmount: 0,
      status: "Unpaid",
      paymentDate: null,
      category: "Utilities"
    },
    {
      id: 4,
      billNumber: "BILL-2024-004",
      vendor: "Marketing Agency",
      billDate: "2024-01-10",
      dueDate: "2024-01-25",
      subtotal: 8000,
      taxAmount: 1280,
      totalAmount: 9280,
      paidAmount: 0,
      status: "Overdue",
      paymentDate: null,
      category: "Marketing"
    },
    {
      id: 5,
      billNumber: "BILL-2024-005",
      vendor: "Legal Services Inc",
      billDate: "2024-02-01",
      dueDate: "2024-03-02",
      subtotal: 15000,
      taxAmount: 2400,
      totalAmount: 17400,
      paidAmount: 0,
      status: "Pending Approval",
      paymentDate: null,
      category: "Professional Services"
    }
  ])

  // Filter bills
  const filteredBills = bills.filter(bill => {
    const matchesSearch = searchTerm === "" || 
      bill.billNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.vendor.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "" || bill.status === statusFilter
    const matchesVendor = vendorFilter === "" || bill.vendor === vendorFilter
    
    return matchesSearch && matchesStatus && matchesVendor
  })

  // Calculate summary
  const totalBills = filteredBills.length
  const totalAmount = filteredBills.reduce((sum, bill) => sum + bill.totalAmount, 0)
  const totalPaid = filteredBills.reduce((sum, bill) => sum + bill.paidAmount, 0)
  const totalOutstanding = totalAmount - totalPaid
  const paidCount = filteredBills.filter(bill => bill.status === "Paid").length
  const unpaidCount = filteredBills.filter(bill => bill.status === "Unpaid").length
  const overdueCount = filteredBills.filter(bill => bill.status === "Overdue").length
  const partiallyPaidCount = filteredBills.filter(bill => bill.status === "Partially Paid").length
  const pendingCount = filteredBills.filter(bill => bill.status === "Pending Approval").length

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
      case "Pending Approval": return "purple"
      default: return "gray"
    }
  }

  const getCategoryColor = (category) => {
    switch (category) {
      case "Office Expenses": return "blue"
      case "Equipment": return "purple"
      case "Utilities": return "orange"
      case "Marketing": return "pink"
      case "Professional Services": return "green"
      default: return "gray"
    }
  }

  const getUniqueVendors = () => {
    return [...new Set(bills.map(bill => bill.vendor))]
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Bill Summary</h1>
            <p className="text-gray-600">Comprehensive overview of bills and payables</p>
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
                <Text size="sm" weight={500} color="dimmed">Total Bills</Text>
                <Text size="xl" weight={700}>{totalBills}</Text>
              </div>
              <IconShoppingCart className="text-blue-600" size={32} />
            </div>
          </Card>
          <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <Text size="sm" weight={500} color="dimmed">Total Amount</Text>
                <Text size="xl" weight={700}>{formatCurrency(totalAmount)}</Text>
              </div>
              <IconCurrencyDollar className="text-red-600" size={32} />
            </div>
          </Card>
          <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <Text size="sm" weight={500} color="dimmed">Amount Paid</Text>
                <Text size="xl" weight={700} color="green">{formatCurrency(totalPaid)}</Text>
              </div>
              <IconTrendingDown className="text-green-600" size={32} />
            </div>
          </Card>
          <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <Text size="sm" weight={500} color="dimmed">Outstanding</Text>
                <Text size="xl" weight={700} color="red">{formatCurrency(totalOutstanding)}</Text>
              </div>
              <IconTrendingUp className="text-red-600" size={32} />
            </div>
          </Card>
        </div>

        {/* Payment Status Distribution */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          <Text size="lg" weight={600} mb="md">Payment Status Distribution</Text>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <Text size="sm" weight={500}>Paid</Text>
                <Text size="sm" color="green">{paidCount}</Text>
              </div>
              <Progress value={(paidCount / totalBills) * 100} color="green" size="lg" radius="xl" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <Text size="sm" weight={500}>Partially Paid</Text>
                <Text size="sm" color="orange">{partiallyPaidCount}</Text>
              </div>
              <Progress value={(partiallyPaidCount / totalBills) * 100} color="orange" size="lg" radius="xl" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <Text size="sm" weight={500}>Unpaid</Text>
                <Text size="sm" color="blue">{unpaidCount}</Text>
              </div>
              <Progress value={(unpaidCount / totalBills) * 100} color="blue" size="lg" radius="xl" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <Text size="sm" weight={500}>Overdue</Text>
                <Text size="sm" color="red">{overdueCount}</Text>
              </div>
              <Progress value={(overdueCount / totalBills) * 100} color="red" size="lg" radius="xl" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <Text size="sm" weight={500}>Pending</Text>
                <Text size="sm" color="purple">{pendingCount}</Text>
              </div>
              <Progress value={(pendingCount / totalBills) * 100} color="purple" size="lg" radius="xl" />
            </div>
          </div>
        </Paper>

        {/* Filters */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          <Grid>
            <Grid.Col span={12} md={3}>
              <TextInput
                placeholder="Search bills..."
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
                  { value: "Pending Approval", label: "Pending Approval" }
                ]}
              />
            </Grid.Col>
            <Grid.Col span={6} md={2}>
              <Select
                placeholder="Vendor"
                value={vendorFilter}
                onChange={(value) => setVendorFilter(value || "")}
                data={[
                  { value: "", label: "All Vendors" },
                  ...getUniqueVendors().map(vendor => ({
                    value: vendor,
                    label: vendor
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

        {/* Bills Table */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          <Table striped highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Bill #</Table.Th>
                <Table.Th>Vendor</Table.Th>
                <Table.Th>Category</Table.Th>
                <Table.Th>Bill Date</Table.Th>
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
              {filteredBills.map((bill) => (
                <Table.Tr key={bill.id}>
                  <Table.Td>
                    <Text size="sm" weight={500}>{bill.billNumber}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{bill.vendor}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Badge 
                      color={getCategoryColor(bill.category)} 
                      variant="light"
                    >
                      {bill.category}
                    </Badge>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{new Date(bill.billDate).toLocaleDateString()}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{new Date(bill.dueDate).toLocaleDateString()}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{formatCurrency(bill.subtotal)}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{formatCurrency(bill.taxAmount)}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text weight={600}>{formatCurrency(bill.totalAmount)}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text color="green" weight={500}>
                      {formatCurrency(bill.paidAmount)}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Text color="red" weight={500}>
                      {formatCurrency(bill.totalAmount - bill.paidAmount)}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Badge 
                      color={getStatusColor(bill.status)} 
                      variant="filled"
                    >
                      {bill.status}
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
                <Text size="sm" color="dimmed">{filteredBills.length} bills</Text>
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
