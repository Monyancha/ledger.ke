"use client";

import React from "react";
import DashboardLayout from "@/components/layout/dashboard-layout";
import { 
  Button, 
  Tabs, 
  Paper,
  TextInput,
  Select,
  Textarea,
  Switch,
  NumberInput,
  Grid,
  Divider,
  Group,
  Text,
  ColorPicker,
  FileInput,
  PasswordInput
} from "@mantine/core";
import { 
  IconSettings,
  IconBuildingStore,
  IconCurrencyDollar,
  IconCalendar,
  IconMail,
  IconPhone,
  IconMapPin,
  IconUpload,
  IconColorPicker,
  IconDeviceFloppy
} from "@tabler/icons-react";
import { useState } from "react";

export default function CompanySettingsPage() {
  const [activeTab, setActiveTab] = useState("general");
  const [companyLogo, setCompanyLogo] = useState<File | null>(null);

  // Sample company settings data
  const [settings, setSettings] = useState({
    // General Information
    companyName: "Ledger.ke Limited",
    tradingName: "Ledger.ke",
    registrationNumber: "C.123456",
    taxNumber: "A123456789P",
    website: "https://www.ilovalue.com",
    industry: "Financial Services",
    
    // Contact Information
    email: "info@ilovalue.com",
    phone: "+254 700 123 456",
    alternativePhone: "+254 701 234 567",
    
    // Address
    street: "123 Business Street",
    city: "Nairobi",
    state: "Nairobi County",
    postalCode: "00100",
    country: "Kenya",
    
    // Financial Settings
    baseCurrency: "KES",
    taxRate: 16,
    financialYearStart: "January",
    
    // System Settings
    dateFormat: "DD/MM/YYYY",
    timeFormat: "24",
    timezone: "Africa/Nairobi",
    language: "English",
    
    // Notification Settings
    emailNotifications: true,
    smsNotifications: false,
    systemAlerts: true,
    reportReminders: true,
    
    // Security Settings
    twoFactorAuth: false,
    sessionTimeout: 60,
    passwordExpiry: 90,
    
    // Branding
    primaryColor: "#a33da1",
    secondaryColor: "#6b46c1",
    accentColor: "#f59e0b"
  });

  const handleSettingChange = (field: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    console.log("Saving settings:", settings);
    // Here you would typically save to backend
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Company Settings</h1>
            <p className="text-gray-600 mt-1">Configure your company information and system preferences</p>
          </div>
          <Button 
            leftSection={<IconDeviceFloppy size={16} />}
            color="#a33da1"
            onClick={handleSave}
          >
            Save Changes
          </Button>
        </div>

        {/* Settings Tabs */}
        <Paper shadow="sm" style={{ borderRadius: '10px' }}>
          <Tabs value={activeTab} onChange={(value) => setActiveTab(value || "general")} color="#a33da1">
            <Tabs.List>
              <Tabs.Tab value="general" leftSection={<IconBuildingStore size={16} />}>
                General
              </Tabs.Tab>
              <Tabs.Tab value="financial" leftSection={<IconCurrencyDollar size={16} />}>
                Financial
              </Tabs.Tab>
              <Tabs.Tab value="system" leftSection={<IconSettings size={16} />}>
                System
              </Tabs.Tab>
              <Tabs.Tab value="notifications" leftSection={<IconMail size={16} />}>
                Notifications
              </Tabs.Tab>
              <Tabs.Tab value="security" leftSection={<IconSettings size={16} />}>
                Security
              </Tabs.Tab>
              <Tabs.Tab value="branding" leftSection={<IconColorPicker size={16} />}>
                Branding
              </Tabs.Tab>
            </Tabs.List>

            {/* General Information Tab */}
            <Tabs.Panel value="general" pt="md">
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Company Information</h3>
                  <Grid>
                    <Grid.Col span={6}>
                      <TextInput
                        label="Company Name"
                        value={settings.companyName}
                        onChange={(e) => handleSettingChange('companyName', e.target.value)}
                        variant="filled"
                        required
                      />
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <TextInput
                        label="Trading Name"
                        value={settings.tradingName}
                        onChange={(e) => handleSettingChange('tradingName', e.target.value)}
                        variant="filled"
                      />
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <TextInput
                        label="Registration Number"
                        value={settings.registrationNumber}
                        onChange={(e) => handleSettingChange('registrationNumber', e.target.value)}
                        variant="filled"
                        required
                      />
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <TextInput
                        label="Tax Number"
                        value={settings.taxNumber}
                        onChange={(e) => handleSettingChange('taxNumber', e.target.value)}
                        variant="filled"
                        required
                      />
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <TextInput
                        label="Website"
                        value={settings.website}
                        onChange={(e) => handleSettingChange('website', e.target.value)}
                        variant="filled"
                      />
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <Select
                        label="Industry"
                        value={settings.industry}
                        onChange={(value) => handleSettingChange('industry', value)}
                        variant="filled"
                        data={[
                          { value: "Financial Services", label: "Financial Services" },
                          { value: "Technology", label: "Technology" },
                          { value: "Manufacturing", label: "Manufacturing" },
                          { value: "Retail", label: "Retail" },
                          { value: "Healthcare", label: "Healthcare" },
                          { value: "Education", label: "Education" },
                          { value: "Other", label: "Other" }
                        ]}
                      />
                    </Grid.Col>
                  </Grid>
                </div>

                <Divider />

                <div>
                  <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
                  <Grid>
                    <Grid.Col span={6}>
                      <TextInput
                        label="Email Address"
                        value={settings.email}
                        onChange={(e) => handleSettingChange('email', e.target.value)}
                        variant="filled"
                        leftSection={<IconMail size={16} />}
                        required
                      />
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <TextInput
                        label="Phone Number"
                        value={settings.phone}
                        onChange={(e) => handleSettingChange('phone', e.target.value)}
                        variant="filled"
                        leftSection={<IconPhone size={16} />}
                        required
                      />
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <TextInput
                        label="Alternative Phone"
                        value={settings.alternativePhone}
                        onChange={(e) => handleSettingChange('alternativePhone', e.target.value)}
                        variant="filled"
                        leftSection={<IconPhone size={16} />}
                      />
                    </Grid.Col>
                  </Grid>
                </div>

                <Divider />

                <div>
                  <h3 className="text-lg font-semibold mb-4">Business Address</h3>
                  <Grid>
                    <Grid.Col span={12}>
                      <TextInput
                        label="Street Address"
                        value={settings.street}
                        onChange={(e) => handleSettingChange('street', e.target.value)}
                        variant="filled"
                        leftSection={<IconMapPin size={16} />}
                        required
                      />
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <TextInput
                        label="City"
                        value={settings.city}
                        onChange={(e) => handleSettingChange('city', e.target.value)}
                        variant="filled"
                        required
                      />
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <TextInput
                        label="State/County"
                        value={settings.state}
                        onChange={(e) => handleSettingChange('state', e.target.value)}
                        variant="filled"
                        required
                      />
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <TextInput
                        label="Postal Code"
                        value={settings.postalCode}
                        onChange={(e) => handleSettingChange('postalCode', e.target.value)}
                        variant="filled"
                        required
                      />
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <Select
                        label="Country"
                        value={settings.country}
                        onChange={(value) => handleSettingChange('country', value)}
                        variant="filled"
                        data={[
                          { value: "Kenya", label: "Kenya" },
                          { value: "Uganda", label: "Uganda" },
                          { value: "Tanzania", label: "Tanzania" },
                          { value: "Rwanda", label: "Rwanda" },
                          { value: "Other", label: "Other" }
                        ]}
                        required
                      />
                    </Grid.Col>
                  </Grid>
                </div>
              </div>
            </Tabs.Panel>

            {/* Financial Settings Tab */}
            <Tabs.Panel value="financial" pt="md">
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Financial Configuration</h3>
                  <Grid>
                    <Grid.Col span={6}>
                      <Select
                        label="Base Currency"
                        value={settings.baseCurrency}
                        onChange={(value) => handleSettingChange('baseCurrency', value)}
                        variant="filled"
                        data={[
                          { value: "KES", label: "KES - Kenyan Shilling" },
                          { value: "USD", label: "USD - US Dollar" },
                          { value: "EUR", label: "EUR - Euro" },
                          { value: "GBP", label: "GBP - British Pound" }
                        ]}
                        required
                      />
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <NumberInput
                        label="Default Tax Rate (%)"
                        value={settings.taxRate}
                        onChange={(value) => handleSettingChange('taxRate', value)}
                        variant="filled"
                        min={0}
                        max={100}
                        decimalScale={2}
                        required
                      />
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <Select
                        label="Financial Year Start"
                        value={settings.financialYearStart}
                        onChange={(value) => handleSettingChange('financialYearStart', value)}
                        variant="filled"
                        data={[
                          { value: "January", label: "January" },
                          { value: "April", label: "April" },
                          { value: "July", label: "July" },
                          { value: "October", label: "October" }
                        ]}
                        required
                      />
                    </Grid.Col>
                  </Grid>
                </div>
              </div>
            </Tabs.Panel>

            {/* System Settings Tab */}
            <Tabs.Panel value="system" pt="md">
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">System Preferences</h3>
                  <Grid>
                    <Grid.Col span={6}>
                      <Select
                        label="Date Format"
                        value={settings.dateFormat}
                        onChange={(value) => handleSettingChange('dateFormat', value)}
                        variant="filled"
                        data={[
                          { value: "DD/MM/YYYY", label: "DD/MM/YYYY" },
                          { value: "MM/DD/YYYY", label: "MM/DD/YYYY" },
                          { value: "YYYY-MM-DD", label: "YYYY-MM-DD" }
                        ]}
                        required
                      />
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <Select
                        label="Time Format"
                        value={settings.timeFormat}
                        onChange={(value) => handleSettingChange('timeFormat', value)}
                        variant="filled"
                        data={[
                          { value: "24", label: "24 Hour" },
                          { value: "12", label: "12 Hour" }
                        ]}
                        required
                      />
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <Select
                        label="Timezone"
                        value={settings.timezone}
                        onChange={(value) => handleSettingChange('timezone', value)}
                        variant="filled"
                        data={[
                          { value: "Africa/Nairobi", label: "Africa/Nairobi (EAT)" },
                          { value: "UTC", label: "UTC" },
                          { value: "America/New_York", label: "America/New_York (EST)" },
                          { value: "Europe/London", label: "Europe/London (GMT)" }
                        ]}
                        required
                      />
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <Select
                        label="Language"
                        value={settings.language}
                        onChange={(value) => handleSettingChange('language', value)}
                        variant="filled"
                        data={[
                          { value: "English", label: "English" },
                          { value: "Swahili", label: "Swahili" },
                          { value: "French", label: "French" }
                        ]}
                        required
                      />
                    </Grid.Col>
                  </Grid>
                </div>
              </div>
            </Tabs.Panel>

            {/* Notifications Tab */}
            <Tabs.Panel value="notifications" pt="md">
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Notification Preferences</h3>
                  <div className="space-y-4">
                    <Switch
                      label="Email Notifications"
                      description="Receive notifications via email"
                      checked={settings.emailNotifications}
                      onChange={(event) => handleSettingChange('emailNotifications', event.currentTarget.checked)}
                      color="#a33da1"
                    />
                    <Switch
                      label="SMS Notifications"
                      description="Receive notifications via SMS"
                      checked={settings.smsNotifications}
                      onChange={(event) => handleSettingChange('smsNotifications', event.currentTarget.checked)}
                      color="#a33da1"
                    />
                    <Switch
                      label="System Alerts"
                      description="Show system alerts and warnings"
                      checked={settings.systemAlerts}
                      onChange={(event) => handleSettingChange('systemAlerts', event.currentTarget.checked)}
                      color="#a33da1"
                    />
                    <Switch
                      label="Report Reminders"
                      description="Receive reminders for scheduled reports"
                      checked={settings.reportReminders}
                      onChange={(event) => handleSettingChange('reportReminders', event.currentTarget.checked)}
                      color="#a33da1"
                    />
                  </div>
                </div>
              </div>
            </Tabs.Panel>

            {/* Security Tab */}
            <Tabs.Panel value="security" pt="md">
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Security Settings</h3>
                  <div className="space-y-4">
                    <Switch
                      label="Two-Factor Authentication"
                      description="Enable two-factor authentication for enhanced security"
                      checked={settings.twoFactorAuth}
                      onChange={(event) => handleSettingChange('twoFactorAuth', event.currentTarget.checked)}
                      color="#a33da1"
                    />
                    <Grid>
                      <Grid.Col span={6}>
                        <NumberInput
                          label="Session Timeout (minutes)"
                          value={settings.sessionTimeout}
                          onChange={(value) => handleSettingChange('sessionTimeout', value)}
                          variant="filled"
                          min={15}
                          max={480}
                          required
                        />
                      </Grid.Col>
                      <Grid.Col span={6}>
                        <NumberInput
                          label="Password Expiry (days)"
                          value={settings.passwordExpiry}
                          onChange={(value) => handleSettingChange('passwordExpiry', value)}
                          variant="filled"
                          min={30}
                          max={365}
                          required
                        />
                      </Grid.Col>
                    </Grid>
                  </div>
                </div>
              </div>
            </Tabs.Panel>

            {/* Branding Tab */}
            <Tabs.Panel value="branding" pt="md">
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Brand Customization</h3>
                  <div className="space-y-4">
                    <FileInput
                      label="Company Logo"
                      description="Upload your company logo (PNG, JPG, SVG)"
                      placeholder="Choose file"
                      variant="filled"
                      leftSection={<IconUpload size={16} />}
                      accept="image/*"
                      value={companyLogo}
                      onChange={setCompanyLogo}
                    />
                    
                    <Grid>
                      <Grid.Col span={4}>
                        <div>
                          <Text size="sm" fw={500} mb="xs">Primary Color</Text>
                          <ColorPicker
                            value={settings.primaryColor}
                            onChange={(value) => handleSettingChange('primaryColor', value)}
                            format="hex"
                            size="sm"
                          />
                          <TextInput
                            value={settings.primaryColor}
                            onChange={(e) => handleSettingChange('primaryColor', e.target.value)}
                            variant="filled"
                            size="xs"
                            mt="xs"
                          />
                        </div>
                      </Grid.Col>
                      <Grid.Col span={4}>
                        <div>
                          <Text size="sm" fw={500} mb="xs">Secondary Color</Text>
                          <ColorPicker
                            value={settings.secondaryColor}
                            onChange={(value) => handleSettingChange('secondaryColor', value)}
                            format="hex"
                            size="sm"
                          />
                          <TextInput
                            value={settings.secondaryColor}
                            onChange={(e) => handleSettingChange('secondaryColor', e.target.value)}
                            variant="filled"
                            size="xs"
                            mt="xs"
                          />
                        </div>
                      </Grid.Col>
                      <Grid.Col span={4}>
                        <div>
                          <Text size="sm" fw={500} mb="xs">Accent Color</Text>
                          <ColorPicker
                            value={settings.accentColor}
                            onChange={(value) => handleSettingChange('accentColor', value)}
                            format="hex"
                            size="sm"
                          />
                          <TextInput
                            value={settings.accentColor}
                            onChange={(e) => handleSettingChange('accentColor', e.target.value)}
                            variant="filled"
                            size="xs"
                            mt="xs"
                          />
                        </div>
                      </Grid.Col>
                    </Grid>
                  </div>
                </div>
              </div>
            </Tabs.Panel>
          </Tabs>
        </Paper>
      </div>
    </DashboardLayout>
  );
}
