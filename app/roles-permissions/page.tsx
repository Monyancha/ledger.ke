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
  Drawer,
  ActionIcon,
  Menu,
  Switch,
  Textarea,
  Grid,
  Divider,
  Group,
  Text,
  Checkbox,
  Accordion,
  Alert
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { 
  IconPlus,
  IconDots,
  IconEdit,
  IconTrash,
  IconEye,
  IconShield,
  IconLock,
  IconUsers,
  IconKey,
  IconInfoCircle
} from "@tabler/icons-react";
import { useState } from "react";

interface Role {
  id: string;
  name: string;
  description: string;
  userCount: number;
  permissions: Permission[];
  isSystem: boolean;
  createdAt: string;
  updatedAt: string;
}

interface Permission {
  id: string;
  name: string;
  description: string;
  category: string;
  enabled: boolean;
}

export default function RolesPermissionsPage() {
  const [roleDrawerOpened, { open: openRoleDrawer, close: closeRoleDrawer }] = useDisclosure(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [activeTab, setActiveTab] = useState("roles");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample permissions data organized by category
  const availablePermissions: Permission[] = [
    // User Management
    { id: "users.view", name: "View Users", description: "View user profiles and information", category: "User Management", enabled: false },
    { id: "users.create", name: "Create Users", description: "Add new users to the system", category: "User Management", enabled: false },
    { id: "users.edit", name: "Edit Users", description: "Modify user information and settings", category: "User Management", enabled: false },
    { id: "users.delete", name: "Delete Users", description: "Remove users from the system", category: "User Management", enabled: false },
    
    // Loan Management
    { id: "loans.view", name: "View Loans", description: "View loan applications and details", category: "Loan Management", enabled: false },
    { id: "loans.create", name: "Create Loans", description: "Create new loan applications", category: "Loan Management", enabled: false },
    { id: "loans.edit", name: "Edit Loans", description: "Modify loan information", category: "Loan Management", enabled: false },
    { id: "loans.approve", name: "Approve Loans", description: "Approve or reject loan applications", category: "Loan Management", enabled: false },
    { id: "loans.disburse", name: "Disburse Loans", description: "Process loan disbursements", category: "Loan Management", enabled: false },
    
    // Financial Management
    { id: "payments.view", name: "View Payments", description: "View payment transactions", category: "Financial Management", enabled: false },
    { id: "payments.create", name: "Record Payments", description: "Record new payments", category: "Financial Management", enabled: false },
    { id: "expenses.view", name: "View Expenses", description: "View expense records", category: "Financial Management", enabled: false },
    { id: "expenses.manage", name: "Manage Expenses", description: "Create and modify expenses", category: "Financial Management", enabled: false },
    
    // Reporting
    { id: "reports.view", name: "View Reports", description: "Access system reports", category: "Reporting", enabled: false },
    { id: "reports.export", name: "Export Reports", description: "Download and export reports", category: "Reporting", enabled: false },
    { id: "reports.create", name: "Create Reports", description: "Generate custom reports", category: "Reporting", enabled: false },
    
    // System Administration
    { id: "settings.view", name: "View Settings", description: "View system settings", category: "System Administration", enabled: false },
    { id: "settings.manage", name: "Manage Settings", description: "Modify system settings", category: "System Administration", enabled: false },
    { id: "roles.manage", name: "Manage Roles", description: "Create and modify user roles", category: "System Administration", enabled: false },
    { id: "audit.view", name: "View Audit Logs", description: "Access system audit logs", category: "System Administration", enabled: false }
  ];

  // Sample roles data
  const [roles, setRoles] = useState<Role[]>([
    {
      id: "1",
      name: "Administrator",
      description: "Full system access with all permissions",
      userCount: 2,
      isSystem: true,
      createdAt: "2023-01-01",
      updatedAt: "2024-12-31",
      permissions: availablePermissions.map(p => ({ ...p, enabled: true }))
    },
    {
      id: "2",
      name: "Manager",
      description: "Management level access to most features",
      userCount: 5,
      isSystem: false,
      createdAt: "2023-01-15",
      updatedAt: "2024-11-20",
      permissions: availablePermissions.map(p => ({
        ...p,
        enabled: !["users.delete", "settings.manage", "roles.manage"].includes(p.id)
      }))
    },
    {
      id: "3",
      name: "Loan Officer",
      description: "Access to loan management and customer interactions",
      userCount: 8,
      isSystem: false,
      createdAt: "2023-02-01",
      updatedAt: "2024-10-15",
      permissions: availablePermissions.map(p => ({
        ...p,
        enabled: p.category === "Loan Management" || 
                 ["users.view", "payments.view", "reports.view"].includes(p.id)
      }))
    },
    {
      id: "4",
      name: "Accountant",
      description: "Financial management and reporting access",
      userCount: 3,
      isSystem: false,
      createdAt: "2023-03-10",
      updatedAt: "2024-12-01",
      permissions: availablePermissions.map(p => ({
        ...p,
        enabled: p.category === "Financial Management" || 
                 p.category === "Reporting" ||
                 p.id === "users.view"
      }))
    },
    {
      id: "5",
      name: "Support Agent",
      description: "Customer support and basic system access",
      userCount: 4,
      isSystem: false,
      createdAt: "2023-04-20",
      updatedAt: "2024-09-10",
      permissions: availablePermissions.map(p => ({
        ...p,
        enabled: ["users.view", "loans.view", "payments.view", "reports.view"].includes(p.id)
      }))
    }
  ]);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString();
  };

  // Filter roles based on search
  const filteredRoles = roles.filter(role => 
    role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    role.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Group permissions by category
  const permissionsByCategory = availablePermissions.reduce((acc, permission) => {
    if (!acc[permission.category]) {
      acc[permission.category] = [];
    }
    acc[permission.category].push(permission);
    return acc;
  }, {} as Record<string, Permission[]>);

  // Calculate metrics
  const totalRoles = roles.length;
  const systemRoles = roles.filter(r => r.isSystem).length;
  const customRoles = roles.filter(r => !r.isSystem).length;
  const totalUsers = roles.reduce((sum, role) => sum + role.userCount, 0);

  const handleCreateRole = () => {
    setEditingRole(null);
    openRoleDrawer();
  };

  const handleEditRole = (role: Role) => {
    setEditingRole(role);
    openRoleDrawer();
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Roles & Permissions</h1>
            <p className="text-gray-600 mt-1">Manage user roles and their associated permissions</p>
          </div>
          <Button 
            leftSection={<IconPlus size={16} />}
            color="#a33da1"
            onClick={handleCreateRole}
          >
            Create Role
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Roles</p>
                <p className="text-2xl font-bold text-blue-700">{totalRoles}</p>
              </div>
              <IconShield className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-900">System Roles</p>
                <p className="text-2xl font-bold text-purple-700">{systemRoles}</p>
              </div>
              <IconLock className="text-purple-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Custom Roles</p>
                <p className="text-2xl font-bold text-green-700">{customRoles}</p>
              </div>
              <IconKey className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">Users Assigned</p>
                <p className="text-2xl font-bold text-orange-700">{totalUsers}</p>
              </div>
              <IconUsers className="text-orange-600" size={32} />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Paper shadow="sm" style={{ borderRadius: '10px' }}>
          <Tabs value={activeTab} onChange={(value) => setActiveTab(value || "roles")} color="#a33da1">
            <Tabs.List>
              <Tabs.Tab value="roles">Roles</Tabs.Tab>
              <Tabs.Tab value="permissions">Permissions</Tabs.Tab>
            </Tabs.List>

            {/* Roles Tab */}
            <Tabs.Panel value="roles" pt="md">
              <div className="p-4">
                {/* Search Bar */}
                <div className="mb-4">
                  <TextInput
                    placeholder="Search roles by name or description..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    variant="filled"
                  />
                </div>

                <Table>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Role Name</Table.Th>
                      <Table.Th>Description</Table.Th>
                      <Table.Th>Users</Table.Th>
                      <Table.Th>Permissions</Table.Th>
                      <Table.Th>Type</Table.Th>
                      <Table.Th>Last Updated</Table.Th>
                      <Table.Th>Actions</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {filteredRoles.map((role) => (
                      <Table.Tr key={role.id}>
                        <Table.Td>
                          <Group gap="sm">
                            <IconShield size={20} color={role.isSystem ? "#6b46c1" : "#3b82f6"} />
                            <Text fw={500}>{role.name}</Text>
                          </Group>
                        </Table.Td>
                        <Table.Td>
                          <Text size="sm" c="dimmed">{role.description}</Text>
                        </Table.Td>
                        <Table.Td>
                          <Badge variant="light" color="blue">
                            {role.userCount} users
                          </Badge>
                        </Table.Td>
                        <Table.Td>
                          <Text size="sm">
                            {role.permissions.filter(p => p.enabled).length} of {role.permissions.length}
                          </Text>
                        </Table.Td>
                        <Table.Td>
                          <Badge variant="light" color={role.isSystem ? "purple" : "green"}>
                            {role.isSystem ? "System" : "Custom"}
                          </Badge>
                        </Table.Td>
                        <Table.Td>
                          <Text size="sm">{formatDate(role.updatedAt)}</Text>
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
                              <Menu.Item 
                                leftSection={<IconEdit size={14} />}
                                onClick={() => handleEditRole(role)}
                                disabled={role.isSystem}
                              >
                                Edit Role
                              </Menu.Item>
                              <Menu.Item leftSection={<IconUsers size={14} />}>
                                View Users
                              </Menu.Item>
                              <Menu.Divider />
                              <Menu.Item 
                                leftSection={<IconTrash size={14} />} 
                                color="red"
                                disabled={role.isSystem || role.userCount > 0}
                              >
                                Delete Role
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

            {/* Permissions Tab */}
            <Tabs.Panel value="permissions" pt="md">
              <div className="p-4">
                <Alert icon={<IconInfoCircle size={16} />} color="blue" mb="md">
                  Permissions are grouped by category. Each permission controls access to specific features and actions within the system.
                </Alert>

                <Accordion variant="separated">
                  {Object.entries(permissionsByCategory).map(([category, permissions]) => (
                    <Accordion.Item key={category} value={category}>
                      <Accordion.Control>
                        <Group justify="space-between">
                          <Text fw={500}>{category}</Text>
                          <Badge variant="light" color="blue">
                            {permissions.length} permissions
                          </Badge>
                        </Group>
                      </Accordion.Control>
                      <Accordion.Panel>
                        <div className="space-y-3">
                          {permissions.map((permission) => (
                            <div key={permission.id} className="flex items-start gap-3 p-3 border rounded-lg">
                              <div className="flex-1">
                                <Text fw={500} size="sm">{permission.name}</Text>
                                <Text size="xs" c="dimmed">{permission.description}</Text>
                                <Text size="xs" c="blue" mt="xs">ID: {permission.id}</Text>
                              </div>
                            </div>
                          ))}
                        </div>
                      </Accordion.Panel>
                    </Accordion.Item>
                  ))}
                </Accordion>
              </div>
            </Tabs.Panel>
          </Tabs>
        </Paper>

        {/* Create/Edit Role Drawer */}
        <Drawer
          opened={roleDrawerOpened}
          onClose={closeRoleDrawer}
          title={editingRole ? "Edit Role" : "Create New Role"}
          position="right"
          size="xl"
          overlayProps={{ opacity: 0.6 }}
          offset={8}
          radius="md"
        >
          <div className="space-y-6">
            {/* Role Information */}
            <div>
              <h3 className="font-semibold mb-3">Role Information</h3>
              <div className="space-y-3">
                <TextInput
                  label="Role Name"
                  placeholder="Enter role name"
                  variant="filled"
                  required
                  defaultValue={editingRole?.name}
                />
                <Textarea
                  label="Description"
                  placeholder="Describe the purpose of this role"
                  variant="filled"
                  rows={3}
                  required
                  defaultValue={editingRole?.description}
                />
              </div>
            </div>

            <Divider />

            {/* Permissions */}
            <div>
              <h3 className="font-semibold mb-3">Permissions</h3>
              <Text size="sm" c="dimmed" mb="sm">
                Select the permissions that users with this role should have.
              </Text>

              <Accordion variant="separated">
                {Object.entries(permissionsByCategory).map(([category, permissions]) => (
                  <Accordion.Item key={category} value={category}>
                    <Accordion.Control>
                      <Group justify="space-between">
                        <Text fw={500}>{category}</Text>
                        <Badge variant="light" color="blue">
                          {permissions.length} permissions
                        </Badge>
                      </Group>
                    </Accordion.Control>
                    <Accordion.Panel>
                      <div className="space-y-2">
                        {permissions.map((permission) => (
                          <Checkbox
                            key={permission.id}
                            label={
                              <div>
                                <Text size="sm" fw={500}>{permission.name}</Text>
                                <Text size="xs" c="dimmed">{permission.description}</Text>
                              </div>
                            }
                            defaultChecked={
                              editingRole?.permissions.find(p => p.id === permission.id)?.enabled || false
                            }
                            color="#a33da1"
                          />
                        ))}
                      </div>
                    </Accordion.Panel>
                  </Accordion.Item>
                ))}
              </Accordion>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                color="#ff6900"
                onClick={closeRoleDrawer}
                fullWidth
              >
                Cancel
              </Button>
              <Button
                color="#a33da1"
                onClick={closeRoleDrawer}
                fullWidth
              >
                {editingRole ? "Update Role" : "Create Role"}
              </Button>
            </div>
          </div>
        </Drawer>
      </div>
    </DashboardLayout>
  );
}
