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
  IconPrinter,
  IconCurrencyDollar,
  IconFileText,
  IconClock,
  IconCheck,
  IconX,
  IconReceipt,
  IconMinus,
  IconCalendar
} from "@tabler/icons-react";
import { useState } from "react";

interface BillItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

interface Bill {
  id: string;
  billNumber: string;
  supplierName: string;
  supplierEmail: string;
  billDate: string;
  dueDate: string;
  poNumber?: string;
  subtotal: number;
  taxAmount: number;
  totalAmount: number;
  paidAmount: number;
  balanceAmount: number;
  status: "Draft" | "Pending" | "Paid" | "Partially Paid" | "Overdue" | "Cancelled";
  items: BillItem[];
  notes: string;
  paymentTerms: string;
}

export default function BillsPage() {
  const [billDrawerOpened, { open: openBillDrawer, close: closeBillDrawer }] = useDisclosure(false);
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample bills data
  const [bills, setBills] = useState<Bill[]>([
    {
      id: "1",
      billNumber: "BILL-2024-001",
      supplierName: "Office Supplies Ltd",
      supplierEmail: "billing@officesupplies.com",
      billDate: "2024-12-20",
      dueDate: "2025-01-20",
      poNumber: "PO-2024-001",
      subtotal: 425000,
      taxAmount: 68000,
      totalAmount: 493000,
      paidAmount: 0,
      balanceAmount: 493000,
      status: "Pending",
      notes: "Purchase of office furniture and supplies",
      paymentTerms: "Net 30 days",
      items: [
        {
          id: "1",
          description: "Office Chairs - Ergonomic Model XY100",
          quantity: 10,
          unitPrice: 25000,
          total: 250000
        },
        {
          id: "2",
          description: "Wooden Desks - 120cm x 60cm",
          quantity: 5,
          unitPrice: 35000,
          total: 175000
        }
      ]
    },
    {
      id: "2",
      billNumber: "BILL-2024-002",
      supplierName: "Tech Equipment Co",
      supplierEmail: "accounts@techequipment.com",
      billDate: "2024-12-22",
      dueDate: "2025-01-22",
      poNumber: "PO-2024-002",
      subtotal: 850000,
      taxAmount: 136000,
      totalAmount: 986000,
      paidAmount: 500000,
      balanceAmount: 486000,
      status: "Partially Paid",
      notes: "Computer equipment for new employees",
      paymentTerms: "Net 30 days",
      items: [
        {
          id: "1",
          description: "Dell Latitude 5520 Laptops - Intel i7, 16GB RAM",
          quantity: 5,
          unitPrice: 120000,
          total: 600000
        },
        {
          id: "2",
          description: "24-inch LED Monitors",
          quantity: 10,
          unitPrice: 25000,
          total: 250000
        }
      ]
    },
    {
      id: "3",
      billNumber: "BILL-2024-003",
      supplierName: "Stationery World",
      supplierEmail: "billing@stationeryworld.com",
      billDate: "2024-12-15",
      dueDate: "2024-12-30",
      poNumber: "PO-2024-003",
      subtotal: 125000,
      taxAmount: 20000,
      totalAmount: 145000,
      paidAmount: 145000,
      balanceAmount: 0,
      status: "Paid",
      notes: "Monthly stationery supplies order",
      paymentTerms: "Net 15 days",
      items: [
        {
          id: "1",
          description: "A4 Copy Paper - 500 sheets per ream",
          quantity: 50,
          unitPrice: 800,
          total: 40000
        },
        {
          id: "2",
          description: "HP LaserJet Cartridges - Black",
          quantity: 10,
          unitPrice: 8500,
          total: 85000
        }
      ]
    },
    {
      id: "4",
      billNumber: "BILL-2024-004",
      supplierName: "Utility Services Inc",
      supplierEmail: "billing@utilities.com",
      billDate: "2024-11-25",
      dueDate: "2024-12-25",
      subtotal: 45000,
      taxAmount: 7200,
      totalAmount: 52200,
      paidAmount: 0,
      balanceAmount: 52200,
      status: "Overdue",
      notes: "Monthly electricity and water bills",
      paymentTerms: "Net 30 days",
      items: [
        {
          id: "1",
          description: "Electricity Bill - November 2024",
          quantity: 1,
          unitPrice: 35000,
          total: 35000
        },
        {
          id: "2",
          description: "Water Bill - November 2024",
          quantity: 1,
          unitPrice: 10000,
          total: 10000
        }
      ]
    }
  ]);

  // Sample bill items for new bill
  const [billItems, setBillItems] = useState<BillItem[]>([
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
      case "Pending": return "blue";
      case "Paid": return "green";
      case "Partially Paid": return "orange";
      case "Overdue": return "red";
      case "Cancelled": return "red";
      default: return "gray";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Draft": return <IconFileText size={16} />;
      case "Pending": return <IconClock size={16} />;
      case "Paid": return <IconCheck size={16} />;
      case "Partially Paid": return <IconCurrencyDollar size={16} />;
      case "Overdue": return <IconX size={16} />;
      case "Cancelled": return <IconX size={16} />;
      default: return <IconFileText size={16} />;
    }
  };

  // Filter bills based on active tab and search
  const filteredBills = bills.filter(bill => {
    const matchesSearch = bill.billNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bill.supplierName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (bill.poNumber && bill.poNumber.toLowerCase().includes(searchTerm.toLowerCase()));
    
    if (activeTab === "all") return matchesSearch;
    
    // Handle special cases for tab filtering
    if (activeTab === "partially paid") {
      return matchesSearch && bill.status === "Partially Paid";
    }
    
    return matchesSearch && bill.status.toLowerCase() === activeTab.replace(" ", "");
  });

  // Calculate metrics
  const totalBills = bills.length;
  const totalAmount = bills.reduce((sum, bill) => sum + bill.totalAmount, 0);
  const totalPaid = bills.reduce((sum, bill) => sum + bill.paidAmount, 0);
  const totalOutstanding = bills.reduce((sum, bill) => sum + bill.balanceAmount, 0);
  const overdueBills = bills.filter(bill => {
    const dueDate = new Date(bill.dueDate);
    const today = new Date();
    return dueDate < today && bill.status !== "Paid";
  }).length;

  // Add new bill item
  const addBillItem = () => {
    const newItem: BillItem = {
      id: Date.now().toString(),
      description: "",
      quantity: 1,
      unitPrice: 0,
      total: 0
    };
    setBillItems([...billItems, newItem]);
  };

  // Remove bill item
  const removeBillItem = (id: string) => {
    if (billItems.length > 1) {
      setBillItems(billItems.filter(item => item.id !== id));
    }
  };

  // Update bill item
  const updateBillItem = (id: string, field: keyof BillItem, value: any) => {
    setBillItems(items => items.map(item => {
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

  // Calculate totals for new bill
  const billSubtotal = billItems.reduce((sum, item) => sum + item.total, 0);
  const billTax = billSubtotal * 0.16; // 16% VAT
  const billTotal = billSubtotal + billTax;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Bills & Purchases</h1>
            <p className="text-gray-600 mt-1">Manage supplier bills and track payments</p>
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
              onClick={openBillDrawer}
            >
              Add Bill
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Bills</p>
                <p className="text-2xl font-bold text-blue-700">{totalBills}</p>
              </div>
              <IconReceipt className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Total Amount</p>
                <p className="text-2xl font-bold text-green-700">{formatCurrency(totalAmount)}</p>
              </div>
              <IconCurrencyDollar className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">Outstanding</p>
                <p className="text-2xl font-bold text-orange-700">{formatCurrency(totalOutstanding)}</p>
              </div>
              <IconClock className="text-orange-600" size={32} />
            </div>
          </div>
          <div className="bg-red-50 rounded-lg p-4 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-900">Overdue</p>
                <p className="text-2xl font-bold text-red-700">{overdueBills}</p>
              </div>
              <IconCalendar className="text-red-600" size={32} />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Paper shadow="sm">
          <Tabs value={activeTab} onChange={(value) => setActiveTab(value || "all")} color="#a33da1">
            <Tabs.List>
              <Tabs.Tab value="all">All Bills</Tabs.Tab>
              <Tabs.Tab value="pending">Pending</Tabs.Tab>
              <Tabs.Tab value="partially paid">Partially Paid</Tabs.Tab>
              <Tabs.Tab value="paid">Paid</Tabs.Tab>
              <Tabs.Tab value="overdue">Overdue</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value={activeTab} pt="md">
              <div className="p-4">
                {/* Search Bar */}
                <div className="mb-4">
                  <TextInput
                    placeholder="Search bills by number, supplier, or PO number..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    variant="filled"
                  />
                </div>

                <Table>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Bill Number</Table.Th>
                      <Table.Th>Supplier</Table.Th>
                      <Table.Th>PO Number</Table.Th>
                      <Table.Th>Bill Date</Table.Th>
                      <Table.Th>Due Date</Table.Th>
                      <Table.Th>Total Amount</Table.Th>
                      <Table.Th>Balance</Table.Th>
                      <Table.Th>Status</Table.Th>
                      <Table.Th>Actions</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {filteredBills.map((bill) => (
                      <Table.Tr key={bill.id}>
                        <Table.Td>
                          <span className="font-mono font-medium">{bill.billNumber}</span>
                        </Table.Td>
                        <Table.Td>
                          <div>
                            <div className="font-medium">{bill.supplierName}</div>
                            <div className="text-sm text-gray-500">{bill.supplierEmail}</div>
                          </div>
                        </Table.Td>
                        <Table.Td>
                          {bill.poNumber && (
                            <span className="font-mono text-sm">{bill.poNumber}</span>
                          )}
                        </Table.Td>
                        <Table.Td>{new Date(bill.billDate).toLocaleDateString()}</Table.Td>
                        <Table.Td>
                          <span className={
                            new Date(bill.dueDate) < new Date() && bill.status !== "Paid" 
                              ? "text-red-600 font-medium" 
                              : ""
                          }>
                            {new Date(bill.dueDate).toLocaleDateString()}
                          </span>
                        </Table.Td>
                        <Table.Td className="font-mono font-semibold">
                          {formatCurrency(bill.totalAmount)}
                        </Table.Td>
                        <Table.Td className="font-mono font-semibold">
                          <span className={bill.balanceAmount > 0 ? "text-red-600" : "text-green-600"}>
                            {formatCurrency(bill.balanceAmount)}
                          </span>
                        </Table.Td>
                        <Table.Td>
                          <div className="flex items-center gap-2">
                            {getStatusIcon(bill.status)}
                            <Badge color={getStatusColor(bill.status)} variant="light">
                              {bill.status}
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
                                View Bill
                              </Menu.Item>
                              <Menu.Item leftSection={<IconEdit size={14} />}>
                                Edit Bill
                              </Menu.Item>
                              <Menu.Item leftSection={<IconPrinter size={14} />}>
                                Print Bill
                              </Menu.Item>
                              {bill.balanceAmount > 0 && (
                                <Menu.Item leftSection={<IconCurrencyDollar size={14} />} color="green">
                                  Record Payment
                                </Menu.Item>
                              )}
                              {bill.status === "Pending" && (
                                <Menu.Item leftSection={<IconCheck size={14} />} color="blue">
                                  Mark as Paid
                                </Menu.Item>
                              )}
                              <Menu.Divider />
                              <Menu.Item leftSection={<IconTrash size={14} />} color="red">
                                Delete Bill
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

        {/* Add Bill Drawer */}
        <Drawer
          opened={billDrawerOpened}
          onClose={closeBillDrawer}
          title="Add Bill"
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
                <Select
                  label="Supplier"
                  placeholder="Select supplier"
                  variant="filled"
                  data={[
                    { value: "office", label: "Office Supplies Ltd" },
                    { value: "tech", label: "Tech Equipment Co" },
                    { value: "stationery", label: "Stationery World" },
                    { value: "utilities", label: "Utility Services Inc" }
                  ]}
                  required
                />
                <TextInput
                  label="Supplier Email"
                  placeholder="billing@supplier.com"
                  variant="filled"
                  type="email"
                />
              </div>
            </div>

            <Divider />

            {/* Bill Details */}
            <div>
              <h3 className="font-semibold mb-3">Bill Details</h3>
              <div className="space-y-3">
                <Grid>
                  <Grid.Col span={6}>
                    <TextInput
                      label="Bill Number"
                      placeholder="BILL-2024-005"
                      variant="filled"
                      required
                    />
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <TextInput
                      label="Reference/PO Number"
                      placeholder="PO-2024-001"
                      variant="filled"
                    />
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <TextInput
                      label="Bill Date"
                      type="date"
                      variant="filled"
                      required
                    />
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <TextInput
                      label="Due Date"
                      type="date"
                      variant="filled"
                      required
                    />
                  </Grid.Col>
                </Grid>
                <Select
                  label="Payment Terms"
                  variant="filled"
                  data={[
                    { value: "net15", label: "Net 15 days" },
                    { value: "net30", label: "Net 30 days" },
                    { value: "net60", label: "Net 60 days" },
                    { value: "immediate", label: "Due immediately" }
                  ]}
                  defaultValue="net30"
                />
              </div>
            </div>

            <Divider />

            {/* Bill Items */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">Bill Items</h3>
                <Button
                  size="sm"
                  variant="outline"
                  color="#a33da1"
                  leftSection={<IconPlus size={16} />}
                  onClick={addBillItem}
                >
                  Add Item
                </Button>
              </div>
              
              <div className="space-y-3">
                {billItems.map((item, index) => (
                  <div key={item.id} className="grid grid-cols-12 gap-2 items-end">
                    <div className="col-span-5">
                      <TextInput
                        label={index === 0 ? "Description" : ""}
                        placeholder="Item description"
                        variant="filled"
                        value={item.description}
                        onChange={(e) => updateBillItem(item.id, 'description', e.target.value)}
                      />
                    </div>
                    <div className="col-span-2">
                      <NumberInput
                        label={index === 0 ? "Qty" : ""}
                        placeholder="1"
                        variant="filled"
                        min={1}
                        value={item.quantity}
                        onChange={(value) => updateBillItem(item.id, 'quantity', value || 1)}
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
                        onChange={(value) => updateBillItem(item.id, 'unitPrice', value || 0)}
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
                        onClick={() => removeBillItem(item.id)}
                        disabled={billItems.length === 1}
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
                  <span className="font-mono">{formatCurrency(billSubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>VAT (16%):</span>
                  <span className="font-mono">{formatCurrency(billTax)}</span>
                </div>
                <Divider />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total:</span>
                  <span className="font-mono">{formatCurrency(billTotal)}</span>
                </div>
              </div>
            </div>

            <Divider />

            {/* Additional Information */}
            <div>
              <h3 className="font-semibold mb-3">Additional Information</h3>
              <Textarea
                label="Notes"
                placeholder="Any additional notes for this bill"
                variant="filled"
                rows={3}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                color="#ff6900"
                onClick={closeBillDrawer}
                fullWidth
              >
                Cancel
              </Button>
              <Button
                variant="outline"
                color="#a33da1"
                onClick={closeBillDrawer}
                fullWidth
              >
                Save as Draft
              </Button>
              <Button
                color="#a33da1"
                onClick={closeBillDrawer}
                fullWidth
              >
                Save Bill
              </Button>
            </div>
          </div>
        </Drawer>
      </div>
    </DashboardLayout>
  );
}
