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
  Grid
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
  IconBarcode,
  IconPhoto,
  IconTrendingUp,
  IconTrendingDown,
  IconMinus,
  IconAlertTriangle,
  IconCheck,
  IconCurrencyDollar,
  IconX
} from "@tabler/icons-react";
import { useState } from "react";

interface InventoryItem {
  id: string;
  itemCode: string;
  itemName: string;
  description: string;
  category: string;
  unit: string;
  currentStock: number;
  minimumStock: number;
  maximumStock: number;
  unitCost: number;
  sellingPrice: number;
  supplier: string;
  location: string;
  status: "Active" | "Inactive" | "Discontinued";
  lastRestocked: string;
  totalValue: number;
}

export default function InventoryItemsPage() {
  const [itemDrawerOpened, { open: openItemDrawer, close: closeItemDrawer }] = useDisclosure(false);
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample inventory items data
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([
    {
      id: "1",
      itemCode: "ITM-001",
      itemName: "Dell Laptop Computer",
      description: "Dell Inspiron 15 3000 series - Intel i5, 8GB RAM, 256GB SSD",
      category: "Electronics",
      unit: "Piece",
      currentStock: 25,
      minimumStock: 10,
      maximumStock: 50,
      unitCost: 55000,
      sellingPrice: 75000,
      supplier: "Tech Equipment Co",
      location: "Warehouse A - Section 1",
      status: "Active",
      lastRestocked: "2024-12-15",
      totalValue: 1375000
    },
    {
      id: "2",
      itemCode: "ITM-002",
      itemName: "Office Chair",
      description: "Ergonomic office chair with lumbar support",
      category: "Furniture",
      unit: "Piece",
      currentStock: 5,
      minimumStock: 15,
      maximumStock: 30,
      unitCost: 11000,
      sellingPrice: 16000,
      supplier: "Office Furniture Co",
      location: "Warehouse B - Section 2",
      status: "Active",
      lastRestocked: "2024-12-10",
      totalValue: 55000
    },
    {
      id: "3",
      itemCode: "ITM-003",
      itemName: "A4 Copy Paper",
      description: "White A4 copy paper - 500 sheets per ream",
      category: "Stationery",
      unit: "Ream",
      currentStock: 150,
      minimumStock: 50,
      maximumStock: 200,
      unitCost: 700,
      sellingPrice: 1000,
      supplier: "Paper & Supplies Inc",
      location: "Warehouse A - Section 3",
      status: "Active",
      lastRestocked: "2024-12-20",
      totalValue: 105000
    },
    {
      id: "4",
      itemCode: "ITM-004",
      itemName: "Wireless Mouse",
      description: "2.4GHz wireless optical mouse",
      category: "Electronics",
      unit: "Piece",
      currentStock: 0,
      minimumStock: 20,
      maximumStock: 50,
      unitCost: 1500,
      sellingPrice: 2500,
      supplier: "Tech Equipment Co",
      location: "Warehouse A - Section 1",
      status: "Active",
      lastRestocked: "2024-11-25",
      totalValue: 0
    },
    {
      id: "5",
      itemCode: "ITM-005",
      itemName: "Old Desktop Computer",
      description: "Legacy desktop computer - discontinued model",
      category: "Electronics",
      unit: "Piece",
      currentStock: 3,
      minimumStock: 0,
      maximumStock: 5,
      unitCost: 25000,
      sellingPrice: 35000,
      supplier: "Legacy Tech Supplier",
      location: "Warehouse C - Section 1",
      status: "Discontinued",
      lastRestocked: "2024-06-15",
      totalValue: 75000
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
      case "Active": return "green";
      case "Inactive": return "orange";
      case "Discontinued": return "red";
      default: return "gray";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Active": return <IconCheck size={16} />;
      case "Inactive": return <IconMinus size={16} />;
      case "Discontinued": return <IconX size={16} />;
      default: return <IconCheck size={16} />;
    }
  };

  const getStockStatus = (item: InventoryItem) => {
    if (item.currentStock === 0) {
      return { status: "Out of Stock", color: "red", icon: <IconX size={16} /> };
    } else if (item.currentStock <= item.minimumStock) {
      return { status: "Low Stock", color: "orange", icon: <IconAlertTriangle size={16} /> };
    } else if (item.currentStock >= item.maximumStock) {
      return { status: "Overstock", color: "blue", icon: <IconTrendingUp size={16} /> };
    } else {
      return { status: "In Stock", color: "green", icon: <IconCheck size={16} /> };
    }
  };

  // Filter inventory items based on active tab and search
  const filteredItems = inventoryItems.filter(item => {
    const matchesSearch = item.itemCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === "all") return matchesSearch;
    if (activeTab === "low stock") return matchesSearch && (item.currentStock <= item.minimumStock || item.currentStock === 0);
    if (activeTab === "out of stock") return matchesSearch && item.currentStock === 0;
    return matchesSearch && item.status.toLowerCase() === activeTab;
  });

  // Calculate metrics
  const totalItems = inventoryItems.length;
  const totalValue = inventoryItems.reduce((sum, item) => sum + item.totalValue, 0);
  const lowStockItems = inventoryItems.filter(item => item.currentStock <= item.minimumStock && item.currentStock > 0).length;
  const outOfStockItems = inventoryItems.filter(item => item.currentStock === 0).length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Inventory Items</h1>
            <p className="text-gray-600 mt-1">Manage your inventory items and track stock levels</p>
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
              leftSection={<IconPlus size={16} />}
              color="#a33da1"
              onClick={openItemDrawer}
            >
              Add Item
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Items</p>
                <p className="text-2xl font-bold text-blue-700">{totalItems}</p>
              </div>
              <IconPackage className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Total Value</p>
                <p className="text-2xl font-bold text-green-700">{formatCurrency(totalValue)}</p>
              </div>
              <IconCurrencyDollar className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">Low Stock</p>
                <p className="text-2xl font-bold text-orange-700">{lowStockItems}</p>
              </div>
              <IconAlertTriangle className="text-orange-600" size={32} />
            </div>
          </div>
          <div className="bg-red-50 rounded-lg p-4 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-900">Out of Stock</p>
                <p className="text-2xl font-bold text-red-700">{outOfStockItems}</p>
              </div>
              <IconX className="text-red-600" size={32} />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Paper shadow="sm">
          <Tabs value={activeTab} onChange={(value) => setActiveTab(value || "all")} color="#a33da1">
            <Tabs.List>
              <Tabs.Tab value="all">All Items</Tabs.Tab>
              <Tabs.Tab value="active">Active</Tabs.Tab>
              <Tabs.Tab value="low stock">Low Stock</Tabs.Tab>
              <Tabs.Tab value="out of stock">Out of Stock</Tabs.Tab>
              <Tabs.Tab value="discontinued">Discontinued</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value={activeTab} pt="md">
              <div className="p-4">
                {/* Search Bar */}
                <div className="mb-4">
                  <TextInput
                    placeholder="Search items by code, name, or category..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    variant="filled"
                  />
                </div>

                <Table>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Item Code</Table.Th>
                      <Table.Th>Item Name</Table.Th>
                      <Table.Th>Category</Table.Th>
                      <Table.Th>Current Stock</Table.Th>
                      <Table.Th>Unit Cost</Table.Th>
                      <Table.Th>Selling Price</Table.Th>
                      <Table.Th>Total Value</Table.Th>
                      <Table.Th>Stock Status</Table.Th>
                      <Table.Th>Status</Table.Th>
                      <Table.Th>Actions</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {filteredItems.map((item) => {
                      const stockStatus = getStockStatus(item);
                      return (
                        <Table.Tr key={item.id}>
                          <Table.Td>
                            <span className="font-mono font-medium">{item.itemCode}</span>
                          </Table.Td>
                          <Table.Td>
                            <div>
                              <div className="font-medium">{item.itemName}</div>
                              <div className="text-sm text-gray-500 truncate max-w-xs">
                                {item.description}
                              </div>
                            </div>
                          </Table.Td>
                          <Table.Td>
                            <Badge variant="light" color="blue">
                              {item.category}
                            </Badge>
                          </Table.Td>
                          <Table.Td>
                            <div className="text-center">
                              <div className="font-semibold">{item.currentStock}</div>
                              <div className="text-xs text-gray-500">{item.unit}</div>
                            </div>
                          </Table.Td>
                          <Table.Td className="font-mono">
                            {formatCurrency(item.unitCost)}
                          </Table.Td>
                          <Table.Td className="font-mono">
                            {formatCurrency(item.sellingPrice)}
                          </Table.Td>
                          <Table.Td className="font-mono font-semibold">
                            {formatCurrency(item.totalValue)}
                          </Table.Td>
                          <Table.Td>
                            <div className="flex items-center gap-2">
                              {stockStatus.icon}
                              <Badge color={stockStatus.color} variant="light">
                                {stockStatus.status}
                              </Badge>
                            </div>
                          </Table.Td>
                          <Table.Td>
                            <div className="flex items-center gap-2">
                              {getStatusIcon(item.status)}
                              <Badge color={getStatusColor(item.status)} variant="light">
                                {item.status}
                              </Badge>
                            </div>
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
                                  View Item
                                </Menu.Item>
                                <Menu.Item leftSection={<IconEdit size={14} />}>
                                  Edit Item
                                </Menu.Item>
                                <Menu.Item leftSection={<IconTrendingUp size={14} />} color="green">
                                  Adjust Stock In
                                </Menu.Item>
                                <Menu.Item leftSection={<IconTrendingDown size={14} />} color="orange">
                                  Adjust Stock Out
                                </Menu.Item>
                                <Menu.Item leftSection={<IconBarcode size={14} />}>
                                  Print Barcode
                                </Menu.Item>
                                <Menu.Divider />
                                <Menu.Item leftSection={<IconTrash size={14} />} color="red">
                                  Delete Item
                                </Menu.Item>
                              </Menu.Dropdown>
                            </Menu>
                          </Table.Td>
                        </Table.Tr>
                      );
                    })}
                  </Table.Tbody>
                </Table>
              </div>
            </Tabs.Panel>
          </Tabs>
        </Paper>

        {/* Add Item Drawer */}
        <Drawer
          opened={itemDrawerOpened}
          onClose={closeItemDrawer}
          title="Add Inventory Item"
          position="right"
          size="lg"
          overlayProps={{ opacity: 0.6 }}
          offset={8}
          radius="md"
        >
          <div className="space-y-6">
            {/* Basic Information */}
            <div>
              <h3 className="font-semibold mb-3">Basic Information</h3>
              <div className="space-y-3">
                <TextInput
                  label="Item Code"
                  placeholder="ITM-006"
                  variant="filled"
                  required
                />
                <TextInput
                  label="Item Name"
                  placeholder="Enter item name"
                  variant="filled"
                  required
                />
                <Textarea
                  label="Description"
                  placeholder="Detailed description of the item"
                  variant="filled"
                  rows={3}
                />
                <Grid>
                  <Grid.Col span={6}>
                    <Select
                      label="Category"
                      variant="filled"
                      data={[
                        { value: "electronics", label: "Electronics" },
                        { value: "furniture", label: "Furniture" },
                        { value: "stationery", label: "Stationery" },
                        { value: "equipment", label: "Equipment" },
                        { value: "supplies", label: "Supplies" },
                        { value: "other", label: "Other" }
                      ]}
                      required
                    />
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <Select
                      label="Unit of Measurement"
                      variant="filled"
                      data={[
                        { value: "piece", label: "Piece" },
                        { value: "box", label: "Box" },
                        { value: "pack", label: "Pack" },
                        { value: "ream", label: "Ream" },
                        { value: "kg", label: "Kilogram" },
                        { value: "liter", label: "Liter" },
                        { value: "meter", label: "Meter" }
                      ]}
                      required
                    />
                  </Grid.Col>
                </Grid>
              </div>
            </div>

            <Divider />

            {/* Stock Information */}
            <div>
              <h3 className="font-semibold mb-3">Stock Information</h3>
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
                    />
                  </Grid.Col>
                </Grid>
                <TextInput
                  label="Location"
                  placeholder="e.g., Warehouse A - Section 1"
                  variant="filled"
                />
              </div>
            </div>

            <Divider />

            {/* Pricing Information */}
            <div>
              <h3 className="font-semibold mb-3">Pricing Information</h3>
              <div className="space-y-3">
                <Grid>
                  <Grid.Col span={6}>
                    <NumberInput
                      label="Unit Cost"
                      placeholder="0.00"
                      variant="filled"
                      min={0}
                      decimalScale={2}
                      required
                    />
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <NumberInput
                      label="Selling Price"
                      placeholder="0.00"
                      variant="filled"
                      min={0}
                      decimalScale={2}
                    />
                  </Grid.Col>
                </Grid>
              </div>
            </div>

            <Divider />

            {/* Supplier Information */}
            <div>
              <h3 className="font-semibold mb-3">Supplier Information</h3>
              <div className="space-y-3">
                <Select
                  label="Primary Supplier"
                  variant="filled"
                  data={[
                    { value: "tech", label: "Tech Equipment Co" },
                    { value: "office", label: "Office Furniture Co" },
                    { value: "paper", label: "Paper & Supplies Inc" },
                    { value: "electronics", label: "Electronics Wholesale" }
                  ]}
                />
                <TextInput
                  label="Last Restocked"
                  type="date"
                  variant="filled"
                />
              </div>
            </div>

            <Divider />

            {/* Item Status */}
            <div>
              <h3 className="font-semibold mb-3">Item Status</h3>
              <Select
                label="Status"
                variant="filled"
                data={[
                  { value: "active", label: "Active" },
                  { value: "inactive", label: "Inactive" },
                  { value: "discontinued", label: "Discontinued" }
                ]}
                defaultValue="active"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                color="#ff6900"
                onClick={closeItemDrawer}
                fullWidth
              >
                Cancel
              </Button>
              <Button
                color="#a33da1"
                onClick={closeItemDrawer}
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
