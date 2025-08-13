"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { Button, TextInput, Select, Table, Badge, Drawer, Tabs, Paper, Menu } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { 
  IconPlus, 
  IconEdit, 
  IconTrash, 
  IconSearch,
  IconBuilding,
  IconPhone,
  IconMail,
  IconMapPin,
  IconFileText,
  IconCash,
  IconCreditCard,
  IconDots,
  IconEye
} from "@tabler/icons-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  category: string;
  vatNumber: string;
  paymentTerms: string;
  creditLimit: number;
  currentBalance: number;
  totalPurchases: number;
  lastPurchaseDate: string;
  status: "Active" | "Inactive" | "Blocked";
  address: {
    street: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
  };
  bankDetails: {
    bankName: string;
    accountNumber: string;
    accountName: string;
    swiftCode: string;
  };
}

export default function SuppliersPage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [opened, { open, close }] = useDisclosure(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);

  // Sample suppliers data
  const [suppliers, setSuppliers] = useState<Supplier[]>([
    {
      id: "SUP001",
      name: "East Africa Supplies Ltd",
      contactPerson: "John Kamau",
      email: "orders@eastsupplies.co.ke",
      phone: "+254 722 123456",
      category: "Office Supplies",
      vatNumber: "P051234567A",
      paymentTerms: "Net 30",
      creditLimit: 500000,
      currentBalance: 125000,
      totalPurchases: 2850000,
      lastPurchaseDate: "2024-01-15",
      status: "Active",
      address: {
        street: "Mombasa Road, Industrial Area",
        city: "Nairobi",
        region: "Nairobi County",
        postalCode: "00100",
        country: "Kenya"
      },
      bankDetails: {
        bankName: "KCB Bank",
        accountNumber: "1234567890",
        accountName: "East Africa Supplies Ltd",
        swiftCode: "KCBLKENX"
      }
    },
    {
      id: "SUP002",
      name: "Tech Solutions Kenya",
      contactPerson: "Mary Wanjiku",
      email: "procurement@techsolutions.ke",
      phone: "+254 733 987654",
      category: "IT Equipment",
      vatNumber: "P051765432B",
      paymentTerms: "Net 15",
      creditLimit: 1000000,
      currentBalance: 0,
      totalPurchases: 4250000,
      lastPurchaseDate: "2024-01-20",
      status: "Active",
      address: {
        street: "Westlands Square, 2nd Floor",
        city: "Nairobi",
        region: "Nairobi County",
        postalCode: "00600",
        country: "Kenya"
      },
      bankDetails: {
        bankName: "Equity Bank",
        accountNumber: "0987654321",
        accountName: "Tech Solutions Kenya",
        swiftCode: "EQBLKENX"
      }
    },
    {
      id: "SUP003",
      name: "Furniture World",
      contactPerson: "Peter Ochieng",
      email: "sales@furnitureworld.co.ke",
      phone: "+254 744 555666",
      category: "Furniture",
      vatNumber: "P052468135C",
      paymentTerms: "Net 45",
      creditLimit: 750000,
      currentBalance: 87500,
      totalPurchases: 1680000,
      lastPurchaseDate: "2024-01-10",
      status: "Active",
      address: {
        street: "Lusaka Road, Industrial Area",
        city: "Nairobi",
        region: "Nairobi County",
        postalCode: "00100",
        country: "Kenya"
      },
      bankDetails: {
        bankName: "Co-operative Bank",
        accountNumber: "5566778899",
        accountName: "Furniture World Ltd",
        swiftCode: "COOPKENX"
      }
    },
    {
      id: "SUP004",
      name: "Global Logistics Services",
      contactPerson: "Ahmed Hassan",
      email: "info@globallogistics.co.ke",
      phone: "+254 755 112233",
      category: "Transportation",
      vatNumber: "P053691472D",
      paymentTerms: "Net 7",
      creditLimit: 300000,
      currentBalance: 45000,
      totalPurchases: 890000,
      lastPurchaseDate: "2024-01-18",
      status: "Active",
      address: {
        street: "Airport North Road",
        city: "Nairobi",
        region: "Nairobi County",
        postalCode: "00100",
        country: "Kenya"
      },
      bankDetails: {
        bankName: "Standard Chartered",
        accountNumber: "1122334455",
        accountName: "Global Logistics Services",
        swiftCode: "SCBLKENX"
      }
    },
    {
      id: "SUP005",
      name: "Green Energy Solutions",
      contactPerson: "Sarah Njeri",
      email: "contracts@greenenergy.co.ke",
      phone: "+254 766 445566",
      category: "Utilities",
      vatNumber: "P054827160E",
      paymentTerms: "Net 30",
      creditLimit: 200000,
      currentBalance: 15000,
      totalPurchases: 560000,
      lastPurchaseDate: "2024-01-12",
      status: "Inactive",
      address: {
        street: "Karen Road, Karen",
        city: "Nairobi",
        region: "Nairobi County",
        postalCode: "00502",
        country: "Kenya"
      },
      bankDetails: {
        bankName: "NCBA Bank",
        accountNumber: "6677889900",
        accountName: "Green Energy Solutions",
        swiftCode: "NCBAKENX"
      }
    }
  ]);

  const [newSupplier, setNewSupplier] = useState<Partial<Supplier>>({
    name: "",
    contactPerson: "",
    email: "",
    phone: "",
    category: "",
    vatNumber: "",
    paymentTerms: "Net 30",
    creditLimit: 0,
    status: "Active",
    address: {
      street: "",
      city: "",
      region: "",
      postalCode: "",
      country: "Kenya"
    },
    bankDetails: {
      bankName: "",
      accountNumber: "",
      accountName: "",
      swiftCode: ""
    }
  });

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
      case "Inactive": return "yellow";
      case "Blocked": return "red";
      default: return "gray";
    }
  };

  const filteredSuppliers = suppliers.filter(supplier => {
    const matchesSearch = supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || supplier.status === statusFilter;
    const matchesCategory = categoryFilter === "all" || supplier.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const handleSaveSupplier = () => {
    if (editingSupplier) {
      // Update existing supplier
      setSuppliers(suppliers.map(s => s.id === editingSupplier.id ? { ...editingSupplier } : s));
    } else {
      // Add new supplier
      const supplier: Supplier = {
        ...newSupplier as Supplier,
        id: `SUP${String(suppliers.length + 1).padStart(3, '0')}`,
        currentBalance: 0,
        totalPurchases: 0,
        lastPurchaseDate: new Date().toISOString().split('T')[0]
      };
      setSuppliers([...suppliers, supplier]);
    }
    close();
    setEditingSupplier(null);
    setNewSupplier({
      name: "",
      contactPerson: "",
      email: "",
      phone: "",
      category: "",
      vatNumber: "",
      paymentTerms: "Net 30",
      creditLimit: 0,
      status: "Active",
      address: {
        street: "",
        city: "",
        region: "",
        postalCode: "",
        country: "Kenya"
      },
      bankDetails: {
        bankName: "",
        accountNumber: "",
        accountName: "",
        swiftCode: ""
      }
    });
  };

  const handleEditSupplier = (supplier: Supplier) => {
    setEditingSupplier(supplier);
    open();
  };

  const handleDeleteSupplier = (id: string) => {
    setSuppliers(suppliers.filter(s => s.id !== id));
  };

  const totalBalance = suppliers.reduce((sum, supplier) => sum + supplier.currentBalance, 0);
  const totalPurchases = suppliers.reduce((sum, supplier) => sum + supplier.totalPurchases, 0);
  const activeSuppliers = suppliers.filter(s => s.status === "Active").length;

  const categories = Array.from(new Set(suppliers.map(s => s.category)));

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Suppliers Management</h1>
            <p className="text-gray-600 mt-1">Manage your vendors and supplier relationships</p>
          </div>
          <div className="flex gap-2">
            <Button 
              leftSection={<IconPlus size={16} />}
              onClick={() => router.push("/suppliers/onboarding")}
              color="#10b981"
              variant="filled"
              radius="md"
            >
              Supplier Onboarding
            </Button>
            <Button 
              leftSection={<IconPlus size={16} />}
              onClick={open}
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
                <p className="text-sm font-medium text-blue-900">Total Suppliers</p>
                <p className="text-2xl font-bold text-blue-700">{suppliers.length}</p>
              </div>
              <IconBuilding className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Active Suppliers</p>
                <p className="text-2xl font-bold text-green-700">{activeSuppliers}</p>
              </div>
              <IconCreditCard className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">Outstanding Balance</p>
                <p className="text-2xl font-bold text-orange-700">{formatCurrency(totalBalance)}</p>
              </div>
              <IconCash className="text-orange-600" size={32} />
            </div>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-900">Total Purchases</p>
                <p className="text-2xl font-bold text-purple-700">{formatCurrency(totalPurchases)}</p>
              </div>
              <IconFileText className="text-purple-600" size={32} />
            </div>
          </div>
        </div>

        {/* Filters */}
        <Paper p="md" shadow="sm" style={{ borderRadius: '10px' }}>
          <div className="flex flex-col sm:flex-row gap-4">
            <TextInput
              placeholder="Search suppliers..."
              leftSection={<IconSearch size={16} />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
            <Select
              placeholder="Filter by status"
              data={[
                { value: "all", label: "All Statuses" },
                { value: "Active", label: "Active" },
                { value: "Inactive", label: "Inactive" },
                { value: "Blocked", label: "Blocked" },
              ]}
              value={statusFilter}
              onChange={(value) => setStatusFilter(value || "all")}
              className="w-48"
            />
            <Select
              placeholder="Filter by category"
              data={[
                { value: "all", label: "All Categories" },
                ...categories.map(cat => ({ value: cat, label: cat }))
              ]}
              value={categoryFilter}
              onChange={(value) => setCategoryFilter(value || "all")}
              className="w-48"
            />
          </div>
        </Paper>

        {/* Suppliers Table */}
        <Paper shadow="sm">
          <Table>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Supplier</Table.Th>
                <Table.Th>Contact</Table.Th>
                <Table.Th>Category</Table.Th>
                <Table.Th>Payment Terms</Table.Th>
                <Table.Th>Balance</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filteredSuppliers.map((supplier) => (
                <Table.Tr key={supplier.id}>
                  <Table.Td>
                    <div>
                      <div className="font-medium">{supplier.name}</div>
                      <div className="text-sm text-gray-500">{supplier.id}</div>
                    </div>
                  </Table.Td>
                  <Table.Td>
                    <div>
                      <div className="font-medium">{supplier.contactPerson}</div>
                      <div className="text-sm text-gray-500 flex items-center gap-1">
                        <IconMail size={12} />
                        {supplier.email}
                      </div>
                      <div className="text-sm text-gray-500 flex items-center gap-1">
                        <IconPhone size={12} />
                        {supplier.phone}
                      </div>
                    </div>
                  </Table.Td>
                  <Table.Td>{supplier.category}</Table.Td>
                  <Table.Td>{supplier.paymentTerms}</Table.Td>
                  <Table.Td>
                    <span className={supplier.currentBalance > 0 ? "text-orange-600 font-medium" : "text-green-600"}>
                      {formatCurrency(supplier.currentBalance)}
                    </span>
                  </Table.Td>
                  <Table.Td>
                    <Badge color={getStatusColor(supplier.status)} variant="light">
                      {supplier.status}
                    </Badge>
                  </Table.Td>
                  <Table.Td>
                    <Menu shadow="md" width={160}>
                      <Menu.Target>
                        <Button 
                          variant="subtle" 
                          size="sm" 
                          color="#a33da1"
                          leftSection={<IconDots size={16} />}
                        >
                          Actions
                        </Button>
                      </Menu.Target>
                      <Menu.Dropdown>
                        <Menu.Item 
                          leftSection={<IconEye size={14} />}
                          onClick={() => router.push(`/suppliers/${supplier.id}`)}
                        >
                          View Details
                        </Menu.Item>
                        <Menu.Item 
                          leftSection={<IconFileText size={14} />}
                          onClick={() => router.push(`/suppliers/${supplier.id}/statement`)}
                        >
                          View Statement
                        </Menu.Item>
                        <Menu.Item 
                          leftSection={<IconEdit size={14} />}
                          onClick={() => handleEditSupplier(supplier)}
                        >
                          Edit
                        </Menu.Item>
                        <Menu.Item 
                          leftSection={<IconTrash size={14} />}
                          color="red"
                          onClick={() => handleDeleteSupplier(supplier.id)}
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

        {/* Add/Edit Supplier Drawer */}
        <Drawer
          opened={opened}
          onClose={() => {
            close();
            setEditingSupplier(null);
            setNewSupplier({
              name: "",
              contactPerson: "",
              email: "",
              phone: "",
              category: "",
              vatNumber: "",
              paymentTerms: "Net 30",
              creditLimit: 0,
              status: "Active",
              address: {
                street: "",
                city: "",
                region: "",
                postalCode: "",
                country: "Kenya"
              },
              bankDetails: {
                bankName: "",
                accountNumber: "",
                accountName: "",
                swiftCode: ""
              }
            });
          }}
          title={editingSupplier ? "Edit Supplier" : "Add New Supplier"}
          position="right"
          size="lg"
          offset={8}
          radius="md"
          overlayProps={{ opacity: 0.6 }}
        >
          <Tabs defaultValue="basic" color="#a33da1">
            <Tabs.List>
              <Tabs.Tab value="basic">Basic Information</Tabs.Tab>
              <Tabs.Tab value="financial">Financial Details</Tabs.Tab>
              <Tabs.Tab value="address">Address</Tabs.Tab>
              <Tabs.Tab value="banking">Banking Details</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="basic" className="pt-4">
              <div className="space-y-4">
                <TextInput
                  label="Supplier Name"
                  placeholder="Enter supplier name"
                  variant="filled"
                  value={editingSupplier ? editingSupplier.name : newSupplier.name}
                  onChange={(e) => editingSupplier 
                    ? setEditingSupplier({...editingSupplier, name: e.target.value})
                    : setNewSupplier({...newSupplier, name: e.target.value})
                  }
                  required
                />
                <TextInput
                  label="Contact Person"
                  placeholder="Enter contact person name"
                  variant="filled"
                  value={editingSupplier ? editingSupplier.contactPerson : newSupplier.contactPerson}
                  onChange={(e) => editingSupplier 
                    ? setEditingSupplier({...editingSupplier, contactPerson: e.target.value})
                    : setNewSupplier({...newSupplier, contactPerson: e.target.value})
                  }
                  required
                />
                <div className="grid grid-cols-2 gap-4">
                  <TextInput
                    label="Email"
                    placeholder="supplier@example.com"
                    variant="filled"
                    value={editingSupplier ? editingSupplier.email : newSupplier.email}
                    onChange={(e) => editingSupplier 
                      ? setEditingSupplier({...editingSupplier, email: e.target.value})
                      : setNewSupplier({...newSupplier, email: e.target.value})
                    }
                    required
                  />
                  <TextInput
                    label="Phone"
                    placeholder="+254 7XX XXXXXX"
                    variant="filled"
                    value={editingSupplier ? editingSupplier.phone : newSupplier.phone}
                    onChange={(e) => editingSupplier 
                      ? setEditingSupplier({...editingSupplier, phone: e.target.value})
                      : setNewSupplier({...newSupplier, phone: e.target.value})
                    }
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Select
                    label="Category"
                    placeholder="Select category"
                    variant="filled"
                    data={[
                      "Office Supplies",
                      "IT Equipment",
                      "Furniture",
                      "Transportation",
                      "Utilities",
                      "Professional Services",
                      "Raw Materials",
                      "Maintenance"
                    ]}
                    value={editingSupplier ? editingSupplier.category : newSupplier.category}
                    onChange={(value) => editingSupplier 
                      ? setEditingSupplier({...editingSupplier, category: value || ""})
                      : setNewSupplier({...newSupplier, category: value || ""})
                    }
                    required
                  />
                  <TextInput
                    label="VAT/PIN Number"
                    placeholder="P051234567A"
                    variant="filled"
                    value={editingSupplier ? editingSupplier.vatNumber : newSupplier.vatNumber}
                    onChange={(e) => editingSupplier 
                      ? setEditingSupplier({...editingSupplier, vatNumber: e.target.value})
                      : setNewSupplier({...newSupplier, vatNumber: e.target.value})
                    }
                  />
                </div>
                <Select
                  label="Status"
                  variant="filled"
                  data={[
                    { value: "Active", label: "Active" },
                    { value: "Inactive", label: "Inactive" },
                    { value: "Blocked", label: "Blocked" }
                  ]}
                  value={editingSupplier ? editingSupplier.status : newSupplier.status}
                  onChange={(value) => editingSupplier 
                    ? setEditingSupplier({...editingSupplier, status: value as "Active" | "Inactive" | "Blocked"})
                    : setNewSupplier({...newSupplier, status: value as "Active" | "Inactive" | "Blocked"})
                  }
                />
              </div>
            </Tabs.Panel>

            <Tabs.Panel value="financial" className="pt-4">
              <div className="space-y-4">
                <Select
                  label="Payment Terms"
                  variant="filled"
                  data={[
                    "Net 7",
                    "Net 15",
                    "Net 30",
                    "Net 45",
                    "Net 60",
                    "COD",
                    "Prepaid"
                  ]}
                  value={editingSupplier ? editingSupplier.paymentTerms : newSupplier.paymentTerms}
                  onChange={(value) => editingSupplier 
                    ? setEditingSupplier({...editingSupplier, paymentTerms: value || ""})
                    : setNewSupplier({...newSupplier, paymentTerms: value || ""})
                  }
                />
                <TextInput
                  label="Credit Limit (KES)"
                  placeholder="0"
                  type="number"
                  variant="filled"
                  value={editingSupplier ? editingSupplier.creditLimit : newSupplier.creditLimit}
                  onChange={(e) => editingSupplier 
                    ? setEditingSupplier({...editingSupplier, creditLimit: Number(e.target.value)})
                    : setNewSupplier({...newSupplier, creditLimit: Number(e.target.value)})
                  }
                />
              </div>
            </Tabs.Panel>

            <Tabs.Panel value="address" className="pt-4">
              <div className="space-y-4">
                <TextInput
                  label="Street Address"
                  placeholder="Enter street address"
                  variant="filled"
                  value={editingSupplier ? editingSupplier.address.street : newSupplier.address?.street}
                  onChange={(e) => editingSupplier 
                    ? setEditingSupplier({...editingSupplier, address: {...editingSupplier.address, street: e.target.value}})
                    : setNewSupplier({...newSupplier, address: {...newSupplier.address!, street: e.target.value}})
                  }
                />
                <div className="grid grid-cols-2 gap-4">
                  <TextInput
                    label="City"
                    placeholder="Enter city"
                    variant="filled"
                    value={editingSupplier ? editingSupplier.address.city : newSupplier.address?.city}
                    onChange={(e) => editingSupplier 
                      ? setEditingSupplier({...editingSupplier, address: {...editingSupplier.address, city: e.target.value}})
                      : setNewSupplier({...newSupplier, address: {...newSupplier.address!, city: e.target.value}})
                    }
                  />
                  <TextInput
                    label="Region/County"
                    placeholder="Enter region"
                    variant="filled"
                    value={editingSupplier ? editingSupplier.address.region : newSupplier.address?.region}
                    onChange={(e) => editingSupplier 
                      ? setEditingSupplier({...editingSupplier, address: {...editingSupplier.address, region: e.target.value}})
                      : setNewSupplier({...newSupplier, address: {...newSupplier.address!, region: e.target.value}})
                    }
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <TextInput
                    label="Postal Code"
                    placeholder="00100"
                    variant="filled"
                    value={editingSupplier ? editingSupplier.address.postalCode : newSupplier.address?.postalCode}
                    onChange={(e) => editingSupplier 
                      ? setEditingSupplier({...editingSupplier, address: {...editingSupplier.address, postalCode: e.target.value}})
                      : setNewSupplier({...newSupplier, address: {...newSupplier.address!, postalCode: e.target.value}})
                    }
                  />
                  <TextInput
                    label="Country"
                    placeholder="Kenya"
                    variant="filled"
                    value={editingSupplier ? editingSupplier.address.country : newSupplier.address?.country}
                    onChange={(e) => editingSupplier 
                      ? setEditingSupplier({...editingSupplier, address: {...editingSupplier.address, country: e.target.value}})
                      : setNewSupplier({...newSupplier, address: {...newSupplier.address!, country: e.target.value}})
                    }
                  />
                </div>
              </div>
            </Tabs.Panel>

            <Tabs.Panel value="banking" className="pt-4">
              <div className="space-y-4">
                <TextInput
                  label="Bank Name"
                  placeholder="Enter bank name"
                  variant="filled"
                  value={editingSupplier ? editingSupplier.bankDetails.bankName : newSupplier.bankDetails?.bankName}
                  onChange={(e) => editingSupplier 
                    ? setEditingSupplier({...editingSupplier, bankDetails: {...editingSupplier.bankDetails, bankName: e.target.value}})
                    : setNewSupplier({...newSupplier, bankDetails: {...newSupplier.bankDetails!, bankName: e.target.value}})
                  }
                />
                <TextInput
                  label="Account Name"
                  placeholder="Enter account name"
                  variant="filled"
                  value={editingSupplier ? editingSupplier.bankDetails.accountName : newSupplier.bankDetails?.accountName}
                  onChange={(e) => editingSupplier 
                    ? setEditingSupplier({...editingSupplier, bankDetails: {...editingSupplier.bankDetails, accountName: e.target.value}})
                    : setNewSupplier({...newSupplier, bankDetails: {...newSupplier.bankDetails!, accountName: e.target.value}})
                  }
                />
                <div className="grid grid-cols-2 gap-4">
                  <TextInput
                    label="Account Number"
                    placeholder="Enter account number"
                    variant="filled"
                    value={editingSupplier ? editingSupplier.bankDetails.accountNumber : newSupplier.bankDetails?.accountNumber}
                    onChange={(e) => editingSupplier 
                      ? setEditingSupplier({...editingSupplier, bankDetails: {...editingSupplier.bankDetails, accountNumber: e.target.value}})
                      : setNewSupplier({...newSupplier, bankDetails: {...newSupplier.bankDetails!, accountNumber: e.target.value}})
                    }
                  />
                  <TextInput
                    label="SWIFT Code"
                    placeholder="Enter SWIFT code"
                    variant="filled"
                    value={editingSupplier ? editingSupplier.bankDetails.swiftCode : newSupplier.bankDetails?.swiftCode}
                    onChange={(e) => editingSupplier 
                      ? setEditingSupplier({...editingSupplier, bankDetails: {...editingSupplier.bankDetails, swiftCode: e.target.value}})
                      : setNewSupplier({...newSupplier, bankDetails: {...newSupplier.bankDetails!, swiftCode: e.target.value}})
                    }
                  />
                </div>
              </div>
            </Tabs.Panel>

            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" color="#ff6900" onClick={close}>
                Cancel
              </Button>
              <Button color="#a33da1" onClick={handleSaveSupplier}>
                {editingSupplier ? "Update Supplier" : "Add Supplier"}
              </Button>
            </div>
          </Tabs>
        </Drawer>
      </div>
    </DashboardLayout>
  );
}
