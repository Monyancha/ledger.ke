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
  Textarea
} from "@mantine/core"
import { 
  IconPlus, 
  IconSearch, 
  IconEdit, 
  IconTrash,
  IconRuler,
  IconScale,
  IconCheck,
  IconX,
  IconWeight,
  IconRuler3
} from "@tabler/icons-react"
import { useDisclosure } from "@mantine/hooks"
import DashboardLayout from "@/components/layout/dashboard-layout"

export default function UnitsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("")
  const [unitModalOpened, { open: openUnitModal, close: closeUnitModal }] = useDisclosure(false)
  const [selectedUnit, setSelectedUnit] = useState<any>(null)

  // Sample units data
  const [units, setUnits] = useState([
    {
      id: 1,
      name: "Piece",
      symbol: "pcs",
      type: "Count",
      description: "Individual items or pieces",
      isActive: true,
      baseUnit: null,
      conversionFactor: 1
    },
    {
      id: 2,
      name: "Kilogram",
      symbol: "kg", 
      type: "Weight",
      description: "Weight measurement in kilograms",
      isActive: true,
      baseUnit: null,
      conversionFactor: 1
    },
    {
      id: 3,
      name: "Gram",
      symbol: "g",
      type: "Weight",
      description: "Weight measurement in grams",
      isActive: true,
      baseUnit: "Kilogram",
      conversionFactor: 0.001
    },
    {
      id: 4,
      name: "Meter",
      symbol: "m",
      type: "Length",
      description: "Length measurement in meters",
      isActive: true,
      baseUnit: null,
      conversionFactor: 1
    },
    {
      id: 5,
      name: "Centimeter",
      symbol: "cm",
      type: "Length",
      description: "Length measurement in centimeters",
      isActive: true,
      baseUnit: "Meter",
      conversionFactor: 0.01
    },
    {
      id: 6,
      name: "Liter",
      symbol: "L",
      type: "Volume",
      description: "Volume measurement in liters",
      isActive: true,
      baseUnit: null,
      conversionFactor: 1
    },
    {
      id: 7,
      name: "Milliliter",
      symbol: "mL",
      type: "Volume",
      description: "Volume measurement in milliliters",
      isActive: true,
      baseUnit: "Liter",
      conversionFactor: 0.001
    },
    {
      id: 8,
      name: "Box",
      symbol: "box",
      type: "Packaging",
      description: "Items packaged in boxes",
      isActive: true,
      baseUnit: null,
      conversionFactor: 1
    },
    {
      id: 9,
      name: "Dozen",
      symbol: "doz",
      type: "Count",
      description: "Set of 12 items",
      isActive: true,
      baseUnit: "Piece",
      conversionFactor: 12
    },
    {
      id: 10,
      name: "Hour",
      symbol: "hr",
      type: "Time",
      description: "Time measurement in hours",
      isActive: false,
      baseUnit: null,
      conversionFactor: 1
    }
  ])

  // Filter units based on search and type
  const filteredUnits = units.filter(unit => {
    const matchesSearch = searchTerm === "" || 
      unit.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      unit.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      unit.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === "" || unit.type === typeFilter
    
    return matchesSearch && matchesType
  })

  const handleCreateUnit = () => {
    setSelectedUnit(null)
    openUnitModal()
  }

  const handleEditUnit = (unit) => {
    setSelectedUnit(unit)
    openUnitModal()
  }

  const handleDeleteUnit = (unitId) => {
    setUnits(prev => prev.filter(unit => unit.id !== unitId))
  }

  const handleToggleStatus = (unitId) => {
    setUnits(prev => prev.map(unit => 
      unit.id === unitId ? { ...unit, isActive: !unit.isActive } : unit
    ))
  }

  const getTypeColor = (type) => {
    switch (type) {
      case "Weight": return "blue"
      case "Length": return "green"
      case "Volume": return "purple"
      case "Count": return "orange"
      case "Packaging": return "teal"
      case "Time": return "red"
      default: return "gray"
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case "Weight": return <IconWeight size={20} />
      case "Length": return <IconRuler size={20} />
      case "Volume": return <IconScale size={20} />
      case "Count": return <IconRuler3 size={20} />
      case "Packaging": return <IconRuler size={20} />
      case "Time": return <IconRuler size={20} />
      default: return <IconRuler size={20} />
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Units of Measurement</h1>
          <p className="text-gray-600">Manage units for products and services</p>
        </div>
        <Button 
          leftSection={<IconPlus size={16} />}
          onClick={handleCreateUnit}
          color="#a33da1"
        >
          Add Unit
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-900">Total Units</p>
              <p className="text-2xl font-bold text-blue-700">{units.length}</p>
            </div>
            <IconRuler className="text-blue-600" size={32} />
          </div>
        </div>
        <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-900">Active Units</p>
              <p className="text-2xl font-bold text-green-700">{units.filter(u => u.isActive).length}</p>
            </div>
            <IconCheck className="text-green-600" size={32} />
          </div>
        </div>
        <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-900">Base Units</p>
              <p className="text-2xl font-bold text-purple-700">{units.filter(u => !u.baseUnit).length}</p>
            </div>
            <IconScale className="text-purple-600" size={32} />
          </div>
        </div>
        <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-orange-900">Derived Units</p>
              <p className="text-2xl font-bold text-orange-700">{units.filter(u => u.baseUnit).length}</p>
            </div>
            <IconWeight className="text-orange-600" size={32} />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <TextInput
            placeholder="Search units..."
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
              { value: "Weight", label: "Weight" },
              { value: "Length", label: "Length" },
              { value: "Volume", label: "Volume" },
              { value: "Count", label: "Count" },
              { value: "Packaging", label: "Packaging" },
              { value: "Time", label: "Time" }
            ]}
            className="sm:w-48"
            variant="filled"
          />
        </div>

        {/* Units Table */}
        <Table striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Unit Name</Table.Th>
              <Table.Th>Symbol</Table.Th>
              <Table.Th>Type</Table.Th>
              <Table.Th>Description</Table.Th>
              <Table.Th>Base Unit</Table.Th>
              <Table.Th>Conversion Factor</Table.Th>
              <Table.Th>Status</Table.Th>
              <Table.Th>Actions</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {filteredUnits.map((unit) => (
              <Table.Tr key={unit.id}>
                <Table.Td>
                  <div className="flex items-center gap-2">
                    {getTypeIcon(unit.type)}
                    <Text fw={500}>{unit.name}</Text>
                  </div>
                </Table.Td>
                <Table.Td>
                  <Badge color="#a33da1" variant="outline">{unit.symbol}</Badge>
                </Table.Td>
                <Table.Td>
                  <Badge color={getTypeColor(unit.type)} variant="light">
                    {unit.type}
                  </Badge>
                </Table.Td>
                <Table.Td>{unit.description}</Table.Td>
                <Table.Td>{unit.baseUnit || "-"}</Table.Td>
                <Table.Td>{unit.conversionFactor}</Table.Td>
                <Table.Td>
                  <Switch
                    checked={unit.isActive}
                    onChange={() => handleToggleStatus(unit.id)}
                    color="#a33da1"
                  />
                </Table.Td>
                <Table.Td>
                  <Group gap="xs">
                    <ActionIcon 
                      variant="light" 
                      color="orange"
                      onClick={() => handleEditUnit(unit)}
                    >
                      <IconEdit size={16} />
                    </ActionIcon>
                    <ActionIcon 
                      variant="light" 
                      color="red"
                      onClick={() => handleDeleteUnit(unit.id)}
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

      {/* Create/Edit Unit Drawer */}
      <Drawer
        opened={unitModalOpened}
        onClose={closeUnitModal}
        title={selectedUnit ? "Edit Unit" : "Create Unit"}
        position="right"
        size="md"
      >
        <Stack gap="md">
          <Grid>
            <Grid.Col span={8}>
              <TextInput
                label="Unit Name"
                placeholder="Enter unit name"
                required
                defaultValue={selectedUnit?.name || ""}
                variant="filled"
              />
            </Grid.Col>
            <Grid.Col span={4}>
              <TextInput
                label="Symbol"
                placeholder="kg"
                required
                defaultValue={selectedUnit?.symbol || ""}
                variant="filled"
              />
            </Grid.Col>
          </Grid>

          <Select
            label="Unit Type"
            data={[
              { value: "Weight", label: "Weight" },
              { value: "Length", label: "Length" },
              { value: "Volume", label: "Volume" },
              { value: "Count", label: "Count" },
              { value: "Packaging", label: "Packaging" },
              { value: "Time", label: "Time" }
            ]}
            defaultValue={selectedUnit?.type || "Count"}
            required
            variant="filled"
          />

          <Textarea
            label="Description"
            placeholder="Enter unit description"
            defaultValue={selectedUnit?.description || ""}
            minRows={2}
            variant="filled"
          />

          <Grid>
            <Grid.Col span={6}>
              <Select
                label="Base Unit"
                placeholder="Select base unit (optional)"
                data={units
                  .filter(u => u.id !== selectedUnit?.id && !u.baseUnit)
                  .map(u => ({ value: u.name, label: `${u.name} (${u.symbol})` }))
                }
                clearable
                defaultValue={selectedUnit?.baseUnit || ""}
                variant="filled"
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Conversion Factor"
                placeholder="1.0"
                type="number"
                step="0.001"
                defaultValue={selectedUnit?.conversionFactor || 1}
                variant="filled"
              />
            </Grid.Col>
          </Grid>

          <Switch
            label="Active"
            description="Enable this unit for use"
            defaultChecked={selectedUnit?.isActive ?? true}
            color="#a33da1"
          />

          <Divider />

          <Group justify="flex-end">
            <Button variant="outline" color="#ff6900" onClick={closeUnitModal}>
              Cancel
            </Button>
            <Button color="#a33da1">
              {selectedUnit ? "Update Unit" : "Create Unit"}
            </Button>
          </Group>
        </Stack>
      </Drawer>
      </div>
    </DashboardLayout>
  )
}
