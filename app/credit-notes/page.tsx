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
  IconFilePlus,
  IconUsers,
  IconCreditCard,
  IconDownload,
  IconMail
} from "@tabler/icons-react"
import { useDisclosure } from "@mantine/hooks"

export default function CreditNotesPage() {
  const [activeTab, setActiveTab] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [creditNoteDrawerOpened, { open: openCreditNoteDrawer, close: closeCreditNoteDrawer }] = useDisclosure(false)
  const [selectedCreditNote, setSelectedCreditNote] = useState(null)

  // Sample credit notes data
  const [creditNotes, setCreditNotes] = useState([
    {
      id: "CN-001",
      customer: "ABC Company Ltd",
      originalInvoice: "INV-001",
      amount: 25000,
      reason: "Product return",
      issueDate: "2024-12-01",
      status: "Draft",
      appliedAmount: 0,
      remainingAmount: 25000,
      reference: "RTN-001"
    },
    {
      id: "CN-002", 
      customer: "XYZ Corporation",
      originalInvoice: "INV-045",
      amount: 15500,
      reason: "Service adjustment", 
      issueDate: "2024-12-02",
      status: "Applied",
      appliedAmount: 15500,
      remainingAmount: 0,
      reference: "ADJ-002"
    },
    {
      id: "CN-003",
      customer: "Tech Solutions Inc",
      originalInvoice: "INV-089",
      amount: 8750,
      reason: "Discount correction",
      issueDate: "2024-12-03", 
      status: "Pending",
      appliedAmount: 0,
      remainingAmount: 8750,
      reference: "DISC-003"
    },
    {
      id: "CN-004",
      customer: "Global Ventures",
      originalInvoice: "INV-112",
      amount: 32000,
      reason: "Billing error correction",
      issueDate: "2024-12-04",
      status: "Applied",
      appliedAmount: 20000,
      remainingAmount: 12000,
      reference: "ERR-004"
    },
    {
      id: "CN-005",
      customer: "Innovative Systems",
      originalInvoice: "INV-134",
      amount: 18900,
      reason: "Quality issue refund",
      issueDate: "2024-12-05",
      status: "Draft",
      appliedAmount: 0,
      remainingAmount: 18900,
      reference: "QUA-005"
    }
  ])

  const [customers] = useState([
    "ABC Company Ltd",
    "XYZ Corporation", 
    "Tech Solutions Inc",
    "Global Ventures",
    "Innovative Systems"
  ])

  // Calculate summary statistics
  const totalCreditNotes = creditNotes.length
  const totalAmount = creditNotes.reduce((sum, note) => sum + note.amount, 0)
  const appliedAmount = creditNotes.reduce((sum, note) => sum + note.appliedAmount, 0)
  const pendingAmount = creditNotes.reduce((sum, note) => sum + note.remainingAmount, 0)

  // Filter credit notes based on active tab and search
  const filteredCreditNotes = creditNotes.filter(note => {
    const matchesTab = activeTab === "all" || note.status.toLowerCase() === activeTab
    const matchesSearch = searchTerm === "" || 
      note.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.originalInvoice.toLowerCase().includes(searchTerm.toLowerCase())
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

  const handleCreateCreditNote = () => {
    setSelectedCreditNote(null)
    openCreditNoteDrawer()
  }

  const handleEditCreditNote = (note) => {
    setSelectedCreditNote(note)
    openCreditNoteDrawer()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Credit Notes</h1>
          <p className="text-gray-600">Manage customer credit notes and refunds</p>
        </div>
        <Button 
          leftSection={<IconPlus size={16} />}
          onClick={handleCreateCreditNote}
          color="#a33da1"
        >
          Create Credit Note
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-900">Total Credit Notes</p>
              <p className="text-2xl font-bold text-blue-700">{totalCreditNotes}</p>
            </div>
            <IconFilePlus className="text-blue-600" size={32} />
          </div>
        </div>
        <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-900">Total Amount</p>
              <p className="text-2xl font-bold text-green-700">{formatCurrency(totalAmount)}</p>
            </div>
            <IconCurrencyDollar className="text-green-600" size={32} />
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
            <Tabs.Tab value="all">All Credit Notes</Tabs.Tab>
            <Tabs.Tab value="draft">Draft</Tabs.Tab>
            <Tabs.Tab value="pending">Pending</Tabs.Tab>
            <Tabs.Tab value="applied">Applied</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value={activeTab} className="p-6">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <TextInput
                placeholder="Search credit notes..."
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

            {/* Credit Notes Table */}
            <Table striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Credit Note #</Table.Th>
                  <Table.Th>Customer</Table.Th>
                  <Table.Th>Original Invoice</Table.Th>
                  <Table.Th>Amount</Table.Th>
                  <Table.Th>Applied</Table.Th>
                  <Table.Th>Remaining</Table.Th>
                  <Table.Th>Issue Date</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th>Actions</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {filteredCreditNotes.map((note) => (
                  <Table.Tr key={note.id}>
                    <Table.Td>
                      <Text weight={500}>{note.id}</Text>
                    </Table.Td>
                    <Table.Td>{note.customer}</Table.Td>
                    <Table.Td>{note.originalInvoice}</Table.Td>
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
                          onClick={() => handleEditCreditNote(note)}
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

      {/* Create/Edit Credit Note Modal */}
      <Modal
        opened={creditNoteDrawerOpened}
        onClose={closeCreditNoteDrawer}
        title={selectedCreditNote ? "Edit Credit Note" : "Create Credit Note"}
        size="lg"
      >
        <Stack gap="md">
          <Grid>
            <Grid.Col span={6}>
              <Select
                label="Customer"
                placeholder="Select customer"
                data={customers}
                searchable
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Original Invoice"
                placeholder="INV-001"
                required
              />
            </Grid.Col>
          </Grid>

          <Grid>
            <Grid.Col span={6}>
              <NumberInput
                label="Credit Amount"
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
            label="Reason for Credit"
            placeholder="Describe the reason for this credit note..."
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
            <Button variant="outline" color="#ff6900" onClick={closeCreditNoteDrawer}>
              Cancel
            </Button>
            <Button color="#a33da1">
              {selectedCreditNote ? "Update Credit Note" : "Create Credit Note"}
            </Button>
          </Group>
        </Stack>
      </Modal>
    </div>
  )
}
