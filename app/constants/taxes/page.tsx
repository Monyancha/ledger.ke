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
  Drawer,
  Grid,
  NumberInput,
  Group,
  Stack,
  Divider,
  Switch,
  Text
} from "@mantine/core"
import { 
  IconPlus, 
  IconSearch, 
  IconEdit, 
  IconTrash,
  IconPercentage,
  IconCalculator,
  IconCheck,
  IconX
} from "@tabler/icons-react"
import { useDisclosure } from "@mantine/hooks"
import DashboardLayout from "@/components/layout/dashboard-layout"

export default function TaxesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [taxModalOpened, { open: openTaxModal, close: closeTaxModal }] = useDisclosure(false)
  const [selectedTax, setSelectedTax] = useState<any>(null)

  // Sample taxes data
  const [taxes, setTaxes] = useState([
    {
      id: 1,
      name: "VAT",
      rate: 16.00,
      type: "Percentage",
      description: "Value Added Tax",
      isActive: true,
      applicableTo: "Sales & Purchases",
      accountCode: "2100"
    },
    {
      id: 2,
      name: "Withholding Tax",
      rate: 5.00,
      type: "Percentage", 
      description: "Withholding Tax on Services",
      isActive: true,
      applicableTo: "Purchases",
      accountCode: "2110"
    },
    {
      id: 3,
      name: "Excise Duty",
      rate: 25.00,
      type: "Fixed Amount",
      description: "Excise Duty on Specific Products",
      isActive: true,
      applicableTo: "Sales",
      accountCode: "2120"
    },
    {
      id: 4,
      name: "Service Tax",
      rate: 14.00,
      type: "Percentage",
      description: "Service Tax",
      isActive: false,
      applicableTo: "Services",
      accountCode: "2130"
    },
    {
      id: 5,
      name: "Import Duty",
      rate: 10.00,
      type: "Percentage",
      description: "Import Duty on Foreign Goods",
      isActive: true,
      applicableTo: "Imports",
      accountCode: "2140"
    }
  ])

  // Filter taxes based on search
  const filteredTaxes = taxes.filter(tax => 
    searchTerm === "" || 
    tax.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tax.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const formatRate = (rate, type) => {
    if (type === "Percentage") {
      return `${rate}%`
    }
    return `KES ${rate.toFixed(2)}`
  }

  const handleCreateTax = () => {
    setSelectedTax(null)
    openTaxModal()
  }

  const handleEditTax = (tax) => {
    setSelectedTax(tax)
    openTaxModal()
  }

  const handleDeleteTax = (taxId) => {
    setTaxes(prev => prev.filter(tax => tax.id !== taxId))
  }

  const handleToggleStatus = (taxId) => {
    setTaxes(prev => prev.map(tax => 
      tax.id === taxId ? { ...tax, isActive: !tax.isActive } : tax
    ))
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tax Configuration</h1>
          <p className="text-gray-600">Manage tax rates and settings</p>
        </div>
        <Button 
          leftSection={<IconPlus size={16} />}
          onClick={handleCreateTax}
          color="#a33da1"
        >
          Add Tax
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-900">Total Taxes</p>
              <p className="text-2xl font-bold text-blue-700">{taxes.length}</p>
            </div>
            <IconPercentage className="text-blue-600" size={32} />
          </div>
        </div>
        <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-900">Active Taxes</p>
              <p className="text-2xl font-bold text-green-700">{taxes.filter(t => t.isActive).length}</p>
            </div>
            <IconCheck className="text-green-600" size={32} />
          </div>
        </div>
        <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-900">Percentage Taxes</p>
              <p className="text-2xl font-bold text-purple-700">{taxes.filter(t => t.type === "Percentage").length}</p>
            </div>
            <IconCalculator className="text-purple-600" size={32} />
          </div>
        </div>
        <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-orange-900">Fixed Amount</p>
              <p className="text-2xl font-bold text-orange-700">{taxes.filter(t => t.type === "Fixed Amount").length}</p>
            </div>
            <IconPercentage className="text-orange-600" size={32} />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
        {/* Search */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <TextInput
            placeholder="Search taxes..."
            leftSection={<IconSearch size={16} />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1"
            variant="filled"
          />
        </div>

        {/* Taxes Table */}
        <Table striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Tax Name</Table.Th>
              <Table.Th>Rate</Table.Th>
              <Table.Th>Type</Table.Th>
              <Table.Th>Description</Table.Th>
              <Table.Th>Applicable To</Table.Th>
              <Table.Th>Account Code</Table.Th>
              <Table.Th>Status</Table.Th>
              <Table.Th>Actions</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {filteredTaxes.map((tax) => (
              <Table.Tr key={tax.id}>
                <Table.Td>
                  <Text fw={500}>{tax.name}</Text>
                </Table.Td>
                <Table.Td>{formatRate(tax.rate, tax.type)}</Table.Td>
                <Table.Td>
                  <Badge color={tax.type === "Percentage" ? "blue" : "orange"} variant="light">
                    {tax.type}
                  </Badge>
                </Table.Td>
                <Table.Td>{tax.description}</Table.Td>
                <Table.Td>{tax.applicableTo}</Table.Td>
                <Table.Td>{tax.accountCode}</Table.Td>
                <Table.Td>
                  <Switch
                    checked={tax.isActive}
                    onChange={() => handleToggleStatus(tax.id)}
                    color="#a33da1"
                  />
                </Table.Td>
                <Table.Td>
                  <Group gap="xs">
                    <ActionIcon 
                      variant="light" 
                      color="orange"
                      onClick={() => handleEditTax(tax)}
                    >
                      <IconEdit size={16} />
                    </ActionIcon>
                    <ActionIcon 
                      variant="light" 
                      color="red"
                      onClick={() => handleDeleteTax(tax.id)}
                    >
                      <IconTrash size={16} />
                    </ActionIcon>
                  </Group>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Paper>

      {/* Create/Edit Tax Drawer */}
      <Drawer
        opened={taxModalOpened}
        onClose={closeTaxModal}
        title={selectedTax ? "Edit Tax" : "Create Tax"}
        position="right"
        size="md"
      >
        <Stack gap="md">
          <TextInput
            label="Tax Name"
            placeholder="Enter tax name"
            required
            defaultValue={selectedTax?.name || ""}
            variant="filled"
          />

          <Grid>
            <Grid.Col span={6}>
              <NumberInput
                label="Tax Rate"
                placeholder="0.00"
                decimalScale={2}
                required
                defaultValue={selectedTax?.rate || 0}
                variant="filled"
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Select
                label="Tax Type"
                data={[
                  { value: "Percentage", label: "Percentage" },
                  { value: "Fixed Amount", label: "Fixed Amount" }
                ]}
                defaultValue={selectedTax?.type || "Percentage"}
                required
                variant="filled"
              />
            </Grid.Col>
          </Grid>

          <TextInput
            label="Description"
            placeholder="Enter tax description"
            defaultValue={selectedTax?.description || ""}
            variant="filled"
          />

          <Grid>
            <Grid.Col span={6}>
              <Select
                label="Applicable To"
                data={[
                  { value: "Sales", label: "Sales Only" },
                  { value: "Purchases", label: "Purchases Only" },
                  { value: "Sales & Purchases", label: "Sales & Purchases" },
                  { value: "Services", label: "Services" },
                  { value: "Imports", label: "Imports" }
                ]}
                defaultValue={selectedTax?.applicableTo || "Sales & Purchases"}
                required
                variant="filled"
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Account Code"
                placeholder="2100"
                defaultValue={selectedTax?.accountCode || ""}
                required
                variant="filled"
              />
            </Grid.Col>
          </Grid>

          <Switch
            label="Active"
            description="Enable this tax for transactions"
            defaultChecked={selectedTax?.isActive ?? true}
            color="#a33da1"
          />

          <Divider />

          <Group justify="flex-end">
            <Button variant="outline" color="#ff6900" onClick={closeTaxModal}>
              Cancel
            </Button>
            <Button color="#a33da1">
              {selectedTax ? "Update Tax" : "Create Tax"}
            </Button>
          </Group>
        </Stack>
      </Drawer>
      </div>
    </DashboardLayout>
  )
}
