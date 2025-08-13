"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { Button, TextInput, Paper, Tabs, Table, Badge, ActionIcon, Menu, Modal, Progress } from "@mantine/core";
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

interface Invoice {
  id: string;
  customer: string;
  issueDate: string;
  dueDate: string;
  amount: number;
  status: "Paid" | "Sent" | "Draft" | "Overdue";
}

interface Proposal {
  id: string;
  title: string;
  issueDate: string;
  amount: number;
  status: "Pending" | "Accepted" | "Rejected";
}

interface Payment {
  id: string;
  invoiceId: string;
  date: string;
  amount: number;
  method: string;
  reference: string;
}

export default function CustomerDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [opened, { open, close }] = useDisclosure(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [dateFrom, setDateFrom] = useState("2025-01-01");
  const [dateTo, setDateTo] = useState("2025-12-31");

  // Mock customer data
  const customer = {
    id: resolvedParams.id,
    customerCode: "#CUST000001",
    name: "Teresa B Mathis",
    email: "teresa.mathis@example.com",
    phone: "+254712345678",
    company: "Bombay Talkers Compal",
    address: "198, Bombay Talkers Compal, Himanchalural Road, Malad (west)",
    city: "Mumbai",
    state: "Maharashtra",
    postalCode: "400064",
    country: "India",
    taxNumber: "02228856140",
    customerType: "Business",
    status: "Active",
    createdDate: "Apr 7, 2025",
    creditLimit: 500000,
    paymentTerms: "Net 30",
    balance: 125000,
    totalSales: 2500000,
    totalInvoices: 47,
    totalQuotations: 12,
    averageSales: 53191.49,
    paidAmount: 2375000,
    outstandingAmount: 125000
  };

  // Mock invoices data
  const invoices: Invoice[] = [
    { id: "#INV000003", customer: "Teresa B Mathis", issueDate: "May 21, 2025", dueDate: "Jul 5, 2025", amount: 70500.00, status: "Paid" },
    { id: "#INV000025", customer: "Teresa B Mathis", issueDate: "May 9, 2025", dueDate: "May 10, 2025", amount: 311.00, status: "Paid" },
    { id: "#INV000024", customer: "Teresa B Mathis", issueDate: "Nov 4, 2025", dueDate: "Dec 2, 2025", amount: 350.00, status: "Paid" },
    { id: "#INV000023", customer: "Teresa B Mathis", issueDate: "Sep 17, 2025", dueDate: "Sep 30, 2025", amount: 5155.95, status: "Paid" },
    { id: "#INV000032", customer: "Teresa B Mathis", issueDate: "Oct 8, 2025", dueDate: "Oct 10, 2025", amount: 5300.00, status: "Sent" }
  ];

  // Mock proposals data
  const proposals: Proposal[] = [
    { id: "#PROP00006", title: "Website Development", issueDate: "Jul 2, 2025", amount: 155000, status: "Pending" },
    { id: "#PROP00027", title: "Mobile App Development", issueDate: "May 10, 2025", amount: 140125, status: "Accepted" },
    { id: "#PROP00024", title: "Digital Marketing", issueDate: "Jun 8, 2025", amount: 55000, status: "Accepted" },
    { id: "#PROP00015", title: "SEO Optimization", issueDate: "Apr 7, 2025", amount: 110355, status: "Pending" },
    { id: "#PROP00025", title: "Content Management", issueDate: "Apr 7, 2025", amount: 89394, status: "Accepted" }
  ];

  // Mock payments data
  const payments: Payment[] = [
    { id: "#PAY001", invoiceId: "#INV000003", date: "Jul 5, 2025", amount: 70500.00, method: "Bank Transfer", reference: "TXN123456789" },
    { id: "#PAY002", invoiceId: "#INV000025", date: "May 10, 2025", amount: 311.00, method: "Credit Card", reference: "CC987654321" },
    { id: "#PAY003", invoiceId: "#INV000024", date: "Dec 2, 2025", amount: 350.00, method: "Cash", reference: "CASH001" },
    { id: "#PAY004", invoiceId: "#INV000023", date: "Sep 30, 2025", amount: 5155.95, method: "Bank Transfer", reference: "TXN555666777" }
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
      case 'pending': return 'orange';
      case 'accepted': return 'green';
      case 'rejected': return 'red';
      default: return 'gray';
    }
  };

  const generateStatement = () => {
    // Generate customer statement logic
    console.log("Generating customer statement...");
  };

  const downloadStatement = () => {
    // Download statement logic
    console.log("Downloading statement...");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-2xl border border-purple-100 shadow-sm">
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
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Manage Customer Detail
              </h1>
              <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
                <span className="px-2 py-1 bg-white rounded-md shadow-sm">Dashboard</span>
                <span className="text-purple-400">›</span>
                <span className="px-2 py-1 bg-white rounded-md shadow-sm">Customer</span>
                <span className="text-purple-400">›</span>
                <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-md font-medium">{customer.name}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <Button
              leftSection={<IconPlus size={16} />}
              className="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-200"
              variant="filled"
              radius="xl"
              size="md"
              onClick={() => router.push('/sales-invoices/create')}
            >
              Create Invoice
            </Button>
            <Button
              leftSection={<IconPlus size={16} />}
              className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-lg hover:shadow-xl transition-all duration-200"
              variant="filled"
              radius="xl"
              size="md"
            >
              Create Proposal
            </Button>
            <Button
              leftSection={<IconClipboard size={16} />}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transition-all duration-200"
              variant="filled"
              radius="xl"
              size="md"
              onClick={open}
            >
              Statement
            </Button>
          </div>
        </div>

        {/* Customer Info Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Customer Info */}
          <Paper shadow="lg" p="xl" radius="2xl" className="border-0 bg-gradient-to-br from-blue-50 to-indigo-50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl shadow-lg">
                  <IconUsers size={20} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">Customer Info</h3>
              </div>
              <ActionIcon variant="subtle" color="blue" size="lg" className="hover:bg-blue-100 transition-colors duration-200">
                <IconEdit size={18} />
              </ActionIcon>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm">
                <IconUsers size={18} className="text-blue-500" />
                <div>
                  <p className="font-semibold text-gray-900">{customer.name}</p>
                  <p className="text-sm text-gray-600 font-medium">{customer.customerCode}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm">
                <IconMail size={18} className="text-emerald-500" />
                <p className="text-sm font-medium text-gray-700">{customer.email}</p>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm">
                <IconPhone size={18} className="text-orange-500" />
                <p className="text-sm font-medium text-gray-700">{customer.phone}</p>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm">
                <IconBuilding size={18} className="text-purple-500" />
                <p className="text-sm font-medium text-gray-700">{customer.company}</p>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm">
                <IconMapPin size={18} className="text-red-500" />
                <p className="text-sm font-medium text-gray-700">{customer.address}</p>
              </div>
            </div>
          </Paper>

          {/* Billing Info */}
          <Paper shadow="lg" p="xl" radius="2xl" className="border-0 bg-gradient-to-br from-emerald-50 to-green-50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-r from-emerald-500 to-green-500 rounded-xl shadow-lg">
                  <IconReceipt size={20} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">Billing Info</h3>
              </div>
              <ActionIcon variant="subtle" color="green" size="lg" className="hover:bg-green-100 transition-colors duration-200">
                <IconEdit size={18} />
              </ActionIcon>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <p className="text-sm text-emerald-600 font-semibold mb-1">Company</p>
                <p className="font-semibold text-gray-900">{customer.company}</p>
              </div>
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <p className="text-sm text-emerald-600 font-semibold mb-1">Address</p>
                <p className="text-sm text-gray-700 font-medium">{customer.address}</p>
              </div>
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <p className="text-sm text-emerald-600 font-semibold mb-1">Location</p>
                <p className="text-sm text-gray-700 font-medium">{customer.city}, {customer.state}, {customer.postalCode}</p>
              </div>
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <p className="text-sm text-emerald-600 font-semibold mb-1">Country & Tax</p>
                <p className="text-sm text-gray-700 font-medium">{customer.country}</p>
                <p className="text-xs text-gray-500 mt-1">Tax Number: {customer.taxNumber}</p>
              </div>
            </div>
          </Paper>

          {/* Shipping Info */}
          <Paper shadow="lg" p="xl" radius="2xl" className="border-0 bg-gradient-to-br from-purple-50 to-pink-50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl shadow-lg">
                  <IconMapPin size={20} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">Shipping Info</h3>
              </div>
              <ActionIcon variant="subtle" color="purple" size="lg" className="hover:bg-purple-100 transition-colors duration-200">
                <IconEdit size={18} />
              </ActionIcon>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <p className="text-sm text-purple-600 font-semibold mb-1">Same as Billing</p>
                <p className="font-semibold text-gray-900">{customer.company}</p>
              </div>
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <p className="text-sm text-purple-600 font-semibold mb-1">Address</p>
                <p className="text-sm text-gray-700 font-medium">{customer.address}</p>
              </div>
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <p className="text-sm text-purple-600 font-semibold mb-1">Location</p>
                <p className="text-sm text-gray-700 font-medium">{customer.city}, {customer.state}, {customer.postalCode}</p>
              </div>
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <p className="text-sm text-purple-600 font-semibold mb-1">Country & Tax</p>
                <p className="text-sm text-gray-700 font-medium">{customer.country}</p>
                <p className="text-xs text-gray-500 mt-1">Tax Number: {customer.taxNumber}</p>
              </div>
            </div>
          </Paper>
        </div>

        {/* Company Info */}
        <Paper shadow="xl" p="xl" radius="2xl" className="border-0 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl shadow-lg">
              <IconBuilding size={24} className="text-white" />
            </div>
            <h3 className="font-bold text-2xl bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">Company Metrics</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 border border-amber-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <IconUsers size={20} className="text-blue-600" />
                </div>
                <p className="text-sm text-gray-600 font-semibold">Customer ID</p>
              </div>
              <p className="font-bold text-xl text-gray-900">{customer.customerCode}</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 border border-amber-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-green-100 rounded-lg">
                  <IconCalendar size={20} className="text-green-600" />
                </div>
                <p className="text-sm text-gray-600 font-semibold">Date of Creation</p>
              </div>
              <p className="font-bold text-xl text-gray-900">{customer.createdDate}</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 border border-amber-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <IconCurrency size={20} className="text-orange-600" />
                </div>
                <p className="text-sm text-gray-600 font-semibold">Balance</p>
              </div>
              <p className="font-bold text-xl text-orange-600">{formatCurrency(customer.balance)}</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 border border-amber-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-red-100 rounded-lg">
                  <IconCurrency size={20} className="text-red-600" />
                </div>
                <p className="text-sm text-gray-600 font-semibold">Overdue</p>
              </div>
              <p className="font-bold text-xl text-red-600">{formatCurrency(12500)}</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 border border-amber-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <IconFileInvoice size={20} className="text-purple-600" />
                </div>
                <p className="text-sm text-gray-600 font-semibold">Total Sum of Invoices</p>
              </div>
              <p className="font-bold text-xl text-gray-900">{formatCurrency(customer.totalSales)}</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 border border-amber-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <IconReceipt size={20} className="text-indigo-600" />
                </div>
                <p className="text-sm text-gray-600 font-semibold">Quantity of Invoices</p>
              </div>
              <p className="font-bold text-xl text-gray-900">{customer.totalInvoices}</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 border border-amber-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-cyan-100 rounded-lg">
                  <IconCurrency size={20} className="text-cyan-600" />
                </div>
                <p className="text-sm text-gray-600 font-semibold">Average Sales</p>
              </div>
              <p className="font-bold text-xl text-gray-900">{formatCurrency(customer.averageSales)}</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 border border-amber-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <IconCurrency size={20} className="text-emerald-600" />
                </div>
                <p className="text-sm text-gray-600 font-semibold">Paid Amount</p>
              </div>
              <p className="font-bold text-xl text-emerald-600">{formatCurrency(customer.paidAmount)}</p>
            </div>
          </div>
        </Paper>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-xl border-0 overflow-hidden">
          <Tabs value={activeTab} onChange={(value) => setActiveTab(value || "overview")} color="#a33da1" className="p-6">
            <Tabs.List className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-2 border border-purple-100">
              <Tabs.Tab 
                value="proposals" 
                leftSection={<IconFileInvoice size={18} />}
                className="text-purple-700 font-semibold data-[active]:bg-gradient-to-r data-[active]:from-purple-500 data-[active]:to-pink-500 data-[active]:text-white rounded-lg px-6 py-3 transition-all duration-200"
              >
                Proposals
              </Tabs.Tab>
              <Tabs.Tab 
                value="invoices" 
                leftSection={<IconReceipt size={18} />}
                className="text-purple-700 font-semibold data-[active]:bg-gradient-to-r data-[active]:from-purple-500 data-[active]:to-pink-500 data-[active]:text-white rounded-lg px-6 py-3 transition-all duration-200"
              >
                Invoices
              </Tabs.Tab>
              <Tabs.Tab 
                value="payments" 
                leftSection={<IconCreditCard size={18} />}
                className="text-purple-700 font-semibold data-[active]:bg-gradient-to-r data-[active]:from-purple-500 data-[active]:to-pink-500 data-[active]:text-white rounded-lg px-6 py-3 transition-all duration-200"
              >
                Payments
              </Tabs.Tab>
              <Tabs.Tab 
                value="statements" 
                leftSection={<IconClipboard size={18} />}
                className="text-purple-700 font-semibold data-[active]:bg-gradient-to-r data-[active]:from-purple-500 data-[active]:to-pink-500 data-[active]:text-white rounded-lg px-6 py-3 transition-all duration-200"
              >
                Statements
              </Tabs.Tab>
            </Tabs.List>

          {/* Proposals Tab */}
          <Tabs.Panel value="proposals" pt="md">
            <Paper shadow="sm" p="lg" radius="lg" className="border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Proposal</h3>
                <div className="flex gap-2">
                  <Button leftSection={<IconFilter size={16} />} variant="outline" size="sm">
                    Filter
                  </Button>
                  <Button leftSection={<IconPlus size={16} />} color="#a33da1" size="sm">
                    Add Proposal
                  </Button>
                </div>
              </div>
              <Table striped highlightOnHover>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Proposal</Table.Th>
                    <Table.Th>Issue Date</Table.Th>
                    <Table.Th>Amount</Table.Th>
                    <Table.Th>Status</Table.Th>
                    <Table.Th>Action</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {proposals.map((proposal) => (
                    <Table.Tr key={proposal.id}>
                      <Table.Td>
                        <div>
                          <p className="font-medium">{proposal.id}</p>
                          <p className="text-sm text-gray-500">{proposal.title}</p>
                        </div>
                      </Table.Td>
                      <Table.Td>{proposal.issueDate}</Table.Td>
                      <Table.Td className="font-mono">{formatCurrency(proposal.amount)}</Table.Td>
                      <Table.Td>
                        <Badge color={getStatusColor(proposal.status)} variant="light" radius="md">
                          {proposal.status}
                        </Badge>
                      </Table.Td>
                      <Table.Td>
                        <div className="flex gap-1">
                          <ActionIcon variant="filled" color="cyan" size="sm" radius="md">
                            <IconEye size={12} />
                          </ActionIcon>
                          <ActionIcon variant="filled" color="green" size="sm" radius="md">
                            <IconEdit size={12} />
                          </ActionIcon>
                          <ActionIcon variant="filled" color="orange" size="sm" radius="md">
                            <IconDownload size={12} />
                          </ActionIcon>
                          <ActionIcon variant="filled" color="red" size="sm" radius="md">
                            <IconTrash size={12} />
                          </ActionIcon>
                        </div>
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Paper>
          </Tabs.Panel>

          {/* Invoices Tab */}
          <Tabs.Panel value="invoices" pt="xl">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl shadow-lg">
                    <IconReceipt size={24} className="text-white" />
                  </div>
                  <h3 className="font-bold text-2xl text-gray-900">Invoice Management</h3>
                </div>
                <div className="flex gap-3">
                  <Button 
                    leftSection={<IconFilter size={16} />} 
                    variant="outline" 
                    size="md"
                    className="border-blue-200 text-blue-700 hover:bg-blue-50 rounded-xl font-semibold"
                  >
                    Filter
                  </Button>
                  <Button 
                    leftSection={<IconPlus size={16} />} 
                    className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl font-semibold"
                    size="md"
                  >
                    Add Invoice
                  </Button>
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-lg border border-blue-100 overflow-hidden">
                <Table highlightOnHover className="bg-transparent">
                  <Table.Thead className="bg-gradient-to-r from-blue-500 to-indigo-500">
                    <Table.Tr>
                      <Table.Th className="text-white font-bold py-4 px-6">Invoice</Table.Th>
                      <Table.Th className="text-white font-bold py-4 px-6">Issue Date</Table.Th>
                      <Table.Th className="text-white font-bold py-4 px-6">Due Date</Table.Th>
                      <Table.Th className="text-white font-bold py-4 px-6">Amount Due</Table.Th>
                      <Table.Th className="text-white font-bold py-4 px-6">Status</Table.Th>
                      <Table.Th className="text-white font-bold py-4 px-6">Action</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {invoices.map((invoice, index) => (
                      <Table.Tr key={invoice.id} className={`hover:bg-blue-50 transition-colors duration-200 ${index % 2 === 0 ? 'bg-white' : 'bg-blue-25'}`}>
                        <Table.Td className="font-bold text-gray-900 py-4 px-6">{invoice.id}</Table.Td>
                        <Table.Td className="py-4 px-6 text-gray-700">{invoice.issueDate}</Table.Td>
                        <Table.Td className={`py-4 px-6 font-semibold ${invoice.status === 'Overdue' ? 'text-red-600' : 'text-gray-700'}`}>
                          {invoice.dueDate}
                        </Table.Td>
                        <Table.Td className="font-bold text-lg py-4 px-6 text-gray-900">{formatCurrency(invoice.amount)}</Table.Td>
                        <Table.Td className="py-4 px-6">
                          <Badge 
                            color={getStatusColor(invoice.status)} 
                            variant="light" 
                            radius="xl"
                            size="lg"
                            className="font-semibold px-4 py-2"
                          >
                            {invoice.status}
                          </Badge>
                        </Table.Td>
                        <Table.Td className="py-4 px-6">
                          <div className="flex gap-2">
                            <ActionIcon variant="filled" color="gray" size="lg" radius="xl" className="hover:scale-110 transition-transform duration-200 shadow-md">
                              <IconEye size={16} />
                            </ActionIcon>
                            <ActionIcon variant="filled" color="orange" size="lg" radius="xl" className="hover:scale-110 transition-transform duration-200 shadow-md">
                              <IconDownload size={16} />
                            </ActionIcon>
                            <ActionIcon variant="filled" color="cyan" size="lg" radius="xl" className="hover:scale-110 transition-transform duration-200 shadow-md">
                              <IconEdit size={16} />
                            </ActionIcon>
                            <ActionIcon variant="filled" color="red" size="lg" radius="xl" className="hover:scale-110 transition-transform duration-200 shadow-md">
                              <IconTrash size={16} />
                            </ActionIcon>
                          </div>
                        </Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </div>
            </div>
          </Tabs.Panel>

          {/* Payments Tab */}
          <Tabs.Panel value="payments" pt="md">
            <Paper shadow="sm" p="lg" radius="lg" className="border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Payment History</h3>
                <div className="flex gap-2">
                  <Button leftSection={<IconFilter size={16} />} variant="outline" size="sm">
                    Filter
                  </Button>
                  <Button leftSection={<IconPlus size={16} />} color="#a33da1" size="sm">
                    Record Payment
                  </Button>
                </div>
              </div>
              <Table striped highlightOnHover>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Payment ID</Table.Th>
                    <Table.Th>Invoice</Table.Th>
                    <Table.Th>Date</Table.Th>
                    <Table.Th>Amount</Table.Th>
                    <Table.Th>Method</Table.Th>
                    <Table.Th>Reference</Table.Th>
                    <Table.Th>Action</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {payments.map((payment) => (
                    <Table.Tr key={payment.id}>
                      <Table.Td className="font-medium">{payment.id}</Table.Td>
                      <Table.Td>{payment.invoiceId}</Table.Td>
                      <Table.Td>{payment.date}</Table.Td>
                      <Table.Td className="font-mono">{formatCurrency(payment.amount)}</Table.Td>
                      <Table.Td>
                        <Badge color="blue" variant="light" radius="md">
                          {payment.method}
                        </Badge>
                      </Table.Td>
                      <Table.Td className="font-mono text-sm">{payment.reference}</Table.Td>
                      <Table.Td>
                        <div className="flex gap-1">
                          <ActionIcon variant="filled" color="gray" size="sm" radius="md">
                            <IconEye size={12} />
                          </ActionIcon>
                          <ActionIcon variant="filled" color="orange" size="sm" radius="md">
                            <IconDownload size={12} />
                          </ActionIcon>
                        </div>
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Paper>
          </Tabs.Panel>

          {/* Statements Tab */}
          <Tabs.Panel value="statements" pt="xl">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl shadow-lg">
                    <IconClipboard size={24} className="text-white" />
                  </div>
                  <h3 className="font-bold text-2xl text-gray-900">Customer Statements</h3>
                </div>
                <div className="flex gap-3">
                  <Button 
                    leftSection={<IconDownload size={16} />} 
                    variant="outline" 
                    size="md"
                    className="border-purple-200 text-purple-700 hover:bg-purple-50 rounded-xl font-semibold"
                  >
                    Download All
                  </Button>
                  <Button 
                    leftSection={<IconPlus size={16} />} 
                    className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl font-semibold"
                    size="md" 
                    onClick={open}
                  >
                    Generate Statement
                  </Button>
                </div>
              </div>
              <div className="text-center py-16 bg-white rounded-2xl shadow-lg border border-purple-100">
                <div className="p-6 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full w-32 h-32 flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <IconClipboard size={64} className="text-purple-500" />
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-3">No statements generated yet</h4>
                <p className="text-gray-600 text-lg max-w-md mx-auto leading-relaxed">Click "Generate Statement" to create a professional customer statement with all transaction details</p>
                <Button 
                  leftSection={<IconPlus size={18} />} 
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl font-semibold mt-6"
                  size="lg" 
                  onClick={open}
                >
                  Create Your First Statement
                </Button>
              </div>
            </div>
          </Tabs.Panel>
        </Tabs>
        </div>

        {/* Statement Modal */}
        <Modal opened={opened} onClose={close} title="" size="lg" radius="xl" className="backdrop-blur-sm">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100">
            <div className="text-center mb-8">
              <div className="p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl w-20 h-20 flex items-center justify-center mx-auto mb-4 shadow-lg">
                <IconClipboard size={32} className="text-white" />
              </div>
              <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                Customer Statement
              </h3>
              <p className="text-gray-600 text-lg">Generate a comprehensive statement for {customer.name}</p>
            </div>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-purple-700">From Date</label>
                  <TextInput
                    type="date"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                    className="rounded-xl border-purple-200 focus:border-purple-400"
                    size="lg"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-purple-700">Until Date</label>
                  <TextInput
                    type="date"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                    className="rounded-xl border-purple-200 focus:border-purple-400"
                    size="lg"
                  />
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100">
                <div className="text-center">
                  <h4 className="font-bold text-2xl text-gray-900 mb-2">Statement Preview</h4>
                  <p className="text-purple-600 font-semibold text-lg">{customer.name}</p>
                  <p className="text-gray-600">From {dateFrom} to {dateTo}</p>
                  <div className="mt-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                    <p className="text-sm text-gray-600 mb-2">This statement will include:</p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <IconReceipt size={16} className="text-purple-500" />
                        <span>All invoices</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <IconCreditCard size={16} className="text-purple-500" />
                        <span>Payment history</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <IconCurrency size={16} className="text-purple-500" />
                        <span>Balance summary</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <IconCalendar size={16} className="text-purple-500" />
                        <span>Transaction timeline</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-4">
                <Button 
                  onClick={generateStatement} 
                  className="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl font-semibold flex-1"
                  size="lg"
                  leftSection={<IconEye size={18} />}
                >
                  Preview Statement
                </Button>
                <Button 
                  onClick={downloadStatement} 
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl font-semibold flex-1"
                  size="lg"
                  leftSection={<IconDownload size={18} />}
                >
                  Download PDF
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      </div>
    </DashboardLayout>
  );
}
