"use client"

import { useState, useEffect } from "react"
import { 
  Paper, 
  Button, 
  TextInput, 
  Select, 
  Table, 
  Badge, 
  ActionIcon,
  Tabs,
  Modal,
  Grid,
  NumberInput,
  Textarea,
  Group,
  Stack,
  Divider,
  Card,
  Text
} from "@mantine/core"
import { 
  IconPlus, 
  IconSearch, 
  IconEdit, 
  IconTrash, 
  IconEye,
  IconFileText,
  IconCurrencyDollar,
  IconCalendar,
  IconCheck,
  IconX,
  IconFileMinus,
  IconUsers,
  IconCreditCard,
  IconDownload,
  IconMail,
  IconClock
} from "@tabler/icons-react"
import { useDisclosure } from "@mantine/hooks"

export default function DebitNotesPage() {
  const [activeTab, setActiveTab] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [debitNoteDrawerOpened, { open: openDebitNoteDrawer, close: closeDebitNoteDrawer }] = useDisclosure(false)
  const [selectedDebitNote, setSelectedDebitNote] = useState(null)

  // Sample debit notes data
  const [debitNotes, setDebitNotes] = useState([
    {
      id: "DN-001",
      supplier: "Tech Supplies Ltd",
      originalBill: "BILL-001",
      amount: 12000,
      reason: "Additional charges",
      issueDate: "2024-12-01",
      status: "Draft",
      appliedAmount: 0,
      remainingAmount: 12000,
      reference: "ADD-001"
    },
    {
      id: "DN-002", 
      supplier: "Office Solutions Inc",
      originalBill: "BILL-045",
      amount: 8500,
      reason: "Price increase adjustment", 
      issueDate: "2024-12-02",
      status: "Applied",
      appliedAmount: 8500,
      remainingAmount: 0,
      reference: "PRICE-002"
    },
    {
      id: "DN-003",
      supplier: "Equipment Rentals",
      originalBill: "BILL-089",
      amount: 15750,
      reason: "Late delivery penalty",
      issueDate: "2024-12-03", 
      status: "Pending",
      appliedAmount: 0,
      remainingAmount: 15750,
      reference: "LATE-003"
    },
    {
      id: "DN-004",
      supplier: "Service Providers Co",
      originalBill: "BILL-112",
      amount: 22000,
      reason: "Additional service charges",
      issueDate: "2024-12-04",
      status: "Applied",
      appliedAmount: 15000,
      remainingAmount: 7000,
      reference: "SVC-004"
    },
    {
      id: "DN-005",
      supplier: "Materials Wholesale",
      originalBill: "BILL-134",
      amount: 9300,
      reason: "Quality premium charge",
      issueDate: "2024-12-05",
      status: "Draft",
      appliedAmount: 0,
      remainingAmount: 9300,
      reference: "QUAL-005"
    }
  ])

  const [suppliers] = useState([
    "Tech Supplies Ltd",
    "Office Solutions Inc", 
    "Equipment Rentals",
    "Service Providers Co",
    "Materials Wholesale"
  ])

  // Calculate summary statistics
  const totalDebitNotes = debitNotes.length
  const totalAmount = debitNotes.reduce((sum, note) => sum + note.amount, 0)
  const appliedAmount = debitNotes.reduce((sum, note) => sum + note.appliedAmount, 0)
  const pendingAmount = debitNotes.reduce((sum, note) => sum + note.remainingAmount, 0)

  // Filter debit notes based on active tab and search
  const filteredDebitNotes = debitNotes.filter(note => {
    const matchesTab = activeTab === "all" || note.status.toLowerCase() === activeTab
    const matchesSearch = searchTerm === "" || 
      note.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.originalBill.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "" || note.status === statusFilter
    
    return matchesTab && matchesSearch && matchesStatus
  })

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES'
    }).format(amount)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "Applied": return "green"
      case "Pending": return "yellow"
      case "Draft": return "gray"
      default: return "gray"
    }
  }

  const handleCreateDebitNote = () => {
    setSelectedDebitNote(null)
    openDebitNoteDrawer()
  }

  const handleEditDebitNote = (note) => {
    setSelectedDebitNote(note)
    openDebitNoteDrawer()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Debit Notes</h1>
          <p className="text-gray-600">Manage supplier debit notes and additional charges</p>
        </div>
        <Button 
          leftSection={<IconPlus size={16} />}
          onClick={handleCreateDebitNote}
          color="#a33da1"
        >
          Create Debit Note
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-900">Total Debit Notes</p>
              <p className="text-2xl font-bold text-blue-700">{totalDebitNotes}</p>
            </div>
            <IconFileMinus className="text-blue-600" size={32} />
          </div>
        </div>
        <div className="bg-red-50 rounded-xl p-4 border-l-4 border-red-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-red-900">Total Amount</p>
              <p className="text-2xl font-bold text-red-700">{formatCurrency(totalAmount)}</p>
            </div>
            <IconCurrencyDollar className="text-red-600" size={32} />
          </div>
        </div>
        <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-900">Applied Amount</p>
              <p className="text-2xl font-bold text-purple-700">{formatCurrency(appliedAmount)}</p>
            </div>
            <IconCheck className="text-purple-600" size={32} />
          </div>
        </div>
        <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-orange-900">Pending Amount</p>
              <p className="text-2xl font-bold text-orange-700">{formatCurrency(pendingAmount)}</p>
            </div>
            <IconClock className="text-orange-600" size={32} />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <Paper shadow="sm" style={{ borderRadius: '10px' }}>
        <Tabs value={activeTab} onChange={(value) => setActiveTab(value || "all")} color="#a33da1">
          <Tabs.List>
            <Tabs.Tab value="all">All Debit Notes</Tabs.Tab>
            <Tabs.Tab value="draft">Draft</Tabs.Tab>
            <Tabs.Tab value="pending">Pending</Tabs.Tab>
            <Tabs.Tab value="applied">Applied</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value={activeTab} className="p-6">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <TextInput
                placeholder="Search debit notes..."
                leftSection={<IconSearch size={16} />}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1"
              />
              <Select
                placeholder="Filter by status"
                value={statusFilter}
                onChange={(value) => setStatusFilter(value || "")}
                data={[
                  { value: "", label: "All Statuses" },
                  { value: "Draft", label: "Draft" },
                  { value: "Pending", label: "Pending" },
                  { value: "Applied", label: "Applied" }
                ]}
                className="sm:w-48"
              />
            </div>

            {/* Debit Notes Table */}
            <Table striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Debit Note #</Table.Th>
                  <Table.Th>Supplier</Table.Th>
                  <Table.Th>Original Bill</Table.Th>
                  <Table.Th>Amount</Table.Th>
                  <Table.Th>Applied</Table.Th>
                  <Table.Th>Remaining</Table.Th>
                  <Table.Th>Issue Date</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th>Actions</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {filteredDebitNotes.map((note) => (
                  <Table.Tr key={note.id}>
                    <Table.Td>
                      <Text weight={500}>{note.id}</Text>
                    </Table.Td>
                    <Table.Td>{note.supplier}</Table.Td>
                    <Table.Td>{note.originalBill}</Table.Td>
                    <Table.Td>{formatCurrency(note.amount)}</Table.Td>
                    <Table.Td>{formatCurrency(note.appliedAmount)}</Table.Td>
                    <Table.Td>{formatCurrency(note.remainingAmount)}</Table.Td>
                    <Table.Td>{note.issueDate}</Table.Td>
                    <Table.Td>
                      <Badge color={getStatusColor(note.status)} variant="light">
                        {note.status}
                      </Badge>
                    </Table.Td>
                    <Table.Td>
                      <Group gap="xs">
                        <ActionIcon variant="light" color="blue">
                          <IconEye size={16} />
                        </ActionIcon>
                        <ActionIcon 
                          variant="light" 
                          color="orange"
                          onClick={() => handleEditDebitNote(note)}
                        >
                          <IconEdit size={16} />
                        </ActionIcon>
                        <ActionIcon variant="light" color="green">
                          <IconDownload size={16} />
                        </ActionIcon>
                        <ActionIcon variant="light" color="red">
                          <IconTrash size={16} />
                        </ActionIcon>
                      </Group>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Tabs.Panel>
        </Tabs>
      </Paper>

      {/* Create/Edit Debit Note Modal */}
      <Modal
        opened={debitNoteDrawerOpened}
        onClose={closeDebitNoteDrawer}
        title={selectedDebitNote ? "Edit Debit Note" : "Create Debit Note"}
        size="lg"
      >
        <Stack gap="md">
          <Grid>
            <Grid.Col span={6}>
              <Select
                label="Supplier"
                placeholder="Select supplier"
                data={suppliers}
                searchable
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Original Bill"
                placeholder="BILL-001"
                required
              />
            </Grid.Col>
          </Grid>

          <Grid>
            <Grid.Col span={6}>
              <NumberInput
                label="Debit Amount"
                placeholder="0.00"
                prefix="KES "
                thousandSeparator=","
                decimalScale={2}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Reference"
                placeholder="REF-001"
              />
            </Grid.Col>
          </Grid>

          <Textarea
            label="Reason for Debit"
            placeholder="Describe the reason for this debit note..."
            minRows={3}
            required
          />

          <Select
            label="Status"
            data={[
              { value: "Draft", label: "Draft" },
              { value: "Pending", label: "Pending" },
              { value: "Applied", label: "Applied" }
            ]}
            defaultValue="Draft"
          />

          <Divider />

          <Group justify="flex-end">
            <Button variant="outline" color="#ff6900" onClick={closeDebitNoteDrawer}>
              Cancel
            </Button>
            <Button color="#a33da1">
              {selectedDebitNote ? "Update Debit Note" : "Create Debit Note"}
            </Button>
          </Group>
        </Stack>
      </Modal>
    </div>
  )
}
