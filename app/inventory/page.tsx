"use client";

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
  Textarea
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
  IconTrendingUp,
  IconTrendingDown,
  IconAlertTriangle,
  IconBarcode,
  IconSearch
} from "@tabler/icons-react";
import { useState } from "react";

interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  description: string;
  unitPrice: number;
  costPrice: number;
  quantityOnHand: number;
  minimumStock: number;
  maximumStock: number;
  unit: string;
  status: "Active" | "Inactive" | "Discontinued";
  lastMovement: string;
  supplier: string;
  location: string;
}

interface StockMovement {
  id: string;
  date: string;
  itemSku: string;
  itemName: string;
  type: "In" | "Out" | "Adjustment" | "Transfer";
  quantity: number;
  reference: string;
  reason: string;
  user: string;
}

export default function InventoryPage() {
  const [inventoryDrawerOpened, { open: openInventoryDrawer, close: closeInventoryDrawer }] = useDisclosure(false);
  const [movementDrawerOpened, { open: openMovementDrawer, close: closeMovementDrawer }] = useDisclosure(false);
  const [activeTab, setActiveTab] = useState("items");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample inventory data
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([
    {
      id: "1",
      sku: "PROD-001",
      name: "Laptop Computer",
      category: "Electronics",
      description: "Dell Inspiron 15 3000 Series",
      unitPrice: 65000,
      costPrice: 52000,
      quantityOnHand: 15,
      minimumStock: 5,
      maximumStock: 50,
      unit: "pieces",
      status: "Active",
      lastMovement: "2024-12-28",
      supplier: "Tech Supplies Ltd",
      location: "Warehouse A"
    },
    {
      id: "2",
      sku: "PROD-002",
      name: "Office Chair",
      category: "Furniture",
      description: "Ergonomic office chair with lumbar support",
      unitPrice: 12000,
      costPrice: 8500,
      quantityOnHand: 3,
      minimumStock: 10,
      maximumStock: 30,
      unit: "pieces",
      status: "Active",
      lastMovement: "2024-12-25",
      supplier: "Furniture World",
      location: "Warehouse B"
    },
    {
      id: "3",
      sku: "PROD-003",
      name: "Printer Paper A4",
      category: "Office Supplies",
      description: "White A4 printing paper, 80gsm",
      unitPrice: 800,
      costPrice: 600,
      quantityOnHand: 125,
      minimumStock: 50,
      maximumStock: 200,
      unit: "reams",
      status: "Active",
      lastMovement: "2024-12-29",
      supplier: "Office Depot",
      location: "Storage Room"
    },
    {
      id: "4",
      sku: "PROD-004",
      name: "Wireless Mouse",
      category: "Electronics",
      description: "Logitech wireless optical mouse",
      unitPrice: 1500,
      costPrice: 1100,
      quantityOnHand: 0,
      minimumStock: 20,
      maximumStock: 100,
      unit: "pieces",
      status: "Active",
      lastMovement: "2024-12-20",
      supplier: "Tech Supplies Ltd",
      location: "Warehouse A"
    },
    {
      id: "5",
      sku: "PROD-005",
      name: "Desk Lamp",
      category: "Furniture",
      description: "LED desk lamp with adjustable brightness",
      unitPrice: 3500,
      costPrice: 2200,
      quantityOnHand: 8,
      minimumStock: 5,
      maximumStock: 25,
      unit: "pieces",
      status: "Active",
      lastMovement: "2024-12-26",
      supplier: "Lighting Solutions",
      location: "Warehouse B"
    }
  ]);

  // Sample stock movements
  const [stockMovements, setStockMovements] = useState<StockMovement[]>([
    {
      id: "1",
      date: "2024-12-29",
      itemSku: "PROD-003",
      itemName: "Printer Paper A4",
      type: "In",
      quantity: 50,
      reference: "PO-2024-001",
      reason: "Purchase Order",
      user: "John Doe"
    },
    {
      id: "2",
      date: "2024-12-28",
      itemSku: "PROD-001",
      itemName: "Laptop Computer",
      type: "Out",
      quantity: -2,
      reference: "SO-2024-015",
      reason: "Sales Order",
      user: "Jane Smith"
    },
    {
      id: "3",
      date: "2024-12-26",
      itemSku: "PROD-005",
      itemName: "Desk Lamp",
      type: "In",
      quantity: 10,
      reference: "PO-2024-002",
      reason: "Purchase Order",
      user: "Admin User"
    },
    {
      id: "4",
      date: "2024-12-25",
      itemSku: "PROD-002",
      itemName: "Office Chair",
      type: "Out",
      quantity: -5,
      reference: "SO-2024-014",
      reason: "Office Setup",
      user: "Mike Johnson"
    },
    {
      id: "5",
      date: "2024-12-20",
      itemSku: "PROD-004",
      itemName: "Wireless Mouse",
      type: "Out",
      quantity: -15,
      reference: "SO-2024-013",
      reason: "Bulk Sale",
      user: "Sarah Wilson"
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
      case "Inactive": return "gray";
      case "Discontinued": return "red";
      default: return "gray";
    }
  };

  const getStockStatusColor = (item: InventoryItem) => {
    if (item.quantityOnHand === 0) return "red";
    if (item.quantityOnHand <= item.minimumStock) return "yellow";
    if (item.quantityOnHand >= item.maximumStock) return "blue";
    return "green";
  };

  const getStockStatusText = (item: InventoryItem) => {
    if (item.quantityOnHand === 0) return "Out of Stock";
    if (item.quantityOnHand <= item.minimumStock) return "Low Stock";
    if (item.quantityOnHand >= item.maximumStock) return "Overstocked";
    return "In Stock";
  };

  const getMovementTypeColor = (type: string) => {
    switch (type) {
      case "In": return "green";
      case "Out": return "red";
      case "Adjustment": return "blue";
      case "Transfer": return "orange";
      default: return "gray";
    }
  };

  const getMovementIcon = (type: string) => {
    switch (type) {
      case "In": return <IconTrendingUp size={16} />;
      case "Out": return <IconTrendingDown size={16} />;
      case "Adjustment": return <IconEdit size={16} />;
      case "Transfer": return <IconPackage size={16} />;
      default: return <IconPackage size={16} />;
    }
  };

  // Filter items based on search
  const filteredItems = inventoryItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate inventory metrics
  const totalItems = inventoryItems.length;
  const lowStockItems = inventoryItems.filter(item => item.quantityOnHand <= item.minimumStock).length;
  const outOfStockItems = inventoryItems.filter(item => item.quantityOnHand === 0).length;
  const totalValue = inventoryItems.reduce((sum, item) => sum + (item.quantityOnHand * item.costPrice), 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Inventory Management</h1>
            <p className="text-gray-600 mt-1">Track and manage your inventory items and stock movements</p>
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
              onClick={openMovementDrawer}
            >
              Stock Movement
            </Button>
            <Button 
              leftSection={<IconPlus size={16} />}
              color="#a33da1"
              onClick={openInventoryDrawer}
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
          <div className="bg-yellow-50 rounded-xl p-4 border-l-4 border-yellow-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-yellow-900">Low Stock Items</p>
                <p className="text-2xl font-bold text-yellow-700">{lowStockItems}</p>
              </div>
              <IconAlertTriangle className="text-yellow-600" size={32} />
            </div>
          </div>
          <div className="bg-red-50 rounded-xl p-4 border-l-4 border-red-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-900">Out of Stock</p>
                <p className="text-2xl font-bold text-red-700">{outOfStockItems}</p>
              </div>
              <IconTrendingDown className="text-red-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Total Value</p>
                <p className="text-2xl font-bold text-green-700">{formatCurrency(totalValue)}</p>
              </div>
              <IconTrendingUp className="text-green-600" size={32} />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Paper shadow="sm" style={{ borderRadius: '10px' }}>
          <Tabs value={activeTab} onChange={(value) => setActiveTab(value || "all")} color="#a33da1">
            <Tabs.List>
              <Tabs.Tab value="items">Inventory Items</Tabs.Tab>
              <Tabs.Tab value="movements">Stock Movements</Tabs.Tab>
              <Tabs.Tab value="reports">Reports</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="items" pt="md">
              <div className="p-4">
                {/* Search Bar */}
                <div className="mb-4">
                  <TextInput
                    placeholder="Search items by name, SKU, or category..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    leftSection={<IconSearch size={16} />}
                    variant="filled"
                  />
                </div>

                <Table>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>SKU</Table.Th>
                      <Table.Th>Item Name</Table.Th>
                      <Table.Th>Category</Table.Th>
                      <Table.Th>Qty on Hand</Table.Th>
                      <Table.Th>Unit Price</Table.Th>
                      <Table.Th>Stock Status</Table.Th>
                      <Table.Th>Last Movement</Table.Th>
                      <Table.Th>Actions</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {filteredItems.map((item) => (
                      <Table.Tr key={item.id}>
                        <Table.Td>
                          <span className="font-mono font-medium">{item.sku}</span>
                        </Table.Td>
                        <Table.Td>
                          <div>
                            <div className="font-medium">{item.name}</div>
                            <div className="text-sm text-gray-500">{item.description}</div>
                          </div>
                        </Table.Td>
                        <Table.Td>
                          <Badge variant="light" color="blue">
                            {item.category}
                          </Badge>
                        </Table.Td>
                        <Table.Td>
                          <div className="text-center">
                            <div className="font-semibold">{item.quantityOnHand}</div>
                            <div className="text-xs text-gray-500">{item.unit}</div>
                          </div>
                        </Table.Td>
                        <Table.Td className="font-mono">
                          {formatCurrency(item.unitPrice)}
                        </Table.Td>
                        <Table.Td>
                          <Badge color={getStockStatusColor(item)} variant="light">
                            {getStockStatusText(item)}
                          </Badge>
                        </Table.Td>
                        <Table.Td>
                          {new Date(item.lastMovement).toLocaleDateString()}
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
                    ))}
                  </Table.Tbody>
                </Table>
              </div>
            </Tabs.Panel>

            <Tabs.Panel value="movements" pt="md">
              <div className="p-4">
                <Table>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Date</Table.Th>
                      <Table.Th>Item</Table.Th>
                      <Table.Th>Type</Table.Th>
                      <Table.Th>Quantity</Table.Th>
                      <Table.Th>Reference</Table.Th>
                      <Table.Th>Reason</Table.Th>
                      <Table.Th>User</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {stockMovements.map((movement) => (
                      <Table.Tr key={movement.id}>
                        <Table.Td>{new Date(movement.date).toLocaleDateString()}</Table.Td>
                        <Table.Td>
                          <div>
                            <div className="font-medium">{movement.itemName}</div>
                            <div className="text-sm text-gray-500">{movement.itemSku}</div>
                          </div>
                        </Table.Td>
                        <Table.Td>
                          <div className="flex items-center gap-2">
                            {getMovementIcon(movement.type)}
                            <Badge color={getMovementTypeColor(movement.type)} variant="light">
                              {movement.type}
                            </Badge>
                          </div>
                        </Table.Td>
                        <Table.Td>
                          <span className={`font-semibold ${
                            movement.quantity >= 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {movement.quantity > 0 ? '+' : ''}{movement.quantity}
                          </span>
                        </Table.Td>
                        <Table.Td className="font-mono">{movement.reference}</Table.Td>
                        <Table.Td>{movement.reason}</Table.Td>
                        <Table.Td>{movement.user}</Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </div>
            </Tabs.Panel>

            <Tabs.Panel value="reports" pt="md">
              <div className="p-4">
                <div className="text-center py-12">
                  <IconPackage size={64} className="mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">Inventory Reports</h3>
                  <p className="text-gray-500 mb-4">
                    Generate detailed inventory reports and analytics
                  </p>
                  <div className="flex gap-2 justify-center">
                    <Button color="#a33da1">
                      Stock Valuation Report
                    </Button>
                    <Button variant="outline" color="#a33da1">
                      Movement History
                    </Button>
                  </div>
                </div>
              </div>
            </Tabs.Panel>
          </Tabs>
        </Paper>

        {/* Add Item Drawer */}
        <Drawer
          opened={inventoryDrawerOpened}
          onClose={closeInventoryDrawer}
          title="Add Inventory Item"
          position="right"
          size="lg"
          overlayProps={{ opacity: 0.6 }}
          offset={8}
          radius="md"
        >
          <div className="space-y-4">
            <TextInput
              label="Item Name"
              placeholder="Enter item name"
              variant="filled"
              required
            />
            <TextInput
              label="SKU"
              placeholder="Enter SKU"
              variant="filled"
              required
            />
            <Select
              label="Category"
              placeholder="Select category"
              variant="filled"
              data={[
                { value: "Electronics", label: "Electronics" },
                { value: "Furniture", label: "Furniture" },
                { value: "Office Supplies", label: "Office Supplies" },
                { value: "Equipment", label: "Equipment" }
              ]}
              required
            />
            <Textarea
              label="Description"
              placeholder="Enter item description"
              variant="filled"
              rows={3}
            />
            <div className="grid grid-cols-2 gap-4">
              <NumberInput
                label="Unit Price (KES)"
                placeholder="0.00"
                variant="filled"
                min={0}
                decimalScale={2}
              />
              <NumberInput
                label="Cost Price (KES)"
                placeholder="0.00"
                variant="filled"
                min={0}
                decimalScale={2}
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <NumberInput
                label="Initial Quantity"
                placeholder="0"
                variant="filled"
                min={0}
              />
              <NumberInput
                label="Minimum Stock"
                placeholder="0"
                variant="filled"
                min={0}
              />
              <NumberInput
                label="Maximum Stock"
                placeholder="0"
                variant="filled"
                min={0}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Select
                label="Unit of Measure"
                placeholder="Select unit"
                variant="filled"
                data={[
                  { value: "pieces", label: "Pieces" },
                  { value: "kg", label: "Kilograms" },
                  { value: "liters", label: "Liters" },
                  { value: "meters", label: "Meters" },
                  { value: "reams", label: "Reams" }
                ]}
              />
              <Select
                label="Location"
                placeholder="Select location"
                variant="filled"
                data={[
                  { value: "Warehouse A", label: "Warehouse A" },
                  { value: "Warehouse B", label: "Warehouse B" },
                  { value: "Storage Room", label: "Storage Room" },
                  { value: "Office", label: "Office" }
                ]}
              />
            </div>
            <TextInput
              label="Supplier"
              placeholder="Enter supplier name"
              variant="filled"
            />
            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                color="#ff6900"
                onClick={closeInventoryDrawer}
                fullWidth
              >
                Cancel
              </Button>
              <Button
                color="#a33da1"
                onClick={closeInventoryDrawer}
                fullWidth
              >
                Add Item
              </Button>
            </div>
          </div>
        </Drawer>

        {/* Stock Movement Drawer */}
        <Drawer
          opened={movementDrawerOpened}
          onClose={closeMovementDrawer}
          title="Record Stock Movement"
          position="right"
          size="md"
          overlayProps={{ opacity: 0.6 }}
          offset={8}
          radius="md"
        >
          <div className="space-y-4">
            <Select
              label="Movement Type"
              placeholder="Select movement type"
              variant="filled"
              data={[
                { value: "In", label: "Stock In" },
                { value: "Out", label: "Stock Out" },
                { value: "Adjustment", label: "Stock Adjustment" },
                { value: "Transfer", label: "Stock Transfer" }
              ]}
              required
            />
            <Select
              label="Item"
              placeholder="Select item"
              variant="filled"
              data={inventoryItems.map(item => ({
                value: item.id,
                label: `${item.name} (${item.sku})`
              }))}
              required
            />
            <NumberInput
              label="Quantity"
              placeholder="0"
              variant="filled"
              required
            />
            <TextInput
              label="Reference Number"
              placeholder="Enter reference number"
              variant="filled"
            />
            <Textarea
              label="Reason/Notes"
              placeholder="Enter reason for stock movement"
              variant="filled"
              rows={3}
              required
            />
            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                color="#ff6900"
                onClick={closeMovementDrawer}
                fullWidth
              >
                Cancel
              </Button>
              <Button
                color="#a33da1"
                onClick={closeMovementDrawer}
                fullWidth
              >
                Record Movement
              </Button>
            </div>
          </div>
        </Drawer>
      </div>
    </DashboardLayout>
  );
}
