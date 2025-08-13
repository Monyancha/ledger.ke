"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { 
  Button, 
  Tabs, 
  Paper,
  TextInput,
  Select,
  Switch,
  NumberInput,
  Textarea,
  Divider,
  Card,
  Group,
  Text,
  Avatar,
  FileInput
} from "@mantine/core";
import { 
  IconSettings,
  IconUser,
  IconBuilding,
  IconCurrencyDollar,
  IconNotification,
  IconShield,
  IconEye,
  IconEdit,
  IconDatabase,
  IconUpload,
  IconMail,
  IconBell,
  IconLock,
  IconDownload
} from "@tabler/icons-react";
import { useState } from "react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("company");
  const [notifications, setNotifications] = useState({
    emailInvoices: true,
    emailPayments: true,
    emailOverdue: true,
    pushNotifications: true,
    systemAlerts: true,
    marketingEmails: false
  });

  const [taxSettings, setTaxSettings] = useState({
    defaultTaxRate: 16,
    taxNumber: "P051234567M",
    enableTax: true,
    taxInclusive: false
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
            <p className="text-gray-600 mt-1">Manage your system preferences and configuration</p>
          </div>
          <div className="flex gap-2">
            <Button 
              leftSection={<IconDownload size={16} />}
              variant="outline"
              color="#a33da1"
            >
              Export Settings
            </Button>
            <Button 
              color="#a33da1"
            >
              Save Changes
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <Paper shadow="sm">
          <Tabs value={activeTab} onChange={(value) => setActiveTab(value || "company")} color="#a33da1">
            <Tabs.List>
              <Tabs.Tab value="company" leftSection={<IconBuilding size={16} />}>
                Company
              </Tabs.Tab>
              <Tabs.Tab value="accounting" leftSection={<IconCurrencyDollar size={16} />}>
                Accounting
              </Tabs.Tab>
              <Tabs.Tab value="users" leftSection={<IconUser size={16} />}>
                Users
              </Tabs.Tab>
              <Tabs.Tab value="notifications" leftSection={<IconNotification size={16} />}>
                Notifications
              </Tabs.Tab>
              <Tabs.Tab value="security" leftSection={<IconShield size={16} />}>
                Security
              </Tabs.Tab>
              <Tabs.Tab value="backup" leftSection={<IconDatabase size={16} />}>
                Backup
              </Tabs.Tab>
            </Tabs.List>

            {/* Company Settings */}
            <Tabs.Panel value="company" pt="md">
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Company Information</h3>
                  
                  {/* Company Logo */}
                  <Card className="mb-6" padding="lg">
                    <Group>
                      <Avatar size={80} src="/placeholder-logo.png" />
                      <div className="flex-1">
                        <Text size="sm" color="dimmed" mb="xs">Company Logo</Text>
                        <FileInput
                          placeholder="Choose logo file"
                          accept="image/*"
                          leftSection={<IconUpload size={16} />}
                          variant="filled"
                          className="mb-2"
                        />
                        <Text size="xs" color="dimmed">
                          Recommended size: 200x200px, Max file size: 2MB
                        </Text>
                      </div>
                    </Group>
                  </Card>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <TextInput
                      label="Company Name"
                      placeholder="Enter company name"
                      variant="filled"
                      defaultValue="Ledger.ke Limited"
                      required
                    />
                    <TextInput
                      label="Registration Number"
                      placeholder="Enter registration number"
                      variant="filled"
                      defaultValue="PVT-202300123"
                    />
                    <TextInput
                      label="Tax/PIN Number"
                      placeholder="Enter tax number"
                      variant="filled"
                      defaultValue="P051234567M"
                    />
                    <TextInput
                      label="Phone Number"
                      placeholder="Enter phone number"
                      variant="filled"
                      defaultValue="+254 700 123 456"
                    />
                    <TextInput
                      label="Email Address"
                      placeholder="Enter email address"
                      variant="filled"
                      type="email"
                      defaultValue="info@ilovalue.com"
                    />
                    <TextInput
                      label="Website"
                      placeholder="Enter website URL"
                      variant="filled"
                      defaultValue="https://www.ilovalue.com"
                    />
                  </div>
                  
                  <Textarea
                    label="Business Address"
                    placeholder="Enter complete business address"
                    variant="filled"
                    rows={3}
                    defaultValue="123 Business Street, CBD, Nairobi, Kenya"
                    className="mt-4"
                  />
                </div>

                <Divider />

                <div>
                  <h3 className="text-lg font-semibold mb-4">Business Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Select
                      label="Business Type"
                      placeholder="Select business type"
                      variant="filled"
                      data={[
                        { value: "corporation", label: "Corporation" },
                        { value: "llc", label: "Limited Liability Company" },
                        { value: "partnership", label: "Partnership" },
                        { value: "sole_proprietorship", label: "Sole Proprietorship" }
                      ]}
                      defaultValue="llc"
                    />
                    <Select
                      label="Industry"
                      placeholder="Select industry"
                      variant="filled"
                      data={[
                        { value: "technology", label: "Technology" },
                        { value: "retail", label: "Retail" },
                        { value: "manufacturing", label: "Manufacturing" },
                        { value: "services", label: "Professional Services" },
                        { value: "healthcare", label: "Healthcare" },
                        { value: "finance", label: "Finance" }
                      ]}
                      defaultValue="technology"
                    />
                    <Select
                      label="Fiscal Year Start"
                      placeholder="Select fiscal year start"
                      variant="filled"
                      data={[
                        { value: "january", label: "January" },
                        { value: "april", label: "April" },
                        { value: "july", label: "July" },
                        { value: "october", label: "October" }
                      ]}
                      defaultValue="january"
                    />
                    <Select
                      label="Default Currency"
                      placeholder="Select default currency"
                      variant="filled"
                      data={[
                        { value: "KES", label: "KES - Kenyan Shilling" },
                        { value: "USD", label: "USD - US Dollar" },
                        { value: "EUR", label: "EUR - Euro" },
                        { value: "GBP", label: "GBP - British Pound" }
                      ]}
                      defaultValue="KES"
                    />
                  </div>
                </div>
              </div>
            </Tabs.Panel>

            {/* Accounting Settings */}
            <Tabs.Panel value="accounting" pt="md">
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Tax Configuration</h3>
                  <div className="space-y-4">
                    <Switch
                      label="Enable Tax Calculations"
                      description="Automatically calculate taxes on transactions"
                      checked={taxSettings.enableTax}
                      onChange={(event) => setTaxSettings({...taxSettings, enableTax: event.currentTarget.checked})}
                    />
                    {taxSettings.enableTax && (
                      <>
                        <NumberInput
                          label="Default Tax Rate (%)"
                          placeholder="16"
                          variant="filled"
                          min={0}
                          max={100}
                          decimalScale={2}
                          value={taxSettings.defaultTaxRate}
                          onChange={(value) => setTaxSettings({...taxSettings, defaultTaxRate: value || 0})}
                        />
                        <TextInput
                          label="Tax Registration Number"
                          placeholder="Enter tax registration number"
                          variant="filled"
                          value={taxSettings.taxNumber}
                          onChange={(event) => setTaxSettings({...taxSettings, taxNumber: event.currentTarget.value})}
                        />
                        <Switch
                          label="Tax Inclusive Pricing"
                          description="Prices include tax by default"
                          checked={taxSettings.taxInclusive}
                          onChange={(event) => setTaxSettings({...taxSettings, taxInclusive: event.currentTarget.checked})}
                        />
                      </>
                    )}
                  </div>
                </div>

                <Divider />

                <div>
                  <h3 className="text-lg font-semibold mb-4">Invoice Settings</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <TextInput
                      label="Invoice Number Prefix"
                      placeholder="INV"
                      variant="filled"
                      defaultValue="INV"
                    />
                    <NumberInput
                      label="Next Invoice Number"
                      placeholder="1"
                      variant="filled"
                      min={1}
                      defaultValue={5}
                    />
                    <Select
                      label="Default Payment Terms"
                      placeholder="Select payment terms"
                      variant="filled"
                      data={[
                        { value: "net30", label: "Net 30 days" },
                        { value: "net15", label: "Net 15 days" },
                        { value: "due_on_receipt", label: "Due on receipt" },
                        { value: "net60", label: "Net 60 days" }
                      ]}
                      defaultValue="net30"
                    />
                    <Select
                      label="Default Invoice Template"
                      placeholder="Select template"
                      variant="filled"
                      data={[
                        { value: "standard", label: "Standard" },
                        { value: "modern", label: "Modern" },
                        { value: "classic", label: "Classic" },
                        { value: "minimal", label: "Minimal" }
                      ]}
                      defaultValue="standard"
                    />
                  </div>
                  
                  <Textarea
                    label="Default Invoice Terms"
                    placeholder="Enter default terms and conditions"
                    variant="filled"
                    rows={3}
                    defaultValue="Payment due within 30 days. Late payments may incur additional charges."
                    className="mt-4"
                  />
                </div>

                <Divider />

                <div>
                  <h3 className="text-lg font-semibold mb-4">Chart of Accounts</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Select
                      label="Account Numbering System"
                      placeholder="Select numbering system"
                      variant="filled"
                      data={[
                        { value: "4digit", label: "4-digit (1000, 2000, etc.)" },
                        { value: "5digit", label: "5-digit (10000, 20000, etc.)" },
                        { value: "custom", label: "Custom" }
                      ]}
                      defaultValue="4digit"
                    />
                    <Switch
                      label="Auto-assign Account Numbers"
                      description="Automatically assign numbers to new accounts"
                      defaultChecked={true}
                    />
                  </div>
                </div>
              </div>
            </Tabs.Panel>

            {/* Users Settings */}
            <Tabs.Panel value="users" pt="md">
              <div className="p-6 space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">User Management</h3>
                  <Button leftSection={<IconUser size={16} />} color="#a33da1">
                    Add User
                  </Button>
                </div>

                <div className="space-y-4">
                  {/* Current User */}
                  <Card padding="lg">
                    <Group>
                      <Avatar size={60} src="/placeholder-user.jpg" />
                      <div className="flex-1">
                        <Text size="lg" weight={500}>John Doe</Text>
                        <Text size="sm" color="dimmed">Administrator</Text>
                        <Text size="sm" color="dimmed">john.doe@ilovalue.com</Text>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" color="#a33da1" leftSection={<IconEye size={14} />}>
                          View
                        </Button>
                        <Button variant="outline" size="sm" color="#a33da1" leftSection={<IconEdit size={14} />}>
                          Edit
                        </Button>
                      </div>
                    </Group>
                  </Card>

                  {/* Sample Users */}
                  <Card padding="lg">
                    <Group>
                      <Avatar size={60} color="blue">JS</Avatar>
                      <div className="flex-1">
                        <Text size="lg" weight={500}>Jane Smith</Text>
                        <Text size="sm" color="dimmed">Accountant</Text>
                        <Text size="sm" color="dimmed">jane.smith@ilovalue.com</Text>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" color="#a33da1" leftSection={<IconEye size={14} />}>
                          View
                        </Button>
                        <Button variant="outline" size="sm" color="#a33da1" leftSection={<IconEdit size={14} />}>
                          Edit
                        </Button>
                      </div>
                    </Group>
                  </Card>

                  <Card padding="lg">
                    <Group>
                      <Avatar size={60} color="green">MW</Avatar>
                      <div className="flex-1">
                        <Text size="lg" weight={500}>Mike Wilson</Text>
                        <Text size="sm" color="dimmed">Sales Manager</Text>
                        <Text size="sm" color="dimmed">mike.wilson@ilovalue.com</Text>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" color="#a33da1" leftSection={<IconEye size={14} />}>
                          View
                        </Button>
                        <Button variant="outline" size="sm" color="#a33da1" leftSection={<IconEdit size={14} />}>
                          Edit
                        </Button>
                      </div>
                    </Group>
                  </Card>
                </div>

                <Divider />

                <div>
                  <h3 className="text-lg font-semibold mb-4">Role Permissions</h3>
                  <div className="text-center py-8">
                    <IconShield size={48} className="mx-auto text-gray-400 mb-4" />
                    <Text color="dimmed" size="sm">
                      Configure user roles and permissions
                    </Text>
                    <Button variant="outline" color="#a33da1" mt="md">
                      Manage Roles
                    </Button>
                  </div>
                </div>
              </div>
            </Tabs.Panel>

            {/* Notifications Settings */}
            <Tabs.Panel value="notifications" pt="md">
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Email Notifications</h3>
                  <div className="space-y-4">
                    <Switch
                      label="Invoice Notifications"
                      description="Send email notifications when invoices are created or updated"
                      checked={notifications.emailInvoices}
                      onChange={(event) => setNotifications({...notifications, emailInvoices: event.currentTarget.checked})}
                    />
                    <Switch
                      label="Payment Notifications"
                      description="Send email notifications when payments are received"
                      checked={notifications.emailPayments}
                      onChange={(event) => setNotifications({...notifications, emailPayments: event.currentTarget.checked})}
                    />
                    <Switch
                      label="Overdue Reminders"
                      description="Send email reminders for overdue invoices"
                      checked={notifications.emailOverdue}
                      onChange={(event) => setNotifications({...notifications, emailOverdue: event.currentTarget.checked})}
                    />
                    <Switch
                      label="Marketing Emails"
                      description="Receive updates about new features and promotions"
                      checked={notifications.marketingEmails}
                      onChange={(event) => setNotifications({...notifications, marketingEmails: event.currentTarget.checked})}
                    />
                  </div>
                </div>

                <Divider />

                <div>
                  <h3 className="text-lg font-semibold mb-4">System Notifications</h3>
                  <div className="space-y-4">
                    <Switch
                      label="Push Notifications"
                      description="Show browser notifications for important events"
                      checked={notifications.pushNotifications}
                      onChange={(event) => setNotifications({...notifications, pushNotifications: event.currentTarget.checked})}
                    />
                    <Switch
                      label="System Alerts"
                      description="Show alerts for system maintenance and updates"
                      checked={notifications.systemAlerts}
                      onChange={(event) => setNotifications({...notifications, systemAlerts: event.currentTarget.checked})}
                    />
                  </div>
                </div>

                <Divider />

                <div>
                  <h3 className="text-lg font-semibold mb-4">Email Settings</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <TextInput
                      label="From Email Address"
                      placeholder="noreply@ilovalue.com"
                      variant="filled"
                      defaultValue="noreply@ilovalue.com"
                    />
                    <TextInput
                      label="From Name"
                      placeholder="Ledger.ke Accounting"
                      variant="filled"
                      defaultValue="Ledger.ke Accounting"
                    />
                    <TextInput
                      label="Reply-To Email"
                      placeholder="support@ilovalue.com"
                      variant="filled"
                      defaultValue="support@ilovalue.com"
                    />
                    <Select
                      label="Email Provider"
                      placeholder="Select email provider"
                      variant="filled"
                      data={[
                        { value: "smtp", label: "SMTP Server" },
                        { value: "sendgrid", label: "SendGrid" },
                        { value: "mailgun", label: "Mailgun" },
                        { value: "ses", label: "Amazon SES" }
                      ]}
                      defaultValue="smtp"
                    />
                  </div>
                </div>
              </div>
            </Tabs.Panel>

            {/* Security Settings */}
            <Tabs.Panel value="security" pt="md">
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Password Policy</h3>
                  <div className="space-y-4">
                    <Switch
                      label="Require Strong Passwords"
                      description="Passwords must contain uppercase, lowercase, numbers, and special characters"
                      defaultChecked={true}
                    />
                    <NumberInput
                      label="Minimum Password Length"
                      placeholder="8"
                      variant="filled"
                      min={6}
                      max={50}
                      defaultValue={8}
                    />
                    <NumberInput
                      label="Password Expiry (Days)"
                      placeholder="90"
                      variant="filled"
                      min={0}
                      defaultValue={90}
                      description="Set to 0 to disable password expiry"
                    />
                  </div>
                </div>

                <Divider />

                <div>
                  <h3 className="text-lg font-semibold mb-4">Two-Factor Authentication</h3>
                  <div className="space-y-4">
                    <Switch
                      label="Enable 2FA for All Users"
                      description="Require two-factor authentication for all user accounts"
                      defaultChecked={false}
                    />
                    <Switch
                      label="Enable 2FA for Administrators"
                      description="Require two-factor authentication for administrator accounts"
                      defaultChecked={true}
                    />
                  </div>
                </div>

                <Divider />

                <div>
                  <h3 className="text-lg font-semibold mb-4">Session Management</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <NumberInput
                      label="Session Timeout (Minutes)"
                      placeholder="30"
                      variant="filled"
                      min={5}
                      max={480}
                      defaultValue={30}
                    />
                    <Switch
                      label="Auto Logout Inactive Users"
                      description="Automatically log out users after session timeout"
                      defaultChecked={true}
                    />
                  </div>
                </div>

                <Divider />

                <div>
                  <h3 className="text-lg font-semibold mb-4">Access Control</h3>
                  <div className="space-y-4">
                    <Switch
                      label="IP Restriction"
                      description="Restrict access to specific IP addresses"
                      defaultChecked={false}
                    />
                    <Switch
                      label="Failed Login Protection"
                      description="Lock accounts after multiple failed login attempts"
                      defaultChecked={true}
                    />
                    <NumberInput
                      label="Max Failed Login Attempts"
                      placeholder="5"
                      variant="filled"
                      min={3}
                      max={10}
                      defaultValue={5}
                    />
                  </div>
                </div>
              </div>
            </Tabs.Panel>

            {/* Backup Settings */}
            <Tabs.Panel value="backup" pt="md">
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Automatic Backup</h3>
                  <div className="space-y-4">
                    <Switch
                      label="Enable Automatic Backup"
                      description="Automatically backup your data at scheduled intervals"
                      defaultChecked={true}
                    />
                    <Select
                      label="Backup Frequency"
                      placeholder="Select backup frequency"
                      variant="filled"
                      data={[
                        { value: "daily", label: "Daily" },
                        { value: "weekly", label: "Weekly" },
                        { value: "monthly", label: "Monthly" }
                      ]}
                      defaultValue="daily"
                    />
                    <Select
                      label="Backup Time"
                      placeholder="Select backup time"
                      variant="filled"
                      data={[
                        { value: "02:00", label: "2:00 AM" },
                        { value: "03:00", label: "3:00 AM" },
                        { value: "04:00", label: "4:00 AM" },
                        { value: "05:00", label: "5:00 AM" }
                      ]}
                      defaultValue="03:00"
                    />
                    <NumberInput
                      label="Retention Period (Days)"
                      placeholder="30"
                      variant="filled"
                      min={7}
                      max={365}
                      defaultValue={30}
                      description="How long to keep backup files"
                    />
                  </div>
                </div>

                <Divider />

                <div>
                  <h3 className="text-lg font-semibold mb-4">Manual Backup</h3>
                  <Card padding="lg" className="text-center">
                    <IconDatabase size={48} className="mx-auto text-gray-400 mb-4" />
                    <Text size="lg" weight={500} mb="xs">Create Backup Now</Text>
                    <Text size="sm" color="dimmed" mb="md">
                      Create a manual backup of all your data
                    </Text>
                    <Button color="#a33da1" leftSection={<IconDownload size={16} />}>
                      Start Backup
                    </Button>
                  </Card>
                </div>

                <Divider />

                <div>
                  <h3 className="text-lg font-semibold mb-4">Restore Data</h3>
                  <Card padding="lg" className="text-center">
                    <IconUpload size={48} className="mx-auto text-gray-400 mb-4" />
                    <Text size="lg" weight={500} mb="xs">Restore from Backup</Text>
                    <Text size="sm" color="dimmed" mb="md">
                      Upload and restore data from a backup file
                    </Text>
                    <FileInput
                      placeholder="Select backup file"
                      accept=".sql,.json,.zip"
                      leftSection={<IconUpload size={16} />}
                      variant="filled"
                      className="mb-4"
                    />
                    <Button variant="outline" color="#a33da1" leftSection={<IconUpload size={16} />}>
                      Restore Data
                    </Button>
                  </Card>
                </div>
              </div>
            </Tabs.Panel>
          </Tabs>
        </Paper>
      </div>
    </DashboardLayout>
  );
}
