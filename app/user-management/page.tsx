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
  Switch,
  Avatar,
  Group,
  Text,
  PasswordInput,
  Grid,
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
  IconUser,
  IconUsers,
  IconShield,
  IconMail,
  IconPhone,
  IconCalendar,
  IconLock
} from "@tabler/icons-react";
import { useState } from "react";

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  status: "Active" | "Inactive" | "Pending";
  lastLogin: string;
  dateJoined: string;
  avatar?: string;
  permissions: string[];
}

export default function UserManagementPage() {
  const [userDrawerOpened, { open: openUserDrawer, close: closeUserDrawer }] = useDisclosure(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample users data
  const [users, setUsers] = useState<User[]>([
    {
      id: "1",
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@ilovalue.com",
      phone: "+254 700 123 456",
      role: "Administrator",
      department: "IT",
      status: "Active",
      lastLogin: "2024-12-31T10:30:00",
      dateJoined: "2023-01-15",
      permissions: ["users.create", "users.edit", "users.delete", "reports.view", "settings.manage"]
    },
    {
      id: "2",
      firstName: "Jane",
      lastName: "Smith",
      email: "jane.smith@ilovalue.com",
      phone: "+254 701 234 567",
      role: "Manager",
      department: "Finance",
      status: "Active",
      lastLogin: "2024-12-30T16:45:00",
      dateJoined: "2023-03-20",
      permissions: ["reports.view", "loans.manage", "payments.view"]
    },
    {
      id: "3",
      firstName: "Mike",
      lastName: "Johnson",
      email: "mike.johnson@ilovalue.com",
      phone: "+254 702 345 678",
      role: "Loan Officer",
      department: "Lending",
      status: "Active",
      lastLogin: "2024-12-31T09:15:00",
      dateJoined: "2023-06-10",
      permissions: ["loans.create", "loans.edit", "customers.view"]
    },
    {
      id: "4",
      firstName: "Sarah",
      lastName: "Wilson",
      email: "sarah.wilson@ilovalue.com",
      phone: "+254 703 456 789",
      role: "Accountant",
      department: "Finance",
      status: "Inactive",
      lastLogin: "2024-12-25T14:20:00",
      dateJoined: "2023-09-05",
      permissions: ["reports.view", "payments.view", "expenses.manage"]
    },
    {
      id: "5",
      firstName: "David",
      lastName: "Brown",
      email: "david.brown@ilovalue.com",
      phone: "+254 704 567 890",
      role: "Support Agent",
      department: "Customer Service",
      status: "Pending",
      lastLogin: "",
      dateJoined: "2024-12-30",
      permissions: ["customers.view", "tickets.manage"]
    }
  ]);

  const formatDateTime = (dateTime: string) => {
    if (!dateTime) return "Never";
    return new Date(dateTime).toLocaleString();
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "green";
      case "Inactive": return "red";
      case "Pending": return "orange";
      default: return "gray";
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Administrator": return "purple";
      case "Manager": return "blue";
      case "Loan Officer": return "green";
      case "Accountant": return "orange";
      case "Support Agent": return "cyan";
      default: return "gray";
    }
  };

  // Filter users based on active tab and search
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.role.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === "all") return matchesSearch;
    return matchesSearch && user.status.toLowerCase() === activeTab;
  });

  // Calculate metrics
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === "Active").length;
  const pendingUsers = users.filter(u => u.status === "Pending").length;
  const inactiveUsers = users.filter(u => u.status === "Inactive").length;

  const handleCreateUser = () => {
    setEditingUser(null);
    openUserDrawer();
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    openUserDrawer();
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
            <p className="text-gray-600 mt-1">Manage system users, roles, and permissions</p>
          </div>
          <div className="flex gap-2">
            <Button 
              leftSection={<IconDownload size={16} />}
              variant="outline"
              color="#a33da1"
            >
              Export Users
            </Button>
            <Button 
              leftSection={<IconPlus size={16} />}
              color="#a33da1"
              onClick={handleCreateUser}
            >
              Add User
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Users</p>
                <p className="text-2xl font-bold text-blue-700">{totalUsers}</p>
              </div>
              <IconUsers className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Active Users</p>
                <p className="text-2xl font-bold text-green-700">{activeUsers}</p>
              </div>
              <IconUser className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">Pending Users</p>
                <p className="text-2xl font-bold text-orange-700">{pendingUsers}</p>
              </div>
              <IconCalendar className="text-orange-600" size={32} />
            </div>
          </div>
          <div className="bg-red-50 rounded-xl p-4 border-l-4 border-red-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-900">Inactive Users</p>
                <p className="text-2xl font-bold text-red-700">{inactiveUsers}</p>
              </div>
              <IconShield className="text-red-600" size={32} />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Paper shadow="sm" style={{ borderRadius: '10px' }}>
          <Tabs value={activeTab} onChange={(value) => setActiveTab(value || "all")} color="#a33da1">
            <Tabs.List>
              <Tabs.Tab value="all">All Users</Tabs.Tab>
              <Tabs.Tab value="active">Active</Tabs.Tab>
              <Tabs.Tab value="pending">Pending</Tabs.Tab>
              <Tabs.Tab value="inactive">Inactive</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value={activeTab} pt="md">
              <div className="p-4">
                {/* Search Bar */}
                <div className="mb-4">
                  <TextInput
                    placeholder="Search users by name, email, or role..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    variant="filled"
                  />
                </div>

                <Table>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>User</Table.Th>
                      <Table.Th>Contact</Table.Th>
                      <Table.Th>Role</Table.Th>
                      <Table.Th>Department</Table.Th>
                      <Table.Th>Last Login</Table.Th>
                      <Table.Th>Status</Table.Th>
                      <Table.Th>Actions</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {filteredUsers.map((user) => (
                      <Table.Tr key={user.id}>
                        <Table.Td>
                          <Group gap="sm">
                            <Avatar size={40} color="blue">
                              {user.firstName[0]}{user.lastName[0]}
                            </Avatar>
                            <div>
                              <Text fw={500}>{user.firstName} {user.lastName}</Text>
                              <Text size="xs" c="dimmed">
                                Joined {formatDate(user.dateJoined)}
                              </Text>
                            </div>
                          </Group>
                        </Table.Td>
                        <Table.Td>
                          <div>
                            <Text size="sm">{user.email}</Text>
                            <Text size="xs" c="dimmed">{user.phone}</Text>
                          </div>
                        </Table.Td>
                        <Table.Td>
                          <Badge color={getRoleColor(user.role)} variant="light">
                            {user.role}
                          </Badge>
                        </Table.Td>
                        <Table.Td>
                          <Text size="sm">{user.department}</Text>
                        </Table.Td>
                        <Table.Td>
                          <Text size="sm">{formatDateTime(user.lastLogin)}</Text>
                        </Table.Td>
                        <Table.Td>
                          <Badge color={getStatusColor(user.status)} variant="light">
                            {user.status}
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
                                View Profile
                              </Menu.Item>
                              <Menu.Item 
                                leftSection={<IconEdit size={14} />}
                                onClick={() => handleEditUser(user)}
                              >
                                Edit User
                              </Menu.Item>
                              <Menu.Item leftSection={<IconLock size={14} />}>
                                Reset Password
                              </Menu.Item>
                              <Menu.Item leftSection={<IconShield size={14} />}>
                                Manage Permissions
                              </Menu.Item>
                              <Menu.Divider />
                              {user.status === "Active" ? (
                                <Menu.Item leftSection={<IconShield size={14} />} color="orange">
                                  Deactivate User
                                </Menu.Item>
                              ) : (
                                <Menu.Item leftSection={<IconShield size={14} />} color="green">
                                  Activate User
                                </Menu.Item>
                              )}
                              <Menu.Item leftSection={<IconTrash size={14} />} color="red">
                                Delete User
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

        {/* Add/Edit User Drawer */}
        <Drawer
          opened={userDrawerOpened}
          onClose={closeUserDrawer}
          title={editingUser ? "Edit User" : "Add New User"}
          position="right"
          size="lg"
          overlayProps={{ opacity: 0.6 }}
          offset={8}
          radius="md"
        >
          <div className="space-y-6">
            {/* Personal Information */}
            <div>
              <h3 className="font-semibold mb-3">Personal Information</h3>
              <div className="space-y-3">
                <Grid>
                  <Grid.Col span={6}>
                    <TextInput
                      label="First Name"
                      placeholder="John"
                      variant="filled"
                      required
                      defaultValue={editingUser?.firstName}
                    />
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <TextInput
                      label="Last Name"
                      placeholder="Doe"
                      variant="filled"
                      required
                      defaultValue={editingUser?.lastName}
                    />
                  </Grid.Col>
                </Grid>
                <TextInput
                  label="Email Address"
                  placeholder="john.doe@ilovalue.com"
                  variant="filled"
                  leftSection={<IconMail size={16} />}
                  required
                  defaultValue={editingUser?.email}
                />
                <TextInput
                  label="Phone Number"
                  placeholder="+254 700 123 456"
                  variant="filled"
                  leftSection={<IconPhone size={16} />}
                  required
                  defaultValue={editingUser?.phone}
                />
              </div>
            </div>

            <Divider />

            {/* Role & Department */}
            <div>
              <h3 className="font-semibold mb-3">Role & Department</h3>
              <div className="space-y-3">
                <Select
                  label="Role"
                  variant="filled"
                  data={[
                    { value: "Administrator", label: "Administrator" },
                    { value: "Manager", label: "Manager" },
                    { value: "Loan Officer", label: "Loan Officer" },
                    { value: "Accountant", label: "Accountant" },
                    { value: "Support Agent", label: "Support Agent" },
                    { value: "Auditor", label: "Auditor" }
                  ]}
                  required
                  defaultValue={editingUser?.role}
                />
                <Select
                  label="Department"
                  variant="filled"
                  data={[
                    { value: "IT", label: "IT" },
                    { value: "Finance", label: "Finance" },
                    { value: "Lending", label: "Lending" },
                    { value: "Customer Service", label: "Customer Service" },
                    { value: "Operations", label: "Operations" },
                    { value: "Human Resources", label: "Human Resources" }
                  ]}
                  required
                  defaultValue={editingUser?.department}
                />
                <Select
                  label="Status"
                  variant="filled"
                  data={[
                    { value: "Active", label: "Active" },
                    { value: "Inactive", label: "Inactive" },
                    { value: "Pending", label: "Pending" }
                  ]}
                  required
                  defaultValue={editingUser?.status}
                />
              </div>
            </div>

            <Divider />

            {/* Security */}
            {!editingUser && (
              <>
                <div>
                  <h3 className="font-semibold mb-3">Security</h3>
                  <div className="space-y-3">
                    <PasswordInput
                      label="Password"
                      placeholder="Enter password"
                      variant="filled"
                      required
                    />
                    <PasswordInput
                      label="Confirm Password"
                      placeholder="Confirm password"
                      variant="filled"
                      required
                    />
                    <Switch
                      label="Require password change on first login"
                      defaultChecked
                      color="#a33da1"
                    />
                    <Switch
                      label="Send welcome email"
                      defaultChecked
                      color="#a33da1"
                    />
                  </div>
                </div>
                <Divider />
              </>
            )}

            {/* Permissions Preview */}
            <div>
              <h3 className="font-semibold mb-3">Permissions</h3>
              <Text size="sm" c="dimmed" mb="sm">
                Permissions are automatically assigned based on the selected role.
              </Text>
              <div className="space-y-2">
                {(editingUser?.permissions || ["users.view", "reports.view"]).map((permission, index) => (
                  <Badge key={index} variant="light" color="blue">
                    {permission}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                color="#ff6900"
                onClick={closeUserDrawer}
                fullWidth
              >
                Cancel
              </Button>
              <Button
                color="#a33da1"
                onClick={closeUserDrawer}
                fullWidth
              >
                {editingUser ? "Update User" : "Create User"}
              </Button>
            </div>
          </div>
        </Drawer>
      </div>
    </DashboardLayout>
  );
}
