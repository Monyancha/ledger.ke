"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { Button, TextInput, Select, Table, Badge, Drawer, Tabs, Paper, Textarea, Menu } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { 
  IconPlus, 
  IconEdit, 
  IconTrash, 
  IconSearch,
  IconReceipt,
  IconCalendar,
  IconCash,
  IconCreditCard,
  IconFileUpload,
  IconDownload,
  IconDots
} from "@tabler/icons-react";
import { useState } from "react";

interface ExpenseItem {
  id: string;
  date: string;
  expenseNumber: string;
  description: string;
  category: string;
  supplier: string;
  amount: number;
  vatAmount: number;
  totalAmount: number;
  paymentMethod: string;
  status: "Draft" | "Submitted" | "Approved" | "Paid" | "Rejected";
  submittedBy: string;
  approvedBy?: string;
  paidDate?: string;
  receiptUrl?: string;
  notes?: string;
  project?: string;
  department: string;
}

export default function ExpensesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [dateFilter, setDateFilter] = useState<string>("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [opened, { open, close }] = useDisclosure(false);
  const [editingExpense, setEditingExpense] = useState<ExpenseItem | null>(null);

  // Sample expenses data
  const [expenses, setExpenses] = useState<ExpenseItem[]>([
    {
      id: "EXP001",
      date: "2024-01-15",
      expenseNumber: "EXP-2024-001",
      description: "Office supplies for January",
      category: "Office Supplies",
      supplier: "East Africa Supplies Ltd",
      amount: 25000,
      vatAmount: 4000,
      totalAmount: 29000,
      paymentMethod: "Bank Transfer",
      status: "Approved",
      submittedBy: "John Doe",
      approvedBy: "Jane Smith",
      department: "Administration",
      project: "Office Setup",
      notes: "Monthly office supplies procurement"
    },
    {
      id: "EXP002",
      date: "2024-01-18",
      expenseNumber: "EXP-2024-002",
      description: "Software licenses renewal",
      category: "Software & Licenses",
      supplier: "Tech Solutions Kenya",
      amount: 150000,
      vatAmount: 24000,
      totalAmount: 174000,
      paymentMethod: "Credit Card",
      status: "Paid",
      submittedBy: "Mike Johnson",
      approvedBy: "Jane Smith",
      paidDate: "2024-01-20",
      department: "IT",
      notes: "Annual Microsoft Office licenses"
    },
    {
      id: "EXP003",
      date: "2024-01-20",
      expenseNumber: "EXP-2024-003",
      description: "Marketing materials printing",
      category: "Marketing & Advertising",
      supplier: "Print Plus Services",
      amount: 35000,
      vatAmount: 5600,
      totalAmount: 40600,
      paymentMethod: "Cash",
      status: "Submitted",
      submittedBy: "Sarah Wilson",
      department: "Marketing",
      project: "Q1 Campaign",
      notes: "Brochures and business cards"
    },
    {
      id: "EXP004",
      date: "2024-01-22",
      expenseNumber: "EXP-2024-004",
      description: "Vehicle fuel and maintenance",
      category: "Transportation",
      supplier: "Shell Kenya",
      amount: 45000,
      vatAmount: 7200,
      totalAmount: 52200,
      paymentMethod: "Fuel Card",
      status: "Draft",
      submittedBy: "David Brown",
      department: "Operations",
      notes: "Company vehicle maintenance"
    },
    {
      id: "EXP005",
      date: "2024-01-25",
      expenseNumber: "EXP-2024-005",
      description: "Legal consultation fees",
      category: "Professional Services",
      supplier: "Lawson & Associates",
      amount: 75000,
      vatAmount: 12000,
      totalAmount: 87000,
      paymentMethod: "Bank Transfer",
      status: "Rejected",
      submittedBy: "Lisa Anderson",
      department: "Legal",
      notes: "Contract review services - needs more documentation"
    },
    {
      id: "EXP006",
      date: "2024-01-28",
      expenseNumber: "EXP-2024-006",
      description: "Employee training workshop",
      category: "Training & Development",
      supplier: "Skills Development Institute",
      amount: 120000,
      vatAmount: 19200,
      totalAmount: 139200,
      paymentMethod: "Bank Transfer",
      status: "Approved",
      submittedBy: "HR Manager",
      approvedBy: "Jane Smith",
      department: "Human Resources",
      notes: "Leadership training for senior staff"
    }
  ]);

  const [newExpense, setNewExpense] = useState<Partial<ExpenseItem>>({
    date: new Date().toISOString().split('T')[0],
    description: "",
    category: "",
    supplier: "",
    amount: 0,
    vatAmount: 0,
    totalAmount: 0,
    paymentMethod: "Bank Transfer",
    status: "Draft",
    submittedBy: "Current User",
    department: "",
    notes: ""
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
      case "Draft": return "gray";
      case "Submitted": return "blue";
      case "Approved": return "green";
      case "Paid": return "teal";
      case "Rejected": return "red";
      default: return "gray";
    }
  };

  const filteredExpenses = expenses.filter(expense => {
    const matchesSearch = expense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         expense.expenseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         expense.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || expense.status === statusFilter;
    const matchesCategory = categoryFilter === "all" || expense.category === categoryFilter;
    
    let matchesDate = true;
    if (dateFilter !== "all") {
      const expenseDate = new Date(expense.date);
      const now = new Date();
      switch (dateFilter) {
        case "today":
          matchesDate = expenseDate.toDateString() === now.toDateString();
          break;
        case "week":
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          matchesDate = expenseDate >= weekAgo;
          break;
        case "month":
          matchesDate = expenseDate.getMonth() === now.getMonth() && 
                       expenseDate.getFullYear() === now.getFullYear();
          break;
        case "quarter":
          const quarter = Math.floor(now.getMonth() / 3);
          const expenseQuarter = Math.floor(expenseDate.getMonth() / 3);
          matchesDate = expenseQuarter === quarter && 
                       expenseDate.getFullYear() === now.getFullYear();
          break;
      }
    }
    
    return matchesSearch && matchesStatus && matchesCategory && matchesDate;
  });

  const calculateVAT = (amount: number) => {
    return Math.round(amount * 0.16); // 16% VAT rate
  };

  const handleAmountChange = (amount: number) => {
    const vatAmount = calculateVAT(amount);
    const totalAmount = amount + vatAmount;
    
    if (editingExpense) {
      setEditingExpense({
        ...editingExpense,
        amount,
        vatAmount,
        totalAmount
      });
    } else {
      setNewExpense({
        ...newExpense,
        amount,
        vatAmount,
        totalAmount
      });
    }
  };

  const handleSaveExpense = () => {
    if (editingExpense) {
      // Update existing expense
      setExpenses(expenses.map(e => e.id === editingExpense.id ? { ...editingExpense } : e));
    } else {
      // Add new expense
      const expense: ExpenseItem = {
        ...newExpense as ExpenseItem,
        id: `EXP${String(expenses.length + 1).padStart(3, '0')}`,
        expenseNumber: `EXP-2024-${String(expenses.length + 1).padStart(3, '0')}`
      };
      setExpenses([...expenses, expense]);
    }
    close();
    setEditingExpense(null);
    setNewExpense({
      date: new Date().toISOString().split('T')[0],
      description: "",
      category: "",
      supplier: "",
      amount: 0,
      vatAmount: 0,
      totalAmount: 0,
      paymentMethod: "Bank Transfer",
      status: "Draft",
      submittedBy: "Current User",
      department: "",
      notes: ""
    });
  };

  const handleEditExpense = (expense: ExpenseItem) => {
    setEditingExpense(expense);
    open();
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  const handleStatusChange = (id: string, newStatus: ExpenseItem['status']) => {
    setExpenses(expenses.map(e => 
      e.id === id 
        ? { 
            ...e, 
            status: newStatus,
            ...(newStatus === "Approved" ? { approvedBy: "Current User" } : {}),
            ...(newStatus === "Paid" ? { paidDate: new Date().toISOString().split('T')[0] } : {})
          } 
        : e
    ));
  };

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.totalAmount, 0);
  const approvedExpenses = expenses.filter(e => e.status === "Approved").length;
  const pendingExpenses = expenses.filter(e => e.status === "Submitted").length;
  const thisMonthExpenses = expenses.filter(e => {
    const expenseDate = new Date(e.date);
    const now = new Date();
    return expenseDate.getMonth() === now.getMonth() && 
           expenseDate.getFullYear() === now.getFullYear();
  }).reduce((sum, expense) => sum + expense.totalAmount, 0);

  const categories = Array.from(new Set(expenses.map(e => e.category)));
  const departments = Array.from(new Set(expenses.map(e => e.department)));

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Expense Management</h1>
            <p className="text-gray-600 mt-1">Track and manage business expenses</p>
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
              onClick={open}
              color="#a33da1"
            >
              Add Expense
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Expenses</p>
                <p className="text-2xl font-bold text-blue-700">{formatCurrency(totalExpenses)}</p>
              </div>
              <IconCash className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">This Month</p>
                <p className="text-2xl font-bold text-green-700">{formatCurrency(thisMonthExpenses)}</p>
              </div>
              <IconCalendar className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">Pending Approval</p>
                <p className="text-2xl font-bold text-orange-700">{pendingExpenses}</p>
              </div>
              <IconReceipt className="text-orange-600" size={32} />
            </div>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-900">Approved</p>
                <p className="text-2xl font-bold text-purple-700">{approvedExpenses}</p>
              </div>
              <IconCreditCard className="text-purple-600" size={32} />
            </div>
          </div>
        </div>

        {/* Filters */}
        <Paper p="md" shadow="sm" style={{ borderRadius: '10px' }}>
          <div className="flex flex-col sm:flex-row gap-4">
            <TextInput
              placeholder="Search expenses..."
              leftSection={<IconSearch size={16} />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
            <Select
              placeholder="Filter by status"
              data={[
                { value: "all", label: "All Statuses" },
                { value: "Draft", label: "Draft" },
                { value: "Submitted", label: "Submitted" },
                { value: "Approved", label: "Approved" },
                { value: "Paid", label: "Paid" },
                { value: "Rejected", label: "Rejected" },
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
            <Select
              placeholder="Filter by date"
              data={[
                { value: "all", label: "All Time" },
                { value: "today", label: "Today" },
                { value: "week", label: "This Week" },
                { value: "month", label: "This Month" },
                { value: "quarter", label: "This Quarter" },
              ]}
              value={dateFilter}
              onChange={(value) => setDateFilter(value || "all")}
              className="w-48"
            />
          </div>
        </Paper>

        {/* Expenses Table */}
        <Paper shadow="sm">
          <Table>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Expense #</Table.Th>
                <Table.Th>Date</Table.Th>
                <Table.Th>Description</Table.Th>
                <Table.Th>Category</Table.Th>
                <Table.Th>Amount</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filteredExpenses.map((expense) => (
                <Table.Tr key={expense.id}>
                  <Table.Td>
                    <div>
                      <div className="font-medium">{expense.expenseNumber}</div>
                      <div className="text-sm text-gray-500">{expense.submittedBy}</div>
                    </div>
                  </Table.Td>
                  <Table.Td>{new Date(expense.date).toLocaleDateString()}</Table.Td>
                  <Table.Td>
                    <div>
                      <div className="font-medium">{expense.description}</div>
                      <div className="text-sm text-gray-500">{expense.supplier}</div>
                    </div>
                  </Table.Td>
                  <Table.Td>
                    <div>
                      <div>{expense.category}</div>
                      <div className="text-sm text-gray-500">{expense.department}</div>
                    </div>
                  </Table.Td>
                  <Table.Td>
                    <div>
                      <div className="font-medium">{formatCurrency(expense.totalAmount)}</div>
                      <div className="text-sm text-gray-500">
                        Base: {formatCurrency(expense.amount)} + VAT: {formatCurrency(expense.vatAmount)}
                      </div>
                    </div>
                  </Table.Td>
                  <Table.Td>
                    <Badge color={getStatusColor(expense.status)} variant="light">
                      {expense.status}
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
                          leftSection={<IconEdit size={14} />}
                          onClick={() => handleEditExpense(expense)}
                        >
                          Edit
                        </Menu.Item>
                        {expense.status === "Submitted" && (
                          <>
                            <Menu.Item 
                              leftSection={<IconEdit size={14} />}
                              color="green"
                              onClick={() => handleStatusChange(expense.id, "Approved")}
                            >
                              Approve
                            </Menu.Item>
                            <Menu.Item 
                              leftSection={<IconEdit size={14} />}
                              color="red"
                              onClick={() => handleStatusChange(expense.id, "Rejected")}
                            >
                              Reject
                            </Menu.Item>
                          </>
                        )}
                        {expense.status === "Approved" && (
                          <Menu.Item 
                            leftSection={<IconEdit size={14} />}
                            color="teal"
                            onClick={() => handleStatusChange(expense.id, "Paid")}
                          >
                            Mark Paid
                          </Menu.Item>
                        )}
                        <Menu.Item 
                          leftSection={<IconTrash size={14} />}
                          color="red"
                          onClick={() => handleDeleteExpense(expense.id)}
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

        {/* Add/Edit Expense Drawer */}
        <Drawer
          opened={opened}
          onClose={() => {
            close();
            setEditingExpense(null);
            setNewExpense({
              date: new Date().toISOString().split('T')[0],
              description: "",
              category: "",
              supplier: "",
              amount: 0,
              vatAmount: 0,
              totalAmount: 0,
              paymentMethod: "Bank Transfer",
              status: "Draft",
              submittedBy: "Current User",
              department: "",
              notes: ""
            });
          }}
          title={editingExpense ? "Edit Expense" : "Add New Expense"}
          position="right"
          size="lg"
          offset={8}
          radius="md"
          overlayProps={{ opacity: 0.6 }}
        >
          <Tabs defaultValue="details" color="#a33da1">
            <Tabs.List>
              <Tabs.Tab value="details">Expense Details</Tabs.Tab>
              <Tabs.Tab value="additional">Additional Info</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="details" className="pt-4">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <TextInput
                    label="Date"
                    type="date"
                    variant="filled"
                    value={editingExpense ? editingExpense.date : newExpense.date}
                    onChange={(e) => editingExpense 
                      ? setEditingExpense({...editingExpense, date: e.target.value})
                      : setNewExpense({...newExpense, date: e.target.value})
                    }
                    required
                  />
                  <Select
                    label="Status"
                    variant="filled"
                    data={[
                      { value: "Draft", label: "Draft" },
                      { value: "Submitted", label: "Submitted" },
                      { value: "Approved", label: "Approved" },
                      { value: "Paid", label: "Paid" },
                      { value: "Rejected", label: "Rejected" }
                    ]}
                    value={editingExpense ? editingExpense.status : newExpense.status}
                    onChange={(value) => editingExpense 
                      ? setEditingExpense({...editingExpense, status: value as ExpenseItem['status']})
                      : setNewExpense({...newExpense, status: value as ExpenseItem['status']})
                    }
                  />
                </div>
                
                <TextInput
                  label="Description"
                  placeholder="Enter expense description"
                  variant="filled"
                  value={editingExpense ? editingExpense.description : newExpense.description}
                  onChange={(e) => editingExpense 
                    ? setEditingExpense({...editingExpense, description: e.target.value})
                    : setNewExpense({...newExpense, description: e.target.value})
                  }
                  required
                />

                <div className="grid grid-cols-2 gap-4">
                  <Select
                    label="Category"
                    placeholder="Select category"
                    variant="filled"
                    data={[
                      "Office Supplies",
                      "Software & Licenses",
                      "Marketing & Advertising",
                      "Transportation",
                      "Professional Services",
                      "Training & Development",
                      "Equipment & Maintenance",
                      "Utilities",
                      "Travel & Accommodation",
                      "Communications"
                    ]}
                    value={editingExpense ? editingExpense.category : newExpense.category}
                    onChange={(value) => editingExpense 
                      ? setEditingExpense({...editingExpense, category: value || ""})
                      : setNewExpense({...newExpense, category: value || ""})
                    }
                    required
                  />
                  <Select
                    label="Department"
                    placeholder="Select department"
                    variant="filled"
                    data={[
                      "Administration",
                      "IT",
                      "Marketing",
                      "Operations",
                      "Legal",
                      "Human Resources",
                      "Finance",
                      "Sales"
                    ]}
                    value={editingExpense ? editingExpense.department : newExpense.department}
                    onChange={(value) => editingExpense 
                      ? setEditingExpense({...editingExpense, department: value || ""})
                      : setNewExpense({...newExpense, department: value || ""})
                    }
                    required
                  />
                </div>

                <TextInput
                  label="Supplier/Vendor"
                  placeholder="Enter supplier name"
                  variant="filled"
                  value={editingExpense ? editingExpense.supplier : newExpense.supplier}
                  onChange={(e) => editingExpense 
                    ? setEditingExpense({...editingExpense, supplier: e.target.value})
                    : setNewExpense({...newExpense, supplier: e.target.value})
                  }
                  required
                />

                <div className="grid grid-cols-3 gap-4">
                  <TextInput
                    label="Amount (KES)"
                    placeholder="0"
                    type="number"
                    variant="filled"
                    value={editingExpense ? editingExpense.amount : newExpense.amount}
                    onChange={(e) => handleAmountChange(Number(e.target.value))}
                    required
                  />
                  <TextInput
                    label="VAT Amount (KES)"
                    placeholder="0"
                    type="number"
                    variant="filled"
                    value={editingExpense ? editingExpense.vatAmount : newExpense.vatAmount}
                    readOnly
                  />
                  <TextInput
                    label="Total Amount (KES)"
                    placeholder="0"
                    type="number"
                    variant="filled"
                    value={editingExpense ? editingExpense.totalAmount : newExpense.totalAmount}
                    readOnly
                  />
                </div>

                <Select
                  label="Payment Method"
                  variant="filled"
                  data={[
                    "Bank Transfer",
                    "Credit Card",
                    "Cash",
                    "Cheque",
                    "Mobile Money",
                    "Fuel Card"
                  ]}
                  value={editingExpense ? editingExpense.paymentMethod : newExpense.paymentMethod}
                  onChange={(value) => editingExpense 
                    ? setEditingExpense({...editingExpense, paymentMethod: value || ""})
                    : setNewExpense({...newExpense, paymentMethod: value || ""})
                  }
                />
              </div>
            </Tabs.Panel>

            <Tabs.Panel value="additional" className="pt-4">
              <div className="space-y-4">
                <TextInput
                  label="Project (Optional)"
                  placeholder="Enter project name"
                  variant="filled"
                  value={editingExpense ? editingExpense.project : newExpense.project}
                  onChange={(e) => editingExpense 
                    ? setEditingExpense({...editingExpense, project: e.target.value})
                    : setNewExpense({...newExpense, project: e.target.value})
                  }
                />

                <Textarea
                  label="Notes"
                  placeholder="Enter any additional notes..."
                  variant="filled"
                  value={editingExpense ? editingExpense.notes : newExpense.notes}
                  onChange={(e) => editingExpense 
                    ? setEditingExpense({...editingExpense, notes: e.target.value})
                    : setNewExpense({...newExpense, notes: e.target.value})
                  }
                  rows={4}
                />

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <IconFileUpload size={48} className="mx-auto text-gray-400 mb-2" />
                  <p className="text-gray-600 mb-2">Upload Receipt</p>
                  <Button variant="outline" color="#a33da1" leftSection={<IconFileUpload size={16} />}>
                    Choose File
                  </Button>
                </div>
              </div>
            </Tabs.Panel>

            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" color="#ff6900" onClick={close}>
                Cancel
              </Button>
              <Button color="#a33da1" onClick={handleSaveExpense}>
                {editingExpense ? "Update Expense" : "Add Expense"}
              </Button>
            </div>
          </Tabs>
        </Drawer>
      </div>
    </DashboardLayout>
  );
}
