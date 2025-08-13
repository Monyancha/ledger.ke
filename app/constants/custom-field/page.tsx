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
  Group,
  Stack,
  Divider,
  Switch,
  Text,
  Textarea,
  Checkbox
} from "@mantine/core"
import { 
  IconPlus, 
  IconSearch, 
  IconEdit, 
  IconTrash,
  IconListDetails,
  IconAbc,
  IconCheck,
  IconX,
  IconSettings,
  IconToggleLeft
} from "@tabler/icons-react"
import { useDisclosure } from "@mantine/hooks"
import DashboardLayout from "@/components/layout/dashboard-layout"

export default function CustomFieldPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("")
  const [fieldModalOpened, { open: openFieldModal, close: closeFieldModal }] = useDisclosure(false)
  const [selectedField, setSelectedField] = useState<any>(null)

  // Sample custom fields data
  const [customFields, setCustomFields] = useState([
    {
      id: 1,
      name: "Company Size",
      fieldType: "Select",
      description: "Number of employees in the company",
      options: ["1-10", "11-50", "51-200", "200+"],
      defaultValue: "1-10",
      isRequired: false,
      isActive: true,
      applicableTo: "Customers"
    },
    {
      id: 2,
      name: "Industry",
      fieldType: "Select",
      description: "Business industry classification",
      options: ["Technology", "Healthcare", "Finance", "Education", "Manufacturing"],
      defaultValue: "",
      isRequired: true,
      isActive: true,
      applicableTo: "Customers"
    },
    {
      id: 3,
      name: "Tax ID",
      fieldType: "Text",
      description: "Tax identification number",
      options: [],
      defaultValue: "",
      isRequired: true,
      isActive: true,
      applicableTo: "Suppliers"
    },
    {
      id: 4,
      name: "Credit Limit",
      fieldType: "Number",
      description: "Maximum credit allowed for customer",
      options: [],
      defaultValue: "0",
      isRequired: false,
      isActive: true,
      applicableTo: "Customers"
    },
    {
      id: 5,
      name: "Preferred Payment Method",
      fieldType: "Select",
      description: "Customer's preferred payment method",
      options: ["Cash", "Bank Transfer", "Credit Card", "Mobile Money"],
      defaultValue: "Bank Transfer",
      isRequired: false,
      isActive: true,
      applicableTo: "Customers"
    },
    {
      id: 6,
      name: "Contract Notes",
      fieldType: "Textarea",
      description: "Additional contract information",
      options: [],
      defaultValue: "",
      isRequired: false,
      isActive: true,
      applicableTo: "Projects"
    },
    {
      id: 7,
      name: "Certification Required",
      fieldType: "Checkbox",
      description: "Whether certification is required",
      options: [],
      defaultValue: "false",
      isRequired: false,
      isActive: false,
      applicableTo: "Projects"
    }
  ])

  // Filter custom fields based on search and type
  const filteredFields = customFields.filter(field => {
    const matchesSearch = searchTerm === "" || 
      field.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      field.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === "" || field.fieldType === typeFilter
    
    return matchesSearch && matchesType
  })

  const handleCreateField = () => {
    setSelectedField(null)
    openFieldModal()
  }

  const handleEditField = (field) => {
    setSelectedField(field)
    openFieldModal()
  }

  const handleDeleteField = (fieldId) => {
    setCustomFields(prev => prev.filter(field => field.id !== fieldId))
  }

  const handleToggleStatus = (fieldId) => {
    setCustomFields(prev => prev.map(field => 
      field.id === fieldId ? { ...field, isActive: !field.isActive } : field
    ))
  }

  const getTypeColor = (type) => {
    switch (type) {
      case "Text": return "blue"
      case "Number": return "green"
      case "Select": return "purple"
      case "Textarea": return "orange"
      case "Checkbox": return "teal"
      case "Date": return "red"
      default: return "gray"
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case "Text": return <IconAbc size={16} />
      case "Number": return <IconListDetails size={16} />
      case "Select": return <IconSettings size={16} />
      case "Textarea": return <IconAbc size={16} />
      case "Checkbox": return <IconToggleLeft size={16} />
      case "Date": return <IconListDetails size={16} />
      default: return <IconListDetails size={16} />
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Custom Fields</h1>
            <p className="text-gray-600">Manage custom fields for forms and records</p>
          </div>
          <Button 
            leftSection={<IconPlus size={16} />}
            onClick={handleCreateField}
            color="#a33da1"
          >
            Add Field
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Fields</p>
                <p className="text-2xl font-bold text-blue-700">{customFields.length}</p>
              </div>
              <IconListDetails className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Active Fields</p>
                <p className="text-2xl font-bold text-green-700">{customFields.filter(f => f.isActive).length}</p>
              </div>
              <IconCheck className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-900">Required Fields</p>
                <p className="text-2xl font-bold text-purple-700">{customFields.filter(f => f.isRequired).length}</p>
              </div>
              <IconSettings className="text-purple-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">Field Types</p>
                <p className="text-2xl font-bold text-orange-700">{[...new Set(customFields.map(f => f.fieldType))].length}</p>
              </div>
              <IconAbc className="text-orange-600" size={32} />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <TextInput
              placeholder="Search fields..."
              leftSection={<IconSearch size={16} />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
              variant="filled"
            />
            <Select
              placeholder="Filter by type"
              value={typeFilter}
              onChange={(value) => setTypeFilter(value || "")}
              data={[
                { value: "", label: "All Types" },
                { value: "Text", label: "Text" },
                { value: "Number", label: "Number" },
                { value: "Select", label: "Select" },
                { value: "Textarea", label: "Textarea" },
                { value: "Checkbox", label: "Checkbox" },
                { value: "Date", label: "Date" }
              ]}
              className="sm:w-48"
              variant="filled"
            />
          </div>

          {/* Custom Fields Table */}
          <Table striped highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Field Name</Table.Th>
                <Table.Th>Type</Table.Th>
                <Table.Th>Description</Table.Th>
                <Table.Th>Applicable To</Table.Th>
                <Table.Th>Required</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filteredFields.map((field) => (
                <Table.Tr key={field.id}>
                  <Table.Td>
                    <Text fw={500}>{field.name}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Badge 
                      color={getTypeColor(field.fieldType)} 
                      variant="light"
                      leftSection={getTypeIcon(field.fieldType)}
                    >
                      {field.fieldType}
                    </Badge>
                  </Table.Td>
                  <Table.Td>{field.description}</Table.Td>
                  <Table.Td>{field.applicableTo}</Table.Td>
                  <Table.Td>
                    {field.isRequired ? (
                      <Badge color="red" size="sm">Required</Badge>
                    ) : (
                      <Badge color="gray" size="sm">Optional</Badge>
                    )}
                  </Table.Td>
                  <Table.Td>
                    <Switch
                      checked={field.isActive}
                      onChange={() => handleToggleStatus(field.id)}
                      color="#a33da1"
                    />
                  </Table.Td>
                  <Table.Td>
                    <Group gap="xs">
                      <ActionIcon 
                        variant="light" 
                        color="orange"
                        onClick={() => handleEditField(field)}
                      >
                        <IconEdit size={16} />
                      </ActionIcon>
                      <ActionIcon 
                        variant="light" 
                        color="red"
                        onClick={() => handleDeleteField(field.id)}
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

        {/* Create/Edit Custom Field Drawer */}
        <Drawer
          opened={fieldModalOpened}
          onClose={closeFieldModal}
          title={selectedField ? "Edit Field" : "Create Field"}
          position="right"
          size="md"
        >
          <Stack gap="md">
            <Grid>
              <Grid.Col span={8}>
                <TextInput
                  label="Field Name"
                  placeholder="Enter field name"
                  required
                  defaultValue={selectedField?.name || ""}
                  variant="filled"
                />
              </Grid.Col>
              <Grid.Col span={4}>
                <Select
                  label="Field Type"
                  data={[
                    { value: "Text", label: "Text" },
                    { value: "Number", label: "Number" },
                    { value: "Select", label: "Select" },
                    { value: "Textarea", label: "Textarea" },
                    { value: "Checkbox", label: "Checkbox" },
                    { value: "Date", label: "Date" }
                  ]}
                  defaultValue={selectedField?.fieldType || "Text"}
                  required
                  variant="filled"
                />
              </Grid.Col>
            </Grid>

            <Textarea
              label="Description"
              placeholder="Enter field description"
              defaultValue={selectedField?.description || ""}
              minRows={2}
              variant="filled"
            />

            <Grid>
              <Grid.Col span={6}>
                <Select
                  label="Applicable To"
                  data={[
                    { value: "Customers", label: "Customers" },
                    { value: "Suppliers", label: "Suppliers" },
                    { value: "Products", label: "Products" },
                    { value: "Projects", label: "Projects" },
                    { value: "Invoices", label: "Invoices" }
                  ]}
                  defaultValue={selectedField?.applicableTo || "Customers"}
                  required
                  variant="filled"
                />
              </Grid.Col>
              <Grid.Col span={6}>
                <TextInput
                  label="Default Value"
                  placeholder="Enter default value"
                  defaultValue={selectedField?.defaultValue || ""}
                  variant="filled"
                />
              </Grid.Col>
            </Grid>

            <Textarea
              label="Options (for Select fields)"
              placeholder="Enter options separated by commas"
              defaultValue={selectedField?.options?.join(", ") || ""}
              description="Only applicable for Select field type"
              minRows={2}
              variant="filled"
            />

            <Group>
              <Checkbox
              color="#a33da1"
                label="Required Field"
                defaultChecked={selectedField?.isRequired ?? false}
              />
              <Switch
                label="Active"
                defaultChecked={selectedField?.isActive ?? true}
                color="#a33da1"
              />
            </Group>

            <Divider />

            <Group justify="flex-end">
              <Button variant="outline" color="#ff6900" onClick={closeFieldModal}>
                Cancel
              </Button>
              <Button color="#a33da1">
                {selectedField ? "Update Field" : "Create Field"}
              </Button>
            </Group>
          </Stack>
        </Drawer>
      </div>
    </DashboardLayout>
  )
}
