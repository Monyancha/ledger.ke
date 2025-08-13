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
  ColorPicker,
  Textarea
} from "@mantine/core"
import { 
  IconPlus, 
  IconSearch, 
  IconEdit, 
  IconTrash,
  IconCategory,
  IconTag,
  IconCheck,
  IconX,
  IconPalette
} from "@tabler/icons-react"
import { useDisclosure } from "@mantine/hooks"
import DashboardLayout from "@/components/layout/dashboard-layout"

export default function CategoryPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("")
  const [categoryModalOpened, { open: openCategoryModal, close: closeCategoryModal }] = useDisclosure(false)
  const [selectedCategory, setSelectedCategory] = useState<any>(null)

  // Sample categories data
  const [categories, setCategories] = useState([
    {
      id: 1,
      name: "Office Supplies",
      type: "Expense",
      description: "Office stationery and supplies",
      color: "#3B82F6",
      isActive: true,
      parentCategory: null,
      itemCount: 25
    },
    {
      id: 2,
      name: "Software & Licenses",
      type: "Expense", 
      description: "Software subscriptions and licenses",
      color: "#8B5CF6",
      isActive: true,
      parentCategory: null,
      itemCount: 12
    },
    {
      id: 3,
      name: "Marketing",
      type: "Expense",
      description: "Marketing and advertising expenses",
      color: "#EF4444",
      isActive: true,
      parentCategory: null,
      itemCount: 18
    },
    {
      id: 4,
      name: "Consulting Services",
      type: "Income",
      description: "Professional consulting services",
      color: "#10B981",
      isActive: true,
      parentCategory: null,
      itemCount: 8
    },
    {
      id: 5,
      name: "Product Sales",
      type: "Income",
      description: "Revenue from product sales",
      color: "#F59E0B",
      isActive: true,
      parentCategory: null,
      itemCount: 45
    },
    {
      id: 6,
      name: "Travel & Transport",
      type: "Expense",
      description: "Travel and transportation costs",
      color: "#EC4899",
      isActive: true,
      parentCategory: null,
      itemCount: 15
    },
    {
      id: 7,
      name: "Equipment",
      type: "Asset",
      description: "Office and business equipment",
      color: "#6366F1",
      isActive: false,
      parentCategory: null,
      itemCount: 8
    }
  ])

  // Filter categories based on search and type
  const filteredCategories = categories.filter(category => {
    const matchesSearch = searchTerm === "" || 
      category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      category.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === "" || category.type === typeFilter
    
    return matchesSearch && matchesType
  })

  const handleCreateCategory = () => {
    setSelectedCategory(null)
    openCategoryModal()
  }

  const handleEditCategory = (category) => {
    setSelectedCategory(category)
    openCategoryModal()
  }

  const handleDeleteCategory = (categoryId) => {
    setCategories(prev => prev.filter(category => category.id !== categoryId))
  }

  const handleToggleStatus = (categoryId) => {
    setCategories(prev => prev.map(category => 
      category.id === categoryId ? { ...category, isActive: !category.isActive } : category
    ))
  }

  const getTypeColor = (type) => {
    switch (type) {
      case "Income": return "green"
      case "Expense": return "red"
      case "Asset": return "blue"
      case "Liability": return "orange"
      default: return "gray"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
          <p className="text-gray-600">Manage item and transaction categories</p>
        </div>
        <Button 
          leftSection={<IconPlus size={16} />}
          onClick={handleCreateCategory}
          color="#a33da1"
        >
          Add Category
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-900">Total Categories</p>
              <p className="text-2xl font-bold text-blue-700">{categories.length}</p>
            </div>
            <IconCategory className="text-blue-600" size={32} />
          </div>
        </div>
        <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-900">Income Categories</p>
              <p className="text-2xl font-bold text-green-700">{categories.filter(c => c.type === "Income").length}</p>
            </div>
            <IconTag className="text-green-600" size={32} />
          </div>
        </div>
        <div className="bg-red-50 rounded-xl p-4 border-l-4 border-red-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-red-900">Expense Categories</p>
              <p className="text-2xl font-bold text-red-700">{categories.filter(c => c.type === "Expense").length}</p>
            </div>
            <IconTag className="text-red-600" size={32} />
          </div>
        </div>
        <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-500" style={{ borderRadius: '10px' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-900">Active Categories</p>
              <p className="text-2xl font-bold text-purple-700">{categories.filter(c => c.isActive).length}</p>
            </div>
            <IconCheck className="text-purple-600" size={32} />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <TextInput
            placeholder="Search categories..."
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
              { value: "Income", label: "Income" },
              { value: "Expense", label: "Expense" },
              { value: "Asset", label: "Asset" },
              { value: "Liability", label: "Liability" }
            ]}
            className="sm:w-48"
            variant="filled"
          />
        </div>

        {/* Categories Table */}
        <Table striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Category Name</Table.Th>
              <Table.Th>Type</Table.Th>
              <Table.Th>Description</Table.Th>
              <Table.Th>Color</Table.Th>
              <Table.Th>Items Count</Table.Th>
              <Table.Th>Status</Table.Th>
              <Table.Th>Actions</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {filteredCategories.map((category) => (
              <Table.Tr key={category.id}>
                <Table.Td>
                  <Text fw={500}>{category.name}</Text>
                </Table.Td>
                <Table.Td>
                  <Badge color={getTypeColor(category.type)} variant="light">
                    {category.type}
                  </Badge>
                </Table.Td>
                <Table.Td>{category.description}</Table.Td>
                <Table.Td>
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: category.color }}
                    />
                    <Text size="sm">{category.color}</Text>
                  </div>
                </Table.Td>
                <Table.Td>{category.itemCount}</Table.Td>
                <Table.Td>
                  <Switch
                    checked={category.isActive}
                    onChange={() => handleToggleStatus(category.id)}
                    color="#a33da1"
                  />
                </Table.Td>
                <Table.Td>
                  <Group gap="xs">
                    <ActionIcon 
                      variant="light" 
                      color="orange"
                      onClick={() => handleEditCategory(category)}
                    >
                      <IconEdit size={16} />
                    </ActionIcon>
                    <ActionIcon 
                      variant="light" 
                      color="red"
                      onClick={() => handleDeleteCategory(category.id)}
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

      {/* Create/Edit Category Drawer */}
      <Drawer
        opened={categoryModalOpened}
        onClose={closeCategoryModal}
        title={selectedCategory ? "Edit Category" : "Create Category"}
        position="right"
        size="md"
      >
        <Stack gap="md">
          <TextInput
            label="Category Name"
            placeholder="Enter category name"
            required
            defaultValue={selectedCategory?.name || ""}
            variant="filled"
          />

          <Select
            label="Category Type"
            data={[
              { value: "Income", label: "Income" },
              { value: "Expense", label: "Expense" },
              { value: "Asset", label: "Asset" },
              { value: "Liability", label: "Liability" }
            ]}
            defaultValue={selectedCategory?.type || "Expense"}
            required
            variant="filled"
          />

          <Textarea
            label="Description"
            placeholder="Enter category description"
            defaultValue={selectedCategory?.description || ""}
            minRows={2}
            variant="filled"
          />

          <div>
            <Text size="sm" fw={500} mb="xs">Category Color</Text>
            <ColorPicker
              defaultValue={selectedCategory?.color || "#3B82F6"}
              size="lg"
              swatches={[
                '#3B82F6', '#8B5CF6', '#EF4444', '#10B981', 
                '#F59E0B', '#EC4899', '#6366F1', '#84CC16'
              ]}
            />
          </div>

          <Select
            label="Parent Category"
            placeholder="Select parent category (optional)"
            data={categories
              .filter(c => c.id !== selectedCategory?.id)
              .map(c => ({ value: c.id.toString(), label: c.name }))
            }
            clearable
            variant="filled"
          />

          <Switch
            label="Active"
            description="Enable this category for use"
            defaultChecked={selectedCategory?.isActive ?? true}
            color="#a33da1"
          />

          <Divider />

          <Group justify="flex-end">
            <Button variant="outline" color="#ff6900" onClick={closeCategoryModal}>
              Cancel
            </Button>
            <Button color="#a33da1">
              {selectedCategory ? "Update Category" : "Create Category"}
            </Button>
          </Group>
        </Stack>
      </Drawer>
      </div>
    </DashboardLayout>
  )
}
