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
  IconPackage,
  IconBox
} from "@tabler/icons-react"
import DashboardLayout from "../../../components/layout/dashboard-layout"

export default function ProductStockPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [lowStockOnly, setLowStockOnly] = useState(false)

  // Sample product stock data
  const [products, setProducts] = useState([
    {
      id: 1,
      sku: "PRD-001",
      name: "Office Chair - Executive",
      category: "Furniture",
      currentStock: 25,
      minStock: 10,
      maxStock: 100,
      unitPrice: 250,
      totalValue: 6250,
      supplier: "Office Furniture Co",
      lastRestocked: "2024-01-15",
      status: "In Stock"
    },
    {
      id: 2,
      sku: "PRD-002",
      name: "Laptop - Business Series",
      category: "Electronics",
      currentStock: 8,
      minStock: 15,
      maxStock: 50,
      unitPrice: 1200,
      totalValue: 9600,
      supplier: "Tech Supplies Ltd",
      lastRestocked: "2024-01-20",
      status: "Low Stock"
    },
    {
      id: 3,
      sku: "PRD-003",
      name: "Printer Paper A4",
      category: "Office Supplies",
      currentStock: 150,
      minStock: 50,
      maxStock: 500,
      unitPrice: 5,
      totalValue: 750,
      supplier: "Paper Solutions",
      lastRestocked: "2024-01-25",
      status: "In Stock"
    },
    {
      id: 4,
      sku: "PRD-004",
      name: "Wireless Mouse",
      category: "Electronics",
      currentStock: 0,
      minStock: 20,
      maxStock: 100,
      unitPrice: 35,
      totalValue: 0,
      supplier: "Tech Accessories Inc",
      lastRestocked: "2023-12-15",
      status: "Out of Stock"
    },
    {
      id: 5,
      sku: "PRD-005",
      name: "Conference Table",
      category: "Furniture",
      currentStock: 3,
      minStock: 5,
      maxStock: 20,
      unitPrice: 800,
      totalValue: 2400,
      supplier: "Office Furniture Co",
      lastRestocked: "2024-01-10",
      status: "Low Stock"
    }
  ])

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = searchTerm === "" || 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "" || product.category === categoryFilter
    const matchesStatus = statusFilter === "" || product.status === statusFilter
    const matchesLowStock = !lowStockOnly || product.currentStock <= product.minStock
    
    return matchesSearch && matchesCategory && matchesStatus && matchesLowStock
  })

  // Calculate summary
  const totalProducts = filteredProducts.length
  const totalValue = filteredProducts.reduce((sum, product) => sum + product.totalValue, 0)
  const inStockCount = filteredProducts.filter(p => p.status === "In Stock").length
  const lowStockCount = filteredProducts.filter(p => p.status === "Low Stock").length
  const outOfStockCount = filteredProducts.filter(p => p.status === "Out of Stock").length

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "In Stock": return "green"
      case "Low Stock": return "orange"
      case "Out of Stock": return "red"
      default: return "gray"
    }
  }

  const getCategoryColor = (category) => {
    switch (category) {
      case "Furniture": return "blue"
      case "Electronics": return "purple"
      case "Office Supplies": return "green"
      default: return "gray"
    }
  }

  const getUniqueCategories = () => {
    return [...new Set(products.map(product => product.category))]
  }

  const getStockLevel = (current, min, max) => {
    if (current === 0) return { level: "Empty", color: "red" }
    if (current <= min) return { level: "Low", color: "orange" }
    if (current >= max * 0.8) return { level: "High", color: "blue" }
    return { level: "Normal", color: "green" }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Product Stock Report</h1>
            <p className="text-gray-600">Comprehensive inventory and stock level management</p>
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
                <Text size="sm" weight={500} color="dimmed">Total Products</Text>
                <Text size="xl" weight={700}>{totalProducts}</Text>
              </div>
              <IconPackage className="text-blue-600" size={32} />
            </div>
          </Card>
          <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <Text size="sm" weight={500} color="dimmed">Total Stock Value</Text>
                <Text size="xl" weight={700}>{formatCurrency(totalValue)}</Text>
              </div>
              <IconCurrencyDollar className="text-green-600" size={32} />
            </div>
          </Card>
          <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <Text size="sm" weight={500} color="dimmed">Low Stock Items</Text>
                <Text size="xl" weight={700} color="orange">{lowStockCount}</Text>
              </div>
              <IconTrendingDown className="text-orange-600" size={32} />
            </div>
          </Card>
          <Card shadow="sm" padding="lg" radius="md" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <Text size="sm" weight={500} color="dimmed">Out of Stock</Text>
                <Text size="xl" weight={700} color="red">{outOfStockCount}</Text>
              </div>
              <IconBox className="text-red-600" size={32} />
            </div>
          </Card>
        </div>

        {/* Stock Status Distribution */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          <Text size="lg" weight={600} mb="md">Stock Status Distribution</Text>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <Text size="sm" weight={500}>In Stock</Text>
                <Text size="sm" color="green">{inStockCount}</Text>
              </div>
              <Progress value={(inStockCount / totalProducts) * 100} color="green" size="lg" radius="xl" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <Text size="sm" weight={500}>Low Stock</Text>
                <Text size="sm" color="orange">{lowStockCount}</Text>
              </div>
              <Progress value={(lowStockCount / totalProducts) * 100} color="orange" size="lg" radius="xl" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <Text size="sm" weight={500}>Out of Stock</Text>
                <Text size="sm" color="red">{outOfStockCount}</Text>
              </div>
              <Progress value={(outOfStockCount / totalProducts) * 100} color="red" size="lg" radius="xl" />
            </div>
          </div>
        </Paper>

        {/* Filters */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          <Grid>
            <Grid.Col span={12} md={3}>
              <TextInput
                placeholder="Search products..."
                leftSection={<IconSearch size={16} />}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Grid.Col>
            <Grid.Col span={6} md={2}>
              <Select
                placeholder="Category"
                value={categoryFilter}
                onChange={(value) => setCategoryFilter(value || "")}
                data={[
                  { value: "", label: "All Categories" },
                  ...getUniqueCategories().map(category => ({
                    value: category,
                    label: category
                  }))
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
                  { value: "In Stock", label: "In Stock" },
                  { value: "Low Stock", label: "Low Stock" },
                  { value: "Out of Stock", label: "Out of Stock" }
                ]}
              />
            </Grid.Col>
            <Grid.Col span={6} md={2}>
              <Select
                placeholder="Stock Level"
                value={lowStockOnly ? "low" : ""}
                onChange={(value) => setLowStockOnly(value === "low")}
                data={[
                  { value: "", label: "All Items" },
                  { value: "low", label: "Low Stock Only" }
                ]}
              />
            </Grid.Col>
            <Grid.Col span={12} md={3}>
              <Button 
                fullWidth
                leftSection={<IconFilter size={16} />}
                variant="outline"
                color="#a33da1"
              >
                Apply Filters
              </Button>
            </Grid.Col>
          </Grid>
        </Paper>

        {/* Products Table */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          <Table striped highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>SKU</Table.Th>
                <Table.Th>Product Name</Table.Th>
                <Table.Th>Category</Table.Th>
                <Table.Th>Current Stock</Table.Th>
                <Table.Th>Min/Max Stock</Table.Th>
                <Table.Th>Unit Price</Table.Th>
                <Table.Th>Total Value</Table.Th>
                <Table.Th>Supplier</Table.Th>
                <Table.Th>Last Restocked</Table.Th>
                <Table.Th>Status</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filteredProducts.map((product) => (
                <Table.Tr key={product.id}>
                  <Table.Td>
                    <Text size="sm" weight={500}>{product.sku}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{product.name}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Badge 
                      color={getCategoryColor(product.category)} 
                      variant="light"
                    >
                      {product.category}
                    </Badge>
                  </Table.Td>
                  <Table.Td>
                    <div className="flex items-center space-x-2">
                      <Text size="sm" weight={600}>{product.currentStock}</Text>
                      <Badge 
                        size="xs"
                        color={getStockLevel(product.currentStock, product.minStock, product.maxStock).color}
                        variant="filled"
                      >
                        {getStockLevel(product.currentStock, product.minStock, product.maxStock).level}
                      </Badge>
                    </div>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm" color="dimmed">{product.minStock} / {product.maxStock}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{formatCurrency(product.unitPrice)}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text weight={600} color={product.totalValue > 0 ? "green" : "red"}>
                      {formatCurrency(product.totalValue)}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{product.supplier}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{new Date(product.lastRestocked).toLocaleDateString()}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Badge 
                      color={getStatusColor(product.status)} 
                      variant="filled"
                    >
                      {product.status}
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
                <Text size="sm" color="dimmed">{filteredProducts.length} products</Text>
              </Grid.Col>
              <Grid.Col span={12} md={6}>
                <div className="flex justify-end space-x-6">
                  <div>
                    <Text size="sm" color="dimmed">Total Value:</Text>
                    <Text weight={600}>{formatCurrency(totalValue)}</Text>
                  </div>
                  <div>
                    <Text size="sm" color="dimmed">Avg Value/Product:</Text>
                    <Text weight={600}>{formatCurrency(totalValue / Math.max(totalProducts, 1))}</Text>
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
