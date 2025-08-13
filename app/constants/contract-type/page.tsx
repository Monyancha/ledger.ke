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
  NumberInput
} from "@mantine/core"
import { 
  IconPlus, 
  IconSearch, 
  IconEdit, 
  IconTrash,
  IconFileText,
  IconBriefcase,
  IconUsers,
  IconCalendarEvent,
  IconCurrencyDollar,
  IconContract
} from "@tabler/icons-react"
import { useDisclosure } from "@mantine/hooks"
import DashboardLayout from "@/components/layout/dashboard-layout"

export default function ContractTypePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("")
  const [contractModalOpened, { open: openContractModal, close: closeContractModal }] = useDisclosure(false)
  const [selectedContract, setSelectedContract] = useState<any>(null)

  // Sample contract types data
  const [contractTypes, setContractTypes] = useState([
    {
      id: 1,
      name: "Service Agreement",
      category: "Professional Services",
      description: "Standard service delivery agreement",
      duration: 12,
      isActive: true,
      billable: true,
      autoRenewal: false,
      noticeRequired: 30,
      defaultValue: 50000,
      templatePath: "/templates/service-agreement.pdf"
    },
    {
      id: 2,
      name: "Software Licensing",
      category: "Technology",
      description: "Software license and usage agreement",
      duration: 24,
      isActive: true,
      billable: true,
      autoRenewal: true,
      noticeRequired: 60,
      defaultValue: 25000,
      templatePath: "/templates/software-license.pdf"
    },
    {
      id: 3,
      name: "Equipment Lease",
      category: "Asset Management",
      description: "Equipment leasing contract",
      duration: 36,
      isActive: true,
      billable: true,
      autoRenewal: false,
      noticeRequired: 90,
      defaultValue: 120000,
      templatePath: "/templates/equipment-lease.pdf"
    },
    {
      id: 4,
      name: "Consulting Agreement",
      category: "Professional Services",
      description: "Management consulting contract",
      duration: 6,
      isActive: true,
      billable: true,
      autoRenewal: false,
      noticeRequired: 15,
      defaultValue: 35000,
      templatePath: "/templates/consulting-agreement.pdf"
    },
    {
      id: 5,
      name: "Maintenance Contract",
      category: "Support Services",
      description: "Ongoing maintenance and support",
      duration: 12,
      isActive: true,
      billable: true,
      autoRenewal: true,
      noticeRequired: 30,
      defaultValue: 18000,
      templatePath: "/templates/maintenance-contract.pdf"
    },
    {
      id: 6,
      name: "Partnership Agreement",
      category: "Strategic Partnership",
      description: "Business partnership contract",
      duration: 60,
      isActive: true,
      billable: false,
      autoRenewal: false,
      noticeRequired: 180,
      defaultValue: 0,
      templatePath: "/templates/partnership-agreement.pdf"
    },
    {
      id: 7,
      name: "Employment Contract",
      category: "Human Resources",
      description: "Employee employment agreement",
      duration: 0,
      isActive: false,
      billable: false,
      autoRenewal: false,
      noticeRequired: 30,
      defaultValue: 0,
      templatePath: "/templates/employment-contract.pdf"
    }
  ])

  // Filter contract types based on search and category
  const filteredContracts = contractTypes.filter(contract => {
    const matchesSearch = searchTerm === "" || 
      contract.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contract.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "" || contract.category === categoryFilter
    
    return matchesSearch && matchesCategory
  })

  const handleCreateContract = () => {
    setSelectedContract(null)
    openContractModal()
  }

  const handleEditContract = (contract) => {
    setSelectedContract(contract)
    openContractModal()
  }

  const handleDeleteContract = (contractId) => {
    setContractTypes(prev => prev.filter(contract => contract.id !== contractId))
  }

  const handleToggleStatus = (contractId) => {
    setContractTypes(prev => prev.map(contract => 
      contract.id === contractId ? { ...contract, isActive: !contract.isActive } : contract
    ))
  }

  const getCategoryColor = (category) => {
    switch (category) {
      case "Professional Services": return "blue"
      case "Technology": return "purple"
      case "Asset Management": return "green"
      case "Support Services": return "orange"
      case "Strategic Partnership": return "teal"
      case "Human Resources": return "red"
      default: return "gray"
    }
  }

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Professional Services": return <IconBriefcase size={16} />
      case "Technology": return <IconFileText size={16} />
      case "Asset Management": return <IconContract size={16} />
      case "Support Services": return <IconUsers size={16} />
      case "Strategic Partnership": return <IconUsers size={16} />
      case "Human Resources": return <IconBriefcase size={16} />
      default: return <IconFileText size={16} />
    }
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES'
    }).format(amount)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Contract Types</h1>
          <p className="text-gray-600">Manage contract types and templates</p>
        </div>
        <Button 
          leftSection={<IconPlus size={16} />}
          onClick={handleCreateContract}
          color="#a33da1"
        >
          Add Contract Type
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-900">Total Types</p>
              <p className="text-2xl font-bold text-blue-700">{contractTypes.length}</p>
            </div>
            <IconContract className="text-blue-600" size={32} />
          </div>
        </div>
        <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-900">Active Types</p>
              <p className="text-2xl font-bold text-green-700">{contractTypes.filter(c => c.isActive).length}</p>
            </div>
            <IconUsers className="text-green-600" size={32} />
          </div>
        </div>
        <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-900">Billable Types</p>
              <p className="text-2xl font-bold text-purple-700">{contractTypes.filter(c => c.billable).length}</p>
            </div>
            <IconCurrencyDollar className="text-purple-600" size={32} />
          </div>
        </div>
        <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-orange-900">Auto-Renewal</p>
              <p className="text-2xl font-bold text-orange-700">{contractTypes.filter(c => c.autoRenewal).length}</p>
            </div>
            <IconCalendarEvent className="text-orange-600" size={32} />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <TextInput
            placeholder="Search contract types..."
            leftSection={<IconSearch size={16} />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1"
            variant="filled"
          />
          <Select
            placeholder="Filter by category"
            value={categoryFilter}
            onChange={(value) => setCategoryFilter(value || "")}
            data={[
              { value: "", label: "All Categories" },
              { value: "Professional Services", label: "Professional Services" },
              { value: "Technology", label: "Technology" },
              { value: "Asset Management", label: "Asset Management" },
              { value: "Support Services", label: "Support Services" },
              { value: "Strategic Partnership", label: "Strategic Partnership" },
              { value: "Human Resources", label: "Human Resources" }
            ]}
            className="sm:w-64"
            variant="filled"
          />
        </div>

        {/* Contract Types Table */}
        <Table striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Contract Type</Table.Th>
              <Table.Th>Category</Table.Th>
              <Table.Th>Duration (Months)</Table.Th>
              <Table.Th>Default Value</Table.Th>
              <Table.Th>Notice Period</Table.Th>
              <Table.Th>Properties</Table.Th>
              <Table.Th>Status</Table.Th>
              <Table.Th>Actions</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {filteredContracts.map((contract) => (
              <Table.Tr key={contract.id}>
                <Table.Td>
                  <div>
                    <Text fw={500}>{contract.name}</Text>
                    <Text size="sm" c="dimmed">{contract.description}</Text>
                  </div>
                </Table.Td>
                <Table.Td>
                  <Badge 
                    color={getCategoryColor(contract.category)} 
                    variant="light"
                    leftSection={getCategoryIcon(contract.category)}
                  >
                    {contract.category}
                  </Badge>
                </Table.Td>
                <Table.Td>
                  {contract.duration === 0 ? "Permanent" : `${contract.duration} months`}
                </Table.Td>
                <Table.Td>
                  {contract.billable ? formatCurrency(contract.defaultValue) : "N/A"}
                </Table.Td>
                <Table.Td>{contract.noticeRequired} days</Table.Td>
                <Table.Td>
                  <Group gap="xs">
                    {contract.billable && (
                      <Badge size="xs" color="green" variant="light">Billable</Badge>
                    )}
                    {contract.autoRenewal && (
                      <Badge size="xs" color="blue" variant="light">Auto-Renewal</Badge>
                    )}
                  </Group>
                </Table.Td>
                <Table.Td>
                  <Switch
                    checked={contract.isActive}
                    onChange={() => handleToggleStatus(contract.id)}
                    color="#a33da1"
                  />
                </Table.Td>
                <Table.Td>
                  <Group gap="xs">
                    <ActionIcon 
                      variant="light" 
                      color="orange"
                      onClick={() => handleEditContract(contract)}
                    >
                      <IconEdit size={16} />
                    </ActionIcon>
                    <ActionIcon 
                      variant="light" 
                      color="red"
                      onClick={() => handleDeleteContract(contract.id)}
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

      {/* Create/Edit Contract Type Drawer */}
      <Drawer
        opened={contractModalOpened}
        onClose={closeContractModal}
        title={selectedContract ? "Edit Contract Type" : "Create Contract Type"}
        position="right"
        size="lg"
      >
        <Stack gap="md">
          <Grid>
            <Grid.Col span={8}>
              <TextInput
                label="Contract Type Name"
                placeholder="Enter contract type name"
                required
                defaultValue={selectedContract?.name || ""}
                variant="filled"
              />
            </Grid.Col>
            <Grid.Col span={4}>
              <Select
                label="Category"
                data={[
                  { value: "Professional Services", label: "Professional Services" },
                  { value: "Technology", label: "Technology" },
                  { value: "Asset Management", label: "Asset Management" },
                  { value: "Support Services", label: "Support Services" },
                  { value: "Strategic Partnership", label: "Strategic Partnership" },
                  { value: "Human Resources", label: "Human Resources" }
                ]}
                defaultValue={selectedContract?.category || "Professional Services"}
                required
                variant="filled"
              />
            </Grid.Col>
          </Grid>

          <Textarea
            label="Description"
            placeholder="Enter contract description"
            defaultValue={selectedContract?.description || ""}
            minRows={2}
            variant="filled"
          />

          <Grid>
            <Grid.Col span={6}>
              <NumberInput
                label="Duration (Months)"
                placeholder="0 for permanent"
                defaultValue={selectedContract?.duration || 12}
                min={0}
                description="0 means permanent contract"
                variant="filled"
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <NumberInput
                label="Notice Period (Days)"
                placeholder="Enter notice period"
                defaultValue={selectedContract?.noticeRequired || 30}
                min={0}
                variant="filled"
              />
            </Grid.Col>
          </Grid>

          <Grid>
            <Grid.Col span={6}>
              <NumberInput
                label="Default Value"
                placeholder="Enter default contract value"
                defaultValue={selectedContract?.defaultValue || 0}
                min={0}
                prefix="KES "
                thousandSeparator=","
                variant="filled"
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Template Path"
                placeholder="/templates/contract-template.pdf"
                defaultValue={selectedContract?.templatePath || ""}
                variant="filled"
              />
            </Grid.Col>
          </Grid>

          <Group>
            <Switch
              label="Billable Contract"
              defaultChecked={selectedContract?.billable ?? true}
              color="#a33da1"
            />
            <Switch
              label="Auto-Renewal"
              defaultChecked={selectedContract?.autoRenewal ?? false}
              color="#a33da1"
            />
            <Switch
              label="Active"
              defaultChecked={selectedContract?.isActive ?? true}
              color="#a33da1"
            />
          </Group>

          <Divider />

          <Group justify="flex-end">
            <Button variant="outline" color="#ff6900" onClick={closeContractModal}>
              Cancel
            </Button>
            <Button color="#a33da1">
              {selectedContract ? "Update Contract Type" : "Create Contract Type"}
            </Button>
          </Group>
        </Stack>
      </Drawer>
      </div>
    </DashboardLayout>
  )
}
