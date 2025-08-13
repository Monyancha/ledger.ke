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
  Textarea,
  Divider
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { 
  IconPlus,
  IconDownload,
  IconDots,
  IconEdit,
  IconTrash,
  IconEye,
  IconSend,
  IconPrinter,
  IconPackage,
  IconCurrencyDollar,
  IconFileText,
  IconCalendar,
  IconMinus,
  IconCheck,
  IconX
} from "@tabler/icons-react";
import { useState } from "react";

interface PurchaseOrderItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplierName: string;
  supplierEmail: string;
  supplierAddress: string;
  orderDate: string;
  expectedDelivery: string;
  subtotal: number;
  taxAmount: number;
  totalAmount: number;
  status: "Draft" | "Sent" | "Confirmed" | "Delivered" | "Cancelled";
  items: PurchaseOrderItem[];
  notes: string;
  terms: string;
}

export default function PurchaseOrdersPage() {
  const [poDrawerOpened, { open: openPODrawer, close: closePODrawer }] = useDisclosure(false);
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample purchase orders data
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([
    {
      id: "1",
      poNumber: "PO-2024-001",
      supplierName: "Tech Supplies Ltd",
      supplierEmail: "orders@techsupplies.com",
      supplierAddress: "123 Tech Street, Nairobi",
      orderDate: "2024-12-20",
      expectedDelivery: "2024-12-30",
      subtotal: 180000,
      taxAmount: 28800,
      totalAmount: 208800,
      status: "Confirmed",
      items: [
        { id: "1", description: "Laptop Computer - Dell Inspiron", quantity: 3, unitPrice: 55000, total: 165000 },
        { id: "2", description: "Wireless Mouse", quantity: 10, unitPrice: 1500, total: 15000 }
      ],
      notes: "Please ensure delivery by end of month",
      terms: "Payment within 30 days of delivery"
    },
    {
      id: "2",
      poNumber: "PO-2024-002",
      supplierName: "Office Furniture Co",
      supplierEmail: "sales@officefurniture.com",
      supplierAddress: "456 Furniture Ave, Mombasa",
      orderDate: "2024-12-22",
      expectedDelivery: "2025-01-05",
      subtotal: 95000,
      taxAmount: 15200,
      totalAmount: 110200,
      status: "Sent",
      items: [
        { id: "1", description: "Ergonomic Office Chair", quantity: 8, unitPrice: 11000, total: 88000 },
        { id: "2", description: "Delivery & Assembly", quantity: 1, unitPrice: 7000, total: 7000 }
      ],
      notes: "Contact before delivery for scheduling",
      terms: "Payment within 30 days of delivery"
    },
    {
      id: "3",
      poNumber: "PO-2024-003",
      supplierName: "Paper & Supplies Inc",
      supplierEmail: "orders@papersupplies.com",
      supplierAddress: "789 Supply Road, Kisumu",
      orderDate: "2024-12-15",
      expectedDelivery: "2024-12-25",
      subtotal: 25000,
      taxAmount: 4000,
      totalAmount: 29000,
      status: "Delivered",
      items: [
        { id: "1", description: "A4 Printing Paper", quantity: 30, unitPrice: 700, total: 21000 },
        { id: "2", description: "Ink Cartridges", quantity: 4, unitPrice: 1000, total: 4000 }
      ],
      notes: "Delivered on time. Good quality products.",
      terms: "Payment within 30 days of delivery"
    },
    {
      id: "4",
      poNumber: "PO-2024-004",
      supplierName: "Industrial Equipment Ltd",
      supplierEmail: "procurement@industrial.com",
      supplierAddress: "321 Industrial Park, Nakuru",
      orderDate: "2024-12-28",
      expectedDelivery: "2025-01-15",
      subtotal: 0,
      taxAmount: 0,
      totalAmount: 0,
      status: "Draft",
      items: [],
      notes: "",
      terms: "Payment within 30 days of delivery"
    }
  ]);

  // Sample PO items for new purchase order
  const [poItems, setPOItems] = useState<PurchaseOrderItem[]>([
    { id: "1", description: "", quantity: 1, unitPrice: 0, total: 0 }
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
      case "Draft": return "gray";
      case "Sent": return "blue";
      case "Confirmed": return "orange";
      case "Delivered": return "green";
      case "Cancelled": return "red";
      default: return "gray";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Draft": return <IconFileText size={16} />;
      case "Sent": return <IconSend size={16} />;
      case "Confirmed": return <IconCheck size={16} />;
      case "Delivered": return <IconPackage size={16} />;
      case "Cancelled": return <IconX size={16} />;
      default: return <IconFileText size={16} />;
    }
  };

  // Filter purchase orders based on active tab and search
  const filteredPOs = purchaseOrders.filter(po => {
    const matchesSearch = po.poNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         po.supplierName.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === "all") return matchesSearch;
    return matchesSearch && po.status.toLowerCase() === activeTab;
  });

  // Calculate metrics
  const totalPOs = purchaseOrders.length;
  const totalAmount = purchaseOrders.reduce((sum, po) => sum + po.totalAmount, 0);
  const pendingAmount = purchaseOrders.filter(po => po.status === "Sent" || po.status === "Confirmed").reduce((sum, po) => sum + po.totalAmount, 0);
  const deliveredAmount = purchaseOrders.filter(po => po.status === "Delivered").reduce((sum, po) => sum + po.totalAmount, 0);

  // Add new PO item
  const addPOItem = () => {
    const newItem: PurchaseOrderItem = {
      id: Date.now().toString(),
      description: "",
      quantity: 1,
      unitPrice: 0,
      total: 0
    };
    setPOItems([...poItems, newItem]);
  };

  // Remove PO item
  const removePOItem = (id: string) => {
    if (poItems.length > 1) {
      setPOItems(poItems.filter(item => item.id !== id));
    }
  };

  // Update PO item
  const updatePOItem = (id: string, field: keyof PurchaseOrderItem, value: any) => {
    setPOItems(items => items.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        if (field === 'quantity' || field === 'unitPrice') {
          updatedItem.total = updatedItem.quantity * updatedItem.unitPrice;
        }
        return updatedItem;
      }
      return item;
    }));
  };

  // Calculate totals for new PO
  const poSubtotal = poItems.reduce((sum, item) => sum + item.total, 0);
  const poTax = poSubtotal * 0.16; // 16% VAT
  const poTotal = poSubtotal + poTax;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Purchase Orders</h1>
            <p className="text-gray-600 mt-1">Create and manage supplier purchase orders</p>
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
              onClick={openPODrawer}
            >
              Create PO
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total POs</p>
                <p className="text-2xl font-bold text-blue-700">{totalPOs}</p>
              </div>
              <IconFileText className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-900">Total Amount</p>
                <p className="text-2xl font-bold text-purple-700">{formatCurrency(totalAmount)}</p>
              </div>
              <IconCurrencyDollar className="text-purple-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">Pending Amount</p>
                <p className="text-2xl font-bold text-orange-700">{formatCurrency(pendingAmount)}</p>
              </div>
              <IconCalendar className="text-orange-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Delivered Amount</p>
                <p className="text-2xl font-bold text-green-700">{formatCurrency(deliveredAmount)}</p>
              </div>
              <IconPackage className="text-green-600" size={32} />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Paper shadow="sm">
          <Tabs value={activeTab} onChange={(value) => setActiveTab(value || "all")} color="#a33da1">
            <Tabs.List>
              <Tabs.Tab value="all">All Orders</Tabs.Tab>
              <Tabs.Tab value="draft">Draft</Tabs.Tab>
              <Tabs.Tab value="sent">Sent</Tabs.Tab>
              <Tabs.Tab value="confirmed">Confirmed</Tabs.Tab>
              <Tabs.Tab value="delivered">Delivered</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value={activeTab} pt="md">
              <div className="p-4">
                {/* Search Bar */}
                <div className="mb-4">
                  <TextInput
                    placeholder="Search purchase orders by number or supplier name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    variant="filled"
                  />
                </div>

                <Table>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>PO Number</Table.Th>
                      <Table.Th>Supplier</Table.Th>
                      <Table.Th>Order Date</Table.Th>
                      <Table.Th>Expected Delivery</Table.Th>
                      <Table.Th>Amount</Table.Th>
                      <Table.Th>Status</Table.Th>
                      <Table.Th>Actions</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {filteredPOs.map((po) => (
                      <Table.Tr key={po.id}>
                        <Table.Td>
                          <span className="font-mono font-medium">{po.poNumber}</span>
                        </Table.Td>
                        <Table.Td>
                          <div>
                            <div className="font-medium">{po.supplierName}</div>
                            <div className="text-sm text-gray-500">{po.supplierEmail}</div>
                          </div>
                        </Table.Td>
                        <Table.Td>{new Date(po.orderDate).toLocaleDateString()}</Table.Td>
                        <Table.Td>
                          <span className={
                            new Date(po.expectedDelivery) < new Date() && po.status !== "Delivered" 
                              ? "text-red-600 font-medium" 
                              : ""
                          }>
                            {new Date(po.expectedDelivery).toLocaleDateString()}
                          </span>
                        </Table.Td>
                        <Table.Td className="font-mono font-semibold">
                          {formatCurrency(po.totalAmount)}
                        </Table.Td>
                        <Table.Td>
                          <div className="flex items-center gap-2">
                            {getStatusIcon(po.status)}
                            <Badge color={getStatusColor(po.status)} variant="light">
                              {po.status}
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
                                View PO
                              </Menu.Item>
                              <Menu.Item leftSection={<IconEdit size={14} />}>
                                Edit PO
                              </Menu.Item>
                              <Menu.Item leftSection={<IconPrinter size={14} />}>
                                Print
                              </Menu.Item>
                              <Menu.Item leftSection={<IconSend size={14} />}>
                                Send to Supplier
                              </Menu.Item>
                              {po.status === "Sent" && (
                                <Menu.Item leftSection={<IconCheck size={14} />} color="green">
                                  Mark as Confirmed
                                </Menu.Item>
                              )}
                              {po.status === "Confirmed" && (
                                <Menu.Item leftSection={<IconPackage size={14} />} color="blue">
                                  Mark as Delivered
                                </Menu.Item>
                              )}
                              <Menu.Divider />
                              <Menu.Item leftSection={<IconTrash size={14} />} color="red">
                                Delete PO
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

        {/* Create Purchase Order Drawer */}
        <Drawer
          opened={poDrawerOpened}
          onClose={closePODrawer}
          title="Create Purchase Order"
          position="right"
          size="xl"
          overlayProps={{ opacity: 0.6 }}
          offset={8}
          radius="md"
        >
          <div className="space-y-6">
            {/* Supplier Information */}
            <div>
              <h3 className="font-semibold mb-3">Supplier Information</h3>
              <div className="space-y-3">
                <TextInput
                  label="Supplier Name"
                  placeholder="Enter supplier name"
                  variant="filled"
                  required
                />
                <TextInput
                  label="Email Address"
                  placeholder="supplier@example.com"
                  variant="filled"
                  type="email"
                  required
                />
                <Textarea
                  label="Supplier Address"
                  placeholder="Enter supplier address"
                  variant="filled"
                  rows={3}
                />
              </div>
            </div>

            <Divider />

            {/* Purchase Order Details */}
            <div>
              <h3 className="font-semibold mb-3">Purchase Order Details</h3>
              <div className="grid grid-cols-2 gap-3">
                <TextInput
                  label="PO Number"
                  placeholder="PO-2024-005"
                  variant="filled"
                  required
                />
                <TextInput
                  label="Order Date"
                  type="date"
                  variant="filled"
                  required
                />
                <TextInput
                  label="Expected Delivery"
                  type="date"
                  variant="filled"
                  required
                />
                <Select
                  label="Payment Terms"
                  variant="filled"
                  data={[
                    { value: "net30", label: "Net 30 days" },
                    { value: "net15", label: "Net 15 days" },
                    { value: "cash_on_delivery", label: "Cash on delivery" },
                    { value: "net60", label: "Net 60 days" }
                  ]}
                  defaultValue="net30"
                />
              </div>
            </div>

            <Divider />

            {/* Purchase Order Items */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">Order Items</h3>
                <Button
                  size="sm"
                  variant="outline"
                  color="#a33da1"
                  leftSection={<IconPlus size={16} />}
                  onClick={addPOItem}
                >
                  Add Item
                </Button>
              </div>
              
              <div className="space-y-3">
                {poItems.map((item, index) => (
                  <div key={item.id} className="grid grid-cols-12 gap-2 items-end">
                    <div className="col-span-5">
                      <TextInput
                        label={index === 0 ? "Description" : ""}
                        placeholder="Item description"
                        variant="filled"
                        value={item.description}
                        onChange={(e) => updatePOItem(item.id, 'description', e.target.value)}
                      />
                    </div>
                    <div className="col-span-2">
                      <NumberInput
                        label={index === 0 ? "Qty" : ""}
                        placeholder="1"
                        variant="filled"
                        min={1}
                        value={item.quantity}
                        onChange={(value) => updatePOItem(item.id, 'quantity', value || 1)}
                      />
                    </div>
                    <div className="col-span-2">
                      <NumberInput
                        label={index === 0 ? "Unit Price" : ""}
                        placeholder="0.00"
                        variant="filled"
                        min={0}
                        decimalScale={2}
                        value={item.unitPrice}
                        onChange={(value) => updatePOItem(item.id, 'unitPrice', value || 0)}
                      />
                    </div>
                    <div className="col-span-2">
                      <NumberInput
                        label={index === 0 ? "Total" : ""}
                        value={item.total}
                        variant="filled"
                        readOnly
                        decimalScale={2}
                      />
                    </div>
                    <div className="col-span-1">
                      <ActionIcon
                        color="red"
                        variant="subtle"
                        onClick={() => removePOItem(item.id)}
                        disabled={poItems.length === 1}
                      >
                        <IconMinus size={16} />
                      </ActionIcon>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="mt-6 space-y-2 bg-gray-50 p-4 rounded">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-mono">{formatCurrency(poSubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>VAT (16%):</span>
                  <span className="font-mono">{formatCurrency(poTax)}</span>
                </div>
                <Divider />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total:</span>
                  <span className="font-mono">{formatCurrency(poTotal)}</span>
                </div>
              </div>
            </div>

            <Divider />

            {/* Additional Information */}
            <div>
              <h3 className="font-semibold mb-3">Additional Information</h3>
              <div className="space-y-3">
                <Textarea
                  label="Special Instructions"
                  placeholder="Any special delivery or packaging instructions"
                  variant="filled"
                  rows={2}
                />
                <Textarea
                  label="Terms & Conditions"
                  placeholder="Payment and delivery terms"
                  variant="filled"
                  rows={2}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                color="#ff6900"
                onClick={closePODrawer}
                fullWidth
              >
                Cancel
              </Button>
              <Button
                variant="outline"
                color="#a33da1"
                onClick={closePODrawer}
                fullWidth
              >
                Save as Draft
              </Button>
              <Button
                color="#a33da1"
                onClick={closePODrawer}
                fullWidth
              >
                Create & Send
              </Button>
            </div>
          </div>
        </Drawer>
      </div>
    </DashboardLayout>
  );
}
