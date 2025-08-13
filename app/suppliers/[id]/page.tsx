"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { Button, TextInput, Paper, Tabs, Table, Badge, ActionIcon, Menu, Modal } from "@mantine/core";
import { 
  IconArrowLeft,
  IconEdit,
  IconTrash,
  IconDots,
  IconDownload,
  IconEye,
  IconFileInvoice,
  IconReceipt,
  IconUsers,
  IconMail,
  IconPhone,
  IconMapPin,
  IconBuilding,
  IconCalendar,
  IconCreditCard,
  IconCurrency,
  IconClipboard,
  IconPlus,
  IconFilter
} from "@tabler/icons-react";
import { useState, use } from "react";
import { useDisclosure } from '@mantine/hooks';
import { useRouter } from "next/navigation";

interface Bill {
  id: string;
  vendor: string;
  billDate: string;
  dueDate: string;
  amount: number;
  status: "Paid" | "Sent" | "Draft" | "Overdue" | "Partially Paid";
}

interface Payment {
  id: string;
  billId: string;
  date: string;
  amount: number;
  method: string;
  reference: string;
}

export default function VendorDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [opened, { open, close }] = useDisclosure(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [dateFrom, setDateFrom] = useState("2024-01-01");
  const [dateTo, setDateTo] = useState("2025-08-31");

  // Mock vendor data
  const vendor = {
    id: resolvedParams.id,
    vendorCode: "#VEND000001",
    name: "Anthony B Renfroe",
    email: "anthony@capytep.com",
    phone: "+15733533404",
    company: "Anthony B Renfroe",
    address: "4351 Maple Court, Jefferson City, Missouri, 80976",
    city: "Jefferson City",
    state: "Missouri",
    postalCode: "80976",
    country: "United States",
    taxNumber: "+15733533404",
    vendorType: "Business",
    status: "Active",
    createdDate: "Apr 7, 2025",
    creditLimit: 500000,
    paymentTerms: "Net 30",
    balance: 736.05,
    totalBills: 103.95,
    totalPayments: 2,
    averageBills: 51.98,
    paidAmount: 40.00,
    outstandingAmount: 863.95
  };

  // Mock bills data
  const bills: Bill[] = [
    { id: "#BILL000031", vendor: "Anthony B Renfroe", billDate: "Apr 25, 2025", dueDate: "Jun 7, 2025", amount: 5.35, status: "Partially Paid" },
    { id: "#BILL000030", vendor: "Anthony B Renfroe", billDate: "Apr 10, 2025", dueDate: "May 10, 2025", amount: 69.30, status: "Sent" }
  ];

  // Mock payments data  
  const payments: Payment[] = [
    { id: "#PAY001", billId: "#BILL000031", date: "Jun 7, 2025", amount: 2.68, method: "Bank Transfer", reference: "TXN123456789" },
    { id: "#PAY002", billId: "#BILL000030", date: "May 10, 2025", amount: 34.65, method: "Credit Card", reference: "CC987654321" }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'paid': return 'green';
      case 'sent': return 'blue';
      case 'draft': return 'gray';
      case 'overdue': return 'red';
      case 'partially paid': return 'orange';
      default: return 'gray';
    }
  };

  const generateStatement = () => {
    // Generate vendor statement logic
    console.log("Generating vendor statement...");
  };

  const downloadStatement = () => {
    // Download statement logic
    console.log("Downloading statement...");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-2xl border border-emerald-100 shadow-sm">
          <div className="flex items-center gap-4">
            <Button
              variant="subtle"
              leftSection={<IconArrowLeft size={16} />}
              onClick={() => router.back()}
              color="gray"
              className="hover:bg-white hover:shadow-md transition-all duration-200"
            >
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Manage Vendor Detail
              </h1>
              <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
                <span className="px-2 py-1 bg-white rounded-md shadow-sm">Dashboard</span>
                <span className="text-emerald-400">›</span>
                <span className="px-2 py-1 bg-white rounded-md shadow-sm">Vendor</span>
                <span className="text-emerald-400">›</span>
                <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-md font-medium">{vendor.name}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <Button
              leftSection={<IconPlus size={16} />}
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg hover:shadow-xl transition-all duration-200"
              variant="filled"
              radius="xl"
              size="md"
            >
              Create Bill
            </Button>
            <Button
              leftSection={<IconClipboard size={16} />}
              className="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-200"
              variant="filled"
              radius="xl"
              size="md"
              onClick={open}
            >
              Statement
            </Button>
          </div>
        </div>

        {/* Vendor Info Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Vendor Info */}
          <Paper shadow="lg" p="xl" radius="2xl" className="border-0 bg-gradient-to-br from-emerald-50 to-green-50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-r from-emerald-500 to-green-500 rounded-xl shadow-lg">
                  <IconBuilding size={20} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">Vendor Info</h3>
              </div>
              <ActionIcon variant="subtle" color="green" size="lg" className="hover:bg-green-100 transition-colors duration-200">
                <IconEdit size={18} />
              </ActionIcon>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm">
                <IconUsers size={18} className="text-emerald-500" />
                <div>
                  <p className="font-semibold text-gray-900">{vendor.name}</p>
                  <p className="text-sm text-gray-600 font-medium">{vendor.vendorCode}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm">
                <IconMail size={18} className="text-blue-500" />
                <p className="text-sm font-medium text-gray-700">{vendor.email}</p>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm">
                <IconPhone size={18} className="text-orange-500" />
                <p className="text-sm font-medium text-gray-700">{vendor.phone}</p>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm">
                <IconBuilding size={18} className="text-purple-500" />
                <p className="text-sm font-medium text-gray-700">{vendor.company}</p>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm">
                <IconMapPin size={18} className="text-red-500" />
                <p className="text-sm font-medium text-gray-700">{vendor.address}</p>
              </div>
            </div>
          </Paper>

          {/* Billing Info */}
          <Paper shadow="lg" p="xl" radius="2xl" className="border-0 bg-gradient-to-br from-blue-50 to-indigo-50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl shadow-lg">
                  <IconReceipt size={20} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">Billing Info</h3>
              </div>
              <ActionIcon variant="subtle" color="blue" size="lg" className="hover:bg-blue-100 transition-colors duration-200">
                <IconEdit size={18} />
              </ActionIcon>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <p className="text-sm text-blue-600 font-semibold mb-1">Vendor Name</p>
                <p className="font-semibold text-gray-900">{vendor.name}</p>
              </div>
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <p className="text-sm text-blue-600 font-semibold mb-1">Address</p>
                <p className="text-sm text-gray-700 font-medium">{vendor.address}</p>
              </div>
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <p className="text-sm text-blue-600 font-semibold mb-1">Location</p>
                <p className="text-sm text-gray-700 font-medium">{vendor.city}, {vendor.state}, {vendor.postalCode}</p>
              </div>
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <p className="text-sm text-blue-600 font-semibold mb-1">Country & Tax</p>
                <p className="text-sm text-gray-700 font-medium">{vendor.country}</p>
                <p className="text-xs text-gray-500 mt-1">Tax Number: {vendor.taxNumber}</p>
              </div>
            </div>
          </Paper>

          {/* Shipping Info */}
          <Paper shadow="lg" p="xl" radius="2xl" className="border-0 bg-gradient-to-br from-orange-50 to-amber-50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl shadow-lg">
                  <IconMapPin size={20} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">Shipping Info</h3>
              </div>
              <ActionIcon variant="subtle" color="orange" size="lg" className="hover:bg-orange-100 transition-colors duration-200">
                <IconEdit size={18} />
              </ActionIcon>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <p className="text-sm text-orange-600 font-semibold mb-1">Same as Billing</p>
                <p className="font-semibold text-gray-900">{vendor.name}</p>
              </div>
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <p className="text-sm text-orange-600 font-semibold mb-1">Address</p>
                <p className="text-sm text-gray-700 font-medium">{vendor.address}</p>
              </div>
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <p className="text-sm text-orange-600 font-semibold mb-1">Location</p>
                <p className="text-sm text-gray-700 font-medium">{vendor.city}, {vendor.state}, {vendor.postalCode}</p>
              </div>
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <p className="text-sm text-orange-600 font-semibold mb-1">Country</p>
                <p className="text-sm text-gray-700 font-medium">{vendor.country}</p>
              </div>
            </div>
          </Paper>
        </div>

        {/* Company Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <Paper shadow="lg" p="xl" radius="2xl" className="border-0 bg-gradient-to-br from-purple-50 to-indigo-50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl shadow-lg">
                <IconReceipt size={20} className="text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">Purchase Orders</h3>
            </div>
            <div className="space-y-3">
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <p className="text-2xl font-bold text-purple-600">24</p>
                <p className="text-xs text-gray-500 font-medium">Total Orders</p>
              </div>
              <div className="p-3 bg-white rounded-xl shadow-sm">
                <p className="text-sm font-semibold text-gray-700">$45,230</p>
                <p className="text-xs text-gray-500">Total Value</p>
              </div>
            </div>
          </Paper>

          <Paper shadow="lg" p="xl" radius="2xl" className="border-0 bg-gradient-to-br from-pink-50 to-rose-50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl shadow-lg">
                <IconReceipt size={20} className="text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">Purchases</h3>
            </div>
            <div className="space-y-3">
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <p className="text-2xl font-bold text-pink-600">18</p>
                <p className="text-xs text-gray-500 font-medium">Total Purchases</p>
              </div>
              <div className="p-3 bg-white rounded-xl shadow-sm">
                <p className="text-sm font-semibold text-gray-700">$32,150</p>
                <p className="text-xs text-gray-500">Total Amount</p>
              </div>
            </div>
          </Paper>

          <Paper shadow="lg" p="xl" radius="2xl" className="border-0 bg-gradient-to-br from-cyan-50 to-sky-50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-gradient-to-r from-cyan-500 to-sky-500 rounded-xl shadow-lg">
                <IconClipboard size={20} className="text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">Payments</h3>
            </div>
            <div className="space-y-3">
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <p className="text-2xl font-bold text-cyan-600">15</p>
                <p className="text-xs text-gray-500 font-medium">Total Payments</p>
              </div>
              <div className="p-3 bg-white rounded-xl shadow-sm">
                <p className="text-sm font-semibold text-gray-700">$28,900</p>
                <p className="text-xs text-gray-500">Amount Paid</p>
              </div>
            </div>
          </Paper>
        </div>

        {/* Company Info */}
        <Paper shadow="lg" p="xl" radius="2xl" className="mb-8 border-0 bg-gradient-to-br from-slate-50 to-gray-50 hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-gradient-to-r from-slate-500 to-gray-600 rounded-xl shadow-lg">
              <IconBuilding size={20} className="text-white" />
            </div>
            <h3 className="font-bold text-gray-900 text-xl">Company Overview</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <p className="text-sm text-slate-600 font-semibold mb-1">Vendor ID</p>
              <p className="font-bold text-lg text-gray-900">{vendor.vendorCode}</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <p className="text-sm text-slate-600 font-semibold mb-1">Date of Creation</p>
              <p className="font-bold text-lg text-gray-900">{vendor.createdDate}</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <p className="text-sm text-slate-600 font-semibold mb-1">Balance</p>
              <p className="font-bold text-lg text-orange-600">{formatCurrency(vendor.balance)}</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <p className="text-sm text-slate-600 font-semibold mb-1">Overdue</p>
              <p className="font-bold text-lg text-red-600">{formatCurrency(863.95)}</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <p className="text-sm text-slate-600 font-semibold mb-1">Total Sum of Bills</p>
              <p className="font-bold text-lg text-gray-900">{formatCurrency(vendor.totalBills)}</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <p className="text-sm text-slate-600 font-semibold mb-1">Quantity of Bills</p>
              <p className="font-bold text-lg text-gray-900">{vendor.totalPayments}</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <p className="text-sm text-slate-600 font-semibold mb-1">Average Sales</p>
              <p className="font-bold text-lg text-gray-900">{formatCurrency(vendor.averageBills)}</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <p className="text-sm text-slate-600 font-semibold mb-1">Paid Amount</p>
              <p className="font-bold text-lg text-green-600">{formatCurrency(vendor.paidAmount)}</p>
            </div>
          </div>
        </Paper>

        {/* Tabs */}
        <Tabs value={activeTab} onChange={(value) => setActiveTab(value || "overview")} color="emerald">
          <Tabs.List className="border-0 bg-gradient-to-r from-emerald-50 to-teal-50 p-2 rounded-2xl shadow-lg mb-6">
            <Tabs.Tab 
              value="bills" 
              leftSection={<IconFileInvoice size={16} />}
              className="font-semibold text-gray-700 hover:text-emerald-600 data-[active]:bg-gradient-to-r data-[active]:from-emerald-500 data-[active]:to-teal-500 data-[active]:text-white data-[active]:shadow-lg rounded-xl transition-all duration-300"
            >
              Bills
            </Tabs.Tab>
            <Tabs.Tab 
              value="payments" 
              leftSection={<IconCreditCard size={16} />}
              className="font-semibold text-gray-700 hover:text-emerald-600 data-[active]:bg-gradient-to-r data-[active]:from-emerald-500 data-[active]:to-teal-500 data-[active]:text-white data-[active]:shadow-lg rounded-xl transition-all duration-300"
            >
              Payments
            </Tabs.Tab>
            <Tabs.Tab 
              value="statements" 
              leftSection={<IconClipboard size={16} />}
              className="font-semibold text-gray-700 hover:text-emerald-600 data-[active]:bg-gradient-to-r data-[active]:from-emerald-500 data-[active]:to-teal-500 data-[active]:text-white data-[active]:shadow-lg rounded-xl transition-all duration-300"
            >
              Statements
            </Tabs.Tab>
          </Tabs.List>

          {/* Bills Tab */}
          <Tabs.Panel value="bills" pt="md">
            <Paper shadow="lg" p="xl" radius="2xl" className="border-0 bg-gradient-to-br from-blue-50 to-indigo-50">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl shadow-lg">
                    <IconFileInvoice size={20} className="text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-xl">Bills</h3>
                </div>
                <div className="flex gap-3">
                  <TextInput
                    placeholder="10 entries per page"
                    size="md"
                    variant="filled"
                    className="w-40"
                    radius="xl"
                  />
                  <TextInput
                    placeholder="Search..."
                    size="md"
                    variant="filled"
                    className="w-48"
                    radius="xl"
                  />
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <Table striped highlightOnHover className="bg-white">
                  <Table.Thead className="bg-gradient-to-r from-blue-500 to-indigo-500">
                    <Table.Tr>
                      <Table.Th className="text-white font-bold">Bill</Table.Th>
                      <Table.Th className="text-white font-bold">Bill Date</Table.Th>
                      <Table.Th className="text-white font-bold">Due Date</Table.Th>
                      <Table.Th className="text-white font-bold">Amount Due</Table.Th>
                      <Table.Th className="text-white font-bold">Status</Table.Th>
                      <Table.Th className="text-white font-bold">Action</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {bills.map((bill) => (
                      <Table.Tr key={bill.id} className="hover:bg-blue-50 transition-colors duration-200">
                        <Table.Td className="font-medium text-gray-900">{bill.id}</Table.Td>
                        <Table.Td className="text-gray-700">{bill.billDate}</Table.Td>
                        <Table.Td className={`${bill.status === 'Overdue' ? 'text-red-600 font-semibold' : 'text-gray-700'}`}>
                          {bill.dueDate}
                        </Table.Td>
                        <Table.Td className="font-mono font-semibold text-gray-900">{formatCurrency(bill.amount)}</Table.Td>
                        <Table.Td>
                          <Badge color={getStatusColor(bill.status)} variant="light" radius="md" className="font-medium">
                            {bill.status}
                          </Badge>
                        </Table.Td>
                        <Table.Td>
                          <div className="flex gap-1">
                            <ActionIcon variant="filled" color="gray" size="sm" radius="xl" className="hover:scale-110 transition-transform duration-200">
                              <IconEye size={12} />
                            </ActionIcon>
                            <ActionIcon variant="filled" color="orange" size="sm" radius="xl" className="hover:scale-110 transition-transform duration-200">
                              <IconDownload size={12} />
                            </ActionIcon>
                            <ActionIcon variant="filled" color="cyan" size="sm" radius="xl" className="hover:scale-110 transition-transform duration-200">
                              <IconEdit size={12} />
                            </ActionIcon>
                            <ActionIcon variant="filled" color="red" size="sm" radius="xl" className="hover:scale-110 transition-transform duration-200">
                              <IconTrash size={12} />
                            </ActionIcon>
                          </div>
                        </Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </div>
              <div className="flex items-center justify-between mt-6 px-4 pb-2">
                <span className="text-sm text-gray-600 font-medium">Showing 1 to 2 of 2 entries</span>
                <div className="flex gap-2">
                  <Button size="xs" variant="outline" disabled className="border-blue-200 text-blue-600">1</Button>
                  <Button size="xs" variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50">2</Button>
                  <Button size="xs" variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50">›</Button>
                </div>
              </div>
            </Paper>
          </Tabs.Panel>

          {/* Payments Tab */}
          <Tabs.Panel value="payments" pt="md">
            <Paper shadow="lg" p="xl" radius="2xl" className="border-0 bg-gradient-to-br from-green-50 to-emerald-50">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl shadow-lg">
                    <IconCreditCard size={20} className="text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-xl">Payment History</h3>
                </div>
                <div className="flex gap-3">
                  <Button 
                    leftSection={<IconFilter size={16} />} 
                    variant="outline" 
                    size="md"
                    radius="xl"
                    className="border-green-200 text-green-600 hover:bg-green-50"
                  >
                    Filter
                  </Button>
                  <Button 
                    leftSection={<IconPlus size={16} />} 
                    size="md"
                    radius="xl"
                    className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    Record Payment
                  </Button>
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <Table striped highlightOnHover className="bg-white">
                  <Table.Thead className="bg-gradient-to-r from-green-500 to-emerald-500">
                    <Table.Tr>
                      <Table.Th className="text-white font-bold">Payment ID</Table.Th>
                      <Table.Th className="text-white font-bold">Bill</Table.Th>
                      <Table.Th className="text-white font-bold">Date</Table.Th>
                      <Table.Th className="text-white font-bold">Amount</Table.Th>
                      <Table.Th className="text-white font-bold">Method</Table.Th>
                      <Table.Th className="text-white font-bold">Reference</Table.Th>
                      <Table.Th className="text-white font-bold">Action</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {payments.map((payment) => (
                      <Table.Tr key={payment.id} className="hover:bg-green-50 transition-colors duration-200">
                        <Table.Td className="font-medium text-gray-900">{payment.id}</Table.Td>
                        <Table.Td className="text-gray-700">{payment.billId}</Table.Td>
                        <Table.Td className="text-gray-700">{payment.date}</Table.Td>
                        <Table.Td className="font-mono font-semibold text-gray-900">{formatCurrency(payment.amount)}</Table.Td>
                        <Table.Td>
                          <Badge color="blue" variant="light" radius="md" className="font-medium">
                            {payment.method}
                          </Badge>
                        </Table.Td>
                        <Table.Td className="font-mono text-sm text-gray-600">{payment.reference}</Table.Td>
                        <Table.Td>
                          <div className="flex gap-1">
                            <ActionIcon variant="filled" color="gray" size="sm" radius="xl" className="hover:scale-110 transition-transform duration-200">
                              <IconEye size={12} />
                            </ActionIcon>
                            <ActionIcon variant="filled" color="orange" size="sm" radius="xl" className="hover:scale-110 transition-transform duration-200">
                              <IconDownload size={12} />
                            </ActionIcon>
                          </div>
                        </Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </div>
            </Paper>
          </Tabs.Panel>

          {/* Statements Tab */}
          <Tabs.Panel value="statements" pt="md">
            <Paper shadow="lg" p="xl" radius="2xl" className="border-0 bg-gradient-to-br from-purple-50 to-violet-50">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-gradient-to-r from-purple-500 to-violet-500 rounded-xl shadow-lg">
                    <IconClipboard size={20} className="text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-xl">Vendor Statements</h3>
                </div>
                <div className="flex gap-3">
                  <Button 
                    leftSection={<IconDownload size={16} />} 
                    variant="outline" 
                    size="md"
                    radius="xl"
                    className="border-purple-200 text-purple-600 hover:bg-purple-50"
                  >
                    Download All
                  </Button>
                  <Button 
                    leftSection={<IconPlus size={16} />} 
                    size="md"
                    radius="xl"
                    className="bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                    onClick={open}
                  >
                    Generate Statement
                  </Button>
                </div>
              </div>
              <div className="text-center py-12 bg-white rounded-2xl shadow-sm">
                <div className="p-4 bg-gradient-to-r from-purple-100 to-violet-100 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                  <IconClipboard size={32} className="text-purple-600" />
                </div>
                <p className="text-gray-700 font-semibold text-lg mb-2">No statements generated yet</p>
                <p className="text-sm text-gray-500">Click "Generate Statement" to create a new vendor statement</p>
              </div>
            </Paper>
          </Tabs.Panel>
        </Tabs>

        {/* Statement Modal */}
        <Modal opened={opened} onClose={close} title="Vendor Statement" size="md" radius="md">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <TextInput
                label="From Date"
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                variant="filled"
                radius="md"
              />
              <TextInput
                label="Until Date"
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                variant="filled"
                radius="md"
              />
            </div>
            <div className="text-center py-4">
              <h4 className="font-semibold text-lg">Anthony B Renfroe Statement</h4>
              <p className="text-gray-500">{dateFrom} to {dateTo}</p>
            </div>
            <div className="flex gap-2">
              <Button 
                onClick={generateStatement} 
                color="#10b981"
                variant="filled"
                className="flex-1" 
                radius="md"
                leftSection={<IconEye size={16} />}
              >
                Preview Statement
              </Button>
              <Button 
                onClick={downloadStatement} 
                color="#a33da1"
                variant="filled"
                className="flex-1" 
                radius="md"
                leftSection={<IconDownload size={16} />}
              >
                Download PDF
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </DashboardLayout>
  );
}
