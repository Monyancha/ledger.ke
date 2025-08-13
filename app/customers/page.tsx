"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { Button, TextInput, Select, Drawer, Table, ActionIcon, Badge, Menu, Paper, Tabs, Divider } from "@mantine/core";
import { 
  IconPlus, 
  IconEdit, 
  IconTrash, 
  IconDots, 
  IconSearch,
  IconUsers,
  IconMail,
  IconPhone,
  IconMapPin,
  IconEye,
  IconFileText,
  IconDownload,
  IconUpload,
  IconCalendar
} from "@tabler/icons-react";
import { useState } from "react";
import { useDisclosure } from '@mantine/hooks';
import { useRouter } from "next/navigation";

interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  company?: string;
  address: string;
  city: string;
  country: string;
  customerType: "Individual" | "Business";
  status: "Active" | "Inactive";
  balance: number;
  creditLimit: number;
  totalSales: number;
  lastTransaction: string;
  paymentTerms: string;
}

export default function Customers() {
  const router = useRouter();
  const [opened, { open, close }] = useDisclosure(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<string>("");
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [dateFilter, setDateFilter] = useState("");

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    address: "",
    city: "",
    country: "Kenya",
    customerType: "Individual" as "Individual" | "Business",
    status: "Active" as "Active" | "Inactive",
    balance: 0,
    creditLimit: 0,
    paymentTerms: "Net 30"
  });

  // Sample customers data
  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@email.com",
      phone: "+254712345678",
      company: "ABC Corp",
      address: "123 Business Street",
      city: "Nairobi",
      country: "Kenya",
      customerType: "Business",
      status: "Active",
      balance: 125000,
      creditLimit: 500000,
      totalSales: 2500000,
      lastTransaction: "2024-01-15",
      paymentTerms: "Net 30"
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@email.com",
      phone: "+254723456789",
      address: "456 Residential Ave",
      city: "Mombasa",
      country: "Kenya",
      customerType: "Individual",
      status: "Active",
      balance: 45000,
      creditLimit: 100000,
      totalSales: 780000,
      lastTransaction: "2024-01-20",
      paymentTerms: "Net 15"
    },
    {
      id: 3,
      name: "Tech Solutions Ltd",
      email: "info@techsolutions.co.ke",
      phone: "+254734567890",
      company: "Tech Solutions Ltd",
      address: "789 Tech Park",
      city: "Kisumu",
      country: "Kenya",
      customerType: "Business",
      status: "Active",
      balance: 280000,
      creditLimit: 1000000,
      totalSales: 4500000,
      lastTransaction: "2024-01-18",
      paymentTerms: "Net 45"
    },
    {
      id: 4,
      name: "Mary Johnson",
      email: "mary.johnson@email.com",
      phone: "+254745678901",
      address: "321 Home Street",
      city: "Eldoret",
      country: "Kenya",
      customerType: "Individual",
      status: "Inactive",
      balance: 0,
      creditLimit: 50000,
      totalSales: 250000,
      lastTransaction: "2023-12-10",
      paymentTerms: "Cash"
    },
    {
      id: 5,
      name: "Manufacturing Co",
      email: "orders@manufacturing.co.ke",
      phone: "+254756789012",
      company: "Manufacturing Co",
      address: "654 Industrial Area",
      city: "Thika",
      country: "Kenya",
      customerType: "Business",
      status: "Active",
      balance: 150000,
      creditLimit: 750000,
      totalSales: 3200000,
      lastTransaction: "2024-01-22",
      paymentTerms: "Net 30"
    }
  ]);

  const customerTypes = [
    { value: "", label: "All Types" },
    { value: "Individual", label: "Individual" },
    { value: "Business", label: "Business" },
  ];

  const statusOptions = [
    { value: "", label: "All Status" },
    { value: "Active", label: "Active" },
    { value: "Inactive", label: "Inactive" },
  ];

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.phone.includes(searchTerm);
    const matchesType = selectedType === "" || customer.customerType === selectedType;
    const matchesStatus = selectedStatus === "" || customer.status === selectedStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleAddCustomer = () => {
    setEditingCustomer(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      address: "",
      city: "",
      country: "Kenya",
      customerType: "Individual",
      status: "Active",
      balance: 0,
      creditLimit: 0,
      paymentTerms: "Net 30"
    });
    open();
  };

  const handleEditCustomer = (customer: Customer) => {
    setEditingCustomer(customer);
    setFormData({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      company: customer.company || "",
      address: customer.address,
      city: customer.city,
      country: customer.country,
      customerType: customer.customerType,
      status: customer.status,
      balance: customer.balance,
      creditLimit: customer.creditLimit,
      paymentTerms: customer.paymentTerms
    });
    open();
  };

  const handleDeleteCustomer = (customerId: number) => {
    setCustomers(customers.filter(customer => customer.id !== customerId));
  };

  const handleSaveCustomer = () => {
    if (editingCustomer) {
      // Update existing customer
      setCustomers(customers.map(cust => 
        cust.id === editingCustomer.id 
          ? { 
              ...cust, 
              ...formData,
              totalSales: cust.totalSales, // Preserve existing sales data
              lastTransaction: cust.lastTransaction // Preserve existing transaction data
            }
          : cust
      ));
    } else {
      // Add new customer
      const newCustomer: Customer = {
        id: Math.max(...customers.map(c => c.id)) + 1,
        ...formData,
        totalSales: 0,
        lastTransaction: new Date().toISOString().split('T')[0]
      };
      setCustomers([...customers, newCustomer]);
    }
    close();
  };

  const handleExport = () => {
    // Export functionality
    console.log("Exporting customers...");
  };

  const handleImport = () => {
    // Import functionality
    console.log("Importing customers...");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
            <p className="text-gray-600 mt-1">Manage your customer information and relationships</p>
          </div>
          <div className="flex gap-2">
            <Button
              leftSection={<IconDownload size={16} />}
              variant="outline"
              color="#a33da1"
              onClick={handleExport}
              radius="md"
            >
              Export
            </Button>
            <Button
              leftSection={<IconUpload size={16} />}
              variant="outline"
              color="#a33da1"
              onClick={handleImport}
              radius="md"
            >
              Import
            </Button>
            <Button
              leftSection={<IconPlus size={16} />}
              onClick={() => router.push("/customers/onboarding")}
              color="#10b981"
              variant="filled"
              radius="md"
            >
              Customer Onboarding
            </Button>
            <Button
              leftSection={<IconPlus size={16} />}
              onClick={handleAddCustomer}
              color="#a33da1"
              variant="filled"
              radius="md"
            >
              Quick Add
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Customers</p>
                <p className="text-2xl font-bold text-blue-700">{customers.length}</p>
              </div>
              <IconUsers className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Active Customers</p>
                <p className="text-2xl font-bold text-green-700">
                  {customers.filter(c => c.status === "Active").length}
                </p>
              </div>
              <IconUsers className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-900">Total Sales</p>
                <p className="text-lg font-bold text-purple-700">
                  {formatCurrency(customers.reduce((sum, c) => sum + c.totalSales, 0))}
                </p>
              </div>
              <IconFileText className="text-purple-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">Outstanding</p>
                <p className="text-lg font-bold text-orange-700">
                  {formatCurrency(customers.reduce((sum, c) => sum + c.balance, 0))}
                </p>
              </div>
              <IconFileText className="text-orange-600" size={32} />
            </div>
          </div>
        </div>

        {/* Filters */}
        <Paper p="md" shadow="sm" style={{ borderRadius: '10px' }}>
          <div className="flex flex-col sm:flex-row gap-4">
            <TextInput
              placeholder="Search customers..."
              leftSection={<IconSearch size={16} />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
              variant="filled"
              radius="md"
            />
            <Select
              placeholder="Filter by type"
              data={customerTypes}
              value={selectedType}
              onChange={(value) => setSelectedType(value || "")}
              className="sm:w-48"
              variant="filled"
              radius="md"
            />
            <Select
              placeholder="Filter by status"
              data={statusOptions}
              value={selectedStatus}
              onChange={(value) => setSelectedStatus(value || "")}
              className="sm:w-48"
              variant="filled"
              radius="md"
            />
            <TextInput
              placeholder="Date filter"
              type="date"
              leftSection={<IconCalendar size={16} />}
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="sm:w-48"
              variant="filled"
              radius="md"
            />
          </div>
        </Paper>

        {/* Customers Table */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          <Table striped highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Customer</Table.Th>
                <Table.Th>Type</Table.Th>
                <Table.Th>Contact</Table.Th>
                <Table.Th>Location</Table.Th>
                <Table.Th>Balance</Table.Th>
                <Table.Th>Total Sales</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filteredCustomers.map((customer) => (
                <Table.Tr key={customer.id}>
                  <Table.Td>
                    <div>
                      <div className="font-medium">{customer.name}</div>
                      {customer.company && (
                        <div className="text-sm text-gray-500">{customer.company}</div>
                      )}
                    </div>
                  </Table.Td>
                  <Table.Td>
                    <Badge 
                      color={customer.customerType === "Business" ? "blue" : "green"} 
                      variant="light"
                      radius="md"
                    >
                      {customer.customerType}
                    </Badge>
                  </Table.Td>
                  <Table.Td>
                    <div className="space-y-1">
                      <div className="flex items-center text-sm">
                        <IconMail size={12} className="mr-1 text-gray-400" />
                        {customer.email}
                      </div>
                      <div className="flex items-center text-sm">
                        <IconPhone size={12} className="mr-1 text-gray-400" />
                        {customer.phone}
                      </div>
                    </div>
                  </Table.Td>
                  <Table.Td>
                    <div className="flex items-center text-sm">
                      <IconMapPin size={12} className="mr-1 text-gray-400" />
                      {customer.city}, {customer.country}
                    </div>
                  </Table.Td>
                  <Table.Td className="font-mono">
                    <span className={customer.balance > 0 ? "text-orange-600" : "text-green-600"}>
                      {formatCurrency(customer.balance)}
                    </span>
                  </Table.Td>
                  <Table.Td className="font-mono">
                    {formatCurrency(customer.totalSales)}
                  </Table.Td>
                  <Table.Td>
                    <Badge 
                      color={customer.status === "Active" ? "green" : "red"} 
                      variant="light"
                      radius="md"
                    >
                      {customer.status}
                    </Badge>
                  </Table.Td>
                  <Table.Td>
                    <Menu shadow="md">
                      <Menu.Target>
                        <ActionIcon variant="subtle" color="#a33da1" radius="md">
                          <IconDots size={16} />
                        </ActionIcon>
                      </Menu.Target>
                      <Menu.Dropdown>
                        <Menu.Item
                          leftSection={<IconEye size={14} />}
                          onClick={() => router.push(`/customers/${customer.id}`)}
                        >
                          View Details
                        </Menu.Item>
                        <Menu.Item
                          leftSection={<IconFileText size={14} />}
                          onClick={() => router.push(`/customers/${customer.id}/statement`)}
                        >
                          View Statement
                        </Menu.Item>
                        <Menu.Item
                          leftSection={<IconEdit size={14} />}
                          onClick={() => handleEditCustomer(customer)}
                        >
                          Edit
                        </Menu.Item>
                        <Menu.Item
                          leftSection={<IconTrash size={14} />}
                          color="red"
                          onClick={() => handleDeleteCustomer(customer.id)}
                        >
                          Delete
                        </Menu.Item>
                      </Menu.Dropdown>
                    </Menu>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Paper>
        <Drawer
          opened={opened}
          onClose={close}
          title={editingCustomer ? "Edit Customer" : "Add New Customer"}
          size="lg"
          position="right"
          offset={8}
          radius="md"
          overlayProps={{ opacity: 0.6 }}
        >
          <div className="space-y-4">
            <Tabs defaultValue="basic" color="#a33da1">
              <Tabs.List>
                <Tabs.Tab value="basic">Basic Information</Tabs.Tab>
                <Tabs.Tab value="financial">Financial Details</Tabs.Tab>
                <Tabs.Tab value="address">Address & Contact</Tabs.Tab>
              </Tabs.List>

              <Tabs.Panel value="basic" className="pt-4">
                <div className="space-y-4">
                  <Select
                    label="Customer Type"
                    placeholder="Select type"
                    data={customerTypes.slice(1)}
                    value={formData.customerType}
                    onChange={(value) => setFormData({ ...formData, customerType: value as "Individual" | "Business" })}
                    required
                    variant="filled"
                    radius="md"
                  />
                  <TextInput
                    label="Full Name / Company Name"
                    placeholder="e.g., John Doe or ABC Corp"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    variant="filled"
                    radius="md"
                  />
                  <TextInput
                    label="Company (if business)"
                    placeholder="Company name"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    variant="filled"
                    radius="md"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <TextInput
                      label="Email"
                      placeholder="customer@email.com"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      variant="filled"
                      radius="md"
                    />
                    <TextInput
                      label="Phone"
                      placeholder="+254712345678"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      variant="filled"
                      radius="md"
                    />
                  </div>
                </div>
              </Tabs.Panel>

              <Tabs.Panel value="financial" className="pt-4">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <TextInput
                      label="Credit Limit"
                      placeholder="0.00"
                      type="number"
                      value={formData.creditLimit}
                      onChange={(e) => setFormData({ ...formData, creditLimit: Number(e.target.value) })}
                      variant="filled"
                      radius="md"
                    />
                    <Select
                      label="Payment Terms"
                      placeholder="Select terms"
                      data={[
                        { value: "Cash", label: "Cash" },
                        { value: "Net 15", label: "Net 15 Days" },
                        { value: "Net 30", label: "Net 30 Days" },
                        { value: "Net 45", label: "Net 45 Days" },
                        { value: "Net 60", label: "Net 60 Days" },
                      ]}
                      value={formData.paymentTerms}
                      onChange={(value) => setFormData({ ...formData, paymentTerms: value || "Net 30" })}
                      variant="filled"
                      radius="md"
                    />
                  </div>
                  <TextInput
                    label="Opening Balance"
                    placeholder="0.00"
                    type="number"
                    value={formData.balance}
                    onChange={(e) => setFormData({ ...formData, balance: Number(e.target.value) })}
                    variant="filled"
                    radius="md"
                  />
                  <Select
                    label="Status"
                    data={[
                      { value: "Active", label: "Active" },
                      { value: "Inactive", label: "Inactive" }
                    ]}
                    value={formData.status}
                    onChange={(value) => setFormData({ ...formData, status: value as "Active" | "Inactive" })}
                    variant="filled"
                    radius="md"
                  />
                </div>
              </Tabs.Panel>

              <Tabs.Panel value="address" className="pt-4">
                <div className="space-y-4">
                  <TextInput
                    label="Address"
                    placeholder="Street address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    variant="filled"
                    radius="md"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <TextInput
                      label="City"
                      placeholder="City"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      variant="filled"
                      radius="md"
                    />
                    <TextInput
                      label="Country"
                      placeholder="Country"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      variant="filled"
                      radius="md"
                    />
                  </div>
                </div>
              </Tabs.Panel>
            </Tabs>

            <Divider my="md" />

            <div className="flex gap-2 pt-4">
              <Button 
                onClick={handleSaveCustomer} 
                color="#a33da1"
                variant="filled"
                className="flex-1" 
                radius="md"
              >
                {editingCustomer ? "Update Customer" : "Create Customer"}
              </Button>
              <Button variant="outline" color="#ff6900" onClick={close} className="flex-1" radius="md">
                Cancel
              </Button>
            </div>
          </div>
        </Drawer>
      </div>
    </DashboardLayout>
  );
}
