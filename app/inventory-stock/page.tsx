"use client";

import React from "react";
import DashboardLayout from "@/components/layout/dashboard-layout";
import { 
  Button, 
  Table, 
  Badge, 
  Tabs, 
  Paper,
  TextInput,
  Select,
  Drawer,
  ActionIcon,
  Menu,
  NumberInput,
  Textarea,
  Divider,
  Grid,
  Switch,
  Progress
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { 
  IconPlus,
  IconDownload,
  IconDots,
  IconEdit,
  IconTrash,
  IconEye,
  IconPackage,
  IconAlertTriangle,
  IconTrendingUp,
  IconTrendingDown,
  IconRefresh,
  IconBarcode
} from "@tabler/icons-react";
import { useState } from "react";

interface StockItem {
  id: string;
  sku: string;
  itemName: string;
  category: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  unitPrice: number;
  totalValue: number;
  location: string;
  supplier: string;
  lastUpdated: string;
  status: "In Stock" | "Low Stock" | "Out of Stock" | "Overstocked";
}

export default function InventoryStockPage() {
  const [stockDrawerOpened, { open: openStockDrawer, close: closeStockDrawer }] = useDisclosure(false);
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample inventory stock data
  const [stockItems, setStockItems] = useState<StockItem[]>([
    {
      id: "1",
      sku: "SKU-001",
      itemName: "Laptop Computer",
      category: "Electronics",
      currentStock: 25,
      minStock: 10,
      maxStock: 50,
      unitPrice: 85000,
      totalValue: 2125000,
      location: "Warehouse A",
      supplier: "Tech Suppliers Ltd",
      lastUpdated: "2024-12-30",
      status: "In Stock"
    },
    {
      id: "2",
      sku: "SKU-002",
      itemName: "Office Chair",
      category: "Furniture",
      currentStock: 5,
      minStock: 10,
      maxStock: 30,
      unitPrice: 12000,
      totalValue: 60000,
      location: "Warehouse B",
      supplier: "Furniture Plus",
      lastUpdated: "2024-12-29",
      status: "Low Stock"
    },
    {
      id: "3",
      sku: "SKU-003",
      itemName: "Printer Paper",
      category: "Office Supplies",
      currentStock: 0,
      minStock: 20,
      maxStock: 100,
      unitPrice: 500,
      totalValue: 0,
      location: "Storage Room",
      supplier: "Office Depot",
      lastUpdated: "2024-12-28",
      status: "Out of Stock"
    },
    {
      id: "4",
      sku: "SKU-004",
      itemName: "Desk Lamp",
      category: "Electronics",
      currentStock: 55,
      minStock: 15,
      maxStock: 40,
      unitPrice: 3500,
      totalValue: 192500,
      location: "Warehouse A",
      supplier: "Lighting Solutions",
      lastUpdated: "2024-12-31",
      status: "Overstocked"
    }
  ]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Stock": return "green";
      case "Low Stock": return "orange";
      case "Out of Stock": return "red";
      case "Overstocked": return "blue";
      default: return "gray";
    }
  };

  const getStockLevel = (current: number, min: number, max: number) => {
    const percentage = (current / max) * 100;
    return Math.min(percentage, 100);
  };

  // Filter stock items based on active tab and search
  const filteredStockItems = stockItems.filter(item => {
    const matchesSearch = item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === "all") return matchesSearch;
    if (activeTab === "low-stock") return matchesSearch && (item.status === "Low Stock" || item.status === "Out of Stock");
    if (activeTab === "in-stock") return matchesSearch && item.status === "In Stock";
    if (activeTab === "overstocked") return matchesSearch && item.status === "Overstocked";
    
    return matchesSearch;
  });

  // Calculate metrics
  const totalItems = stockItems.length;
  const lowStockItems = stockItems.filter(item => item.status === "Low Stock" || item.status === "Out of Stock").length;
  const totalValue = stockItems.reduce((sum, item) => sum + item.totalValue, 0);
  const inStockItems = stockItems.filter(item => item.status === "In Stock").length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Inventory Stock</h1>
            <p className="text-gray-600 mt-1">Monitor and manage your inventory stock levels</p>
          </div>
          <div className="flex gap-2">
            <Button 
              leftSection={<IconDownload size={16} />}
              variant="outline"
              color="#a33da1"
            >
              Export
            </Button>
            <Button 
              leftSection={<IconRefresh size={16} />}
              variant="outline"
              color="#a33da1"
            >
              Update Stock
            </Button>
            <Button 
              leftSection={<IconPlus size={16} />}
              color="#a33da1"
              onClick={openStockDrawer}
            >
              Add Item
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Items</p>
                <p className="text-2xl font-bold text-blue-700">{totalItems}</p>
              </div>
              <IconPackage className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">In Stock</p>
                <p className="text-2xl font-bold text-green-700">{inStockItems}</p>
              </div>
              <IconTrendingUp className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-red-50 rounded-xl p-4 border-l-4 border-red-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-900">Low/Out of Stock</p>
                <p className="text-2xl font-bold text-red-700">{lowStockItems}</p>
              </div>
              <IconAlertTriangle className="text-red-600" size={32} />
            </div>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-900">Total Value</p>
                <p className="text-2xl font-bold text-purple-700">{formatCurrency(totalValue)}</p>
              </div>
              <IconTrendingUp className="text-purple-600" size={32} />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Paper shadow="sm" style={{ borderRadius: '10px' }}>
          <Tabs value={activeTab} onChange={(value) => setActiveTab(value || "all")} color="#a33da1">
            <Tabs.List>
              <Tabs.Tab value="all">All Items</Tabs.Tab>
              <Tabs.Tab value="in-stock">In Stock</Tabs.Tab>
              <Tabs.Tab value="low-stock">Low/Out of Stock</Tabs.Tab>
              <Tabs.Tab value="overstocked">Overstocked</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value={activeTab} pt="md">
              <div className="p-4">
                {/* Search Bar */}
                <div className="mb-4">
                  <TextInput
                    placeholder="Search by SKU, item name, or category..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    variant="filled"
                  />
                </div>

                <Table>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>SKU</Table.Th>
                      <Table.Th>Item Name</Table.Th>
                      <Table.Th>Category</Table.Th>
                      <Table.Th>Current Stock</Table.Th>
                      <Table.Th>Stock Level</Table.Th>
                      <Table.Th>Unit Price</Table.Th>
                      <Table.Th>Total Value</Table.Th>
                      <Table.Th>Location</Table.Th>
                      <Table.Th>Status</Table.Th>
                      <Table.Th>Actions</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {filteredStockItems.map((item) => (
                      <Table.Tr key={item.id}>
                        <Table.Td>
                          <span className="font-mono font-medium">{item.sku}</span>
                        </Table.Td>
                        <Table.Td>
                          <div className="font-medium">{item.itemName}</div>
                        </Table.Td>
                        <Table.Td>
                          <div className="text-sm">{item.category}</div>
                        </Table.Td>
                        <Table.Td>
                          <div className="text-sm">
                            <div className="font-medium">{item.currentStock}</div>
                            <div className="text-gray-500">Min: {item.minStock} | Max: {item.maxStock}</div>
                          </div>
                        </Table.Td>
                        <Table.Td>
                          <div className="w-20">
                            <Progress 
                              value={getStockLevel(item.currentStock, item.minStock, item.maxStock)} 
                              color={item.currentStock <= item.minStock ? "red" : item.currentStock >= item.maxStock ? "blue" : "green"}
                              size="sm"
                              radius="md"
                            />
                          </div>
                        </Table.Td>
                        <Table.Td className="font-mono">
                          {formatCurrency(item.unitPrice)}
                        </Table.Td>
                        <Table.Td className="font-mono font-semibold">
                          {formatCurrency(item.totalValue)}
                        </Table.Td>
                        <Table.Td>
                          <div className="text-sm">{item.location}</div>
                        </Table.Td>
                        <Table.Td>
                          <Badge color={getStatusColor(item.status)} variant="light">
                            {item.status}
                          </Badge>
                        </Table.Td>
                        <Table.Td>
                          <Menu shadow="md">
                            <Menu.Target>
                              <ActionIcon variant="subtle" color="#a33da1">
                                <IconDots size={16} />
                              </ActionIcon>
                            </Menu.Target>
                            <Menu.Dropdown>
                              <Menu.Item leftSection={<IconEye size={14} />}>
                                View Details
                              </Menu.Item>
                              <Menu.Item leftSection={<IconEdit size={14} />}>
                                Edit Item
                              </Menu.Item>
                              <Menu.Item leftSection={<IconRefresh size={14} />} color="blue">
                                Update Stock
                              </Menu.Item>
                              <Menu.Item leftSection={<IconBarcode size={14} />}>
                                Generate Barcode
                              </Menu.Item>
                              <Menu.Divider />
                              <Menu.Item leftSection={<IconTrash size={14} />} color="red">
                                Delete Item
                              </Menu.Item>
                            </Menu.Dropdown>
                          </Menu>
                        </Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </div>
            </Tabs.Panel>
          </Tabs>
        </Paper>

        {/* Add Item Drawer */}
        <Drawer
          opened={stockDrawerOpened}
          onClose={closeStockDrawer}
          title="Add New Inventory Item"
          position="right"
          size="lg"
          overlayProps={{ opacity: 0.6 }}
          offset={8}
          radius="md"
        >
          <div className="space-y-6">
            {/* Item Information */}
            <div>
              <h3 className="font-semibold mb-3">Item Information</h3>
              <div className="space-y-3">
                <TextInput
                  label="SKU"
                  placeholder="SKU-005"
                  variant="filled"
                  required
                />
                <TextInput
                  label="Item Name"
                  placeholder="Item name"
                  variant="filled"
                  required
                />
                <Select
                  label="Category"
                  variant="filled"
                  data={[
                    { value: "electronics", label: "Electronics" },
                    { value: "furniture", label: "Furniture" },
                    { value: "office_supplies", label: "Office Supplies" },
                    { value: "equipment", label: "Equipment" },
                    { value: "materials", label: "Materials" }
                  ]}
                  required
                />
              </div>
            </div>

            <Divider />

            {/* Stock Details */}
            <div>
              <h3 className="font-semibold mb-3">Stock Details</h3>
              <div className="space-y-3">
                <Grid>
                  <Grid.Col span={4}>
                    <NumberInput
                      label="Current Stock"
                      placeholder="0"
                      variant="filled"
                      min={0}
                      required
                    />
                  </Grid.Col>
                  <Grid.Col span={4}>
                    <NumberInput
                      label="Minimum Stock"
                      placeholder="0"
                      variant="filled"
                      min={0}
                      required
                    />
                  </Grid.Col>
                  <Grid.Col span={4}>
                    <NumberInput
                      label="Maximum Stock"
                      placeholder="0"
                      variant="filled"
                      min={0}
                      required
                    />
                  </Grid.Col>
                </Grid>
                <NumberInput
                  label="Unit Price"
                  placeholder="0.00"
                  variant="filled"
                  min={0}
                  decimalScale={2}
                  required
                />
              </div>
            </div>

            <Divider />

            {/* Location & Supplier */}
            <div>
              <h3 className="font-semibold mb-3">Location & Supplier</h3>
              <div className="space-y-3">
                <Select
                  label="Storage Location"
                  variant="filled"
                  data={[
                    { value: "warehouse_a", label: "Warehouse A" },
                    { value: "warehouse_b", label: "Warehouse B" },
                    { value: "storage_room", label: "Storage Room" },
                    { value: "office", label: "Office" }
                  ]}
                  required
                />
                <TextInput
                  label="Supplier"
                  placeholder="Supplier name"
                  variant="filled"
                  required
                />
                <Textarea
                  label="Description"
                  placeholder="Item description"
                  variant="filled"
                  rows={3}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                color="#ff6900"
                onClick={closeStockDrawer}
                fullWidth
              >
                Cancel
              </Button>
              <Button
                color="#a33da1"
                onClick={closeStockDrawer}
                fullWidth
              >
                Add Item
              </Button>
            </div>
          </div>
        </Drawer>
      </div>
    </DashboardLayout>
  );
}
