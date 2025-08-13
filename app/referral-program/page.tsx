"use client"

import { useState } from "react"
import { 
  Paper, 
  Button, 
  TextInput, 
  Select, 
  Table, 
  Badge, 
  ActionIcon,
  Drawer,
  Grid,
  Group,
  Stack,
  Divider,
  Switch,
  Text,
  Textarea,
  NumberInput,
  Progress,
  Avatar
} from "@mantine/core"
import { 
  IconPlus, 
  IconSearch, 
  IconEdit, 
  IconTrash,
  IconUsers,
  IconGift,
  IconTrendingUp,
  IconCopy,
  IconShare,
  IconMail,
  IconExternalLink,
  IconCheck,
  IconCurrencyDollar
} from "@tabler/icons-react"
import { useDisclosure } from "@mantine/hooks"
import DashboardLayout from "@/components/layout/dashboard-layout"

export default function ReferralProgramPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [referralModalOpened, { open: openReferralModal, close: closeReferralModal }] = useDisclosure(false)
  const [selectedReferral, setSelectedReferral] = useState<any>(null)

  // Sample referrals data
  const [referrals, setReferrals] = useState([
    {
      id: 1,
      referrerName: "John Smith",
      referrerEmail: "john.smith@email.com",
      refereeName: "Alice Johnson",
      refereeEmail: "alice.johnson@email.com",
      status: "Active",
      signupDate: "2024-01-15",
      commission: 250.00,
      tier: "Bronze",
      totalReferrals: 3,
      paidCommission: 750.00
    },
    {
      id: 2,
      referrerName: "Sarah Davis",
      referrerEmail: "sarah.davis@email.com",
      refereeName: "Mike Wilson",
      refereeEmail: "mike.wilson@email.com",
      status: "Pending",
      signupDate: "2024-01-20",
      commission: 250.00,
      tier: "Silver",
      totalReferrals: 8,
      paidCommission: 2000.00
    },
    {
      id: 3,
      referrerName: "David Brown",
      referrerEmail: "david.brown@email.com",
      refereeName: "Emma Taylor",
      refereeEmail: "emma.taylor@email.com",
      status: "Completed",
      signupDate: "2024-01-10",
      commission: 250.00,
      tier: "Gold",
      totalReferrals: 15,
      paidCommission: 3750.00
    },
    {
      id: 4,
      referrerName: "Lisa Anderson",
      referrerEmail: "lisa.anderson@email.com",
      refereeName: "Tom Garcia",
      refereeEmail: "tom.garcia@email.com",
      status: "Rejected",
      signupDate: "2024-01-25",
      commission: 0,
      tier: "Bronze",
      totalReferrals: 1,
      paidCommission: 0
    },
    {
      id: 5,
      referrerName: "Mark Thompson",
      referrerEmail: "mark.thompson@email.com",
      refereeName: "Jennifer Lee",
      refereeEmail: "jennifer.lee@email.com",
      status: "Active",
      signupDate: "2024-01-30",
      commission: 250.00,
      tier: "Silver",
      totalReferrals: 6,
      paidCommission: 1500.00
    }
  ])

  // Filter referrals based on search and status
  const filteredReferrals = referrals.filter(referral => {
    const matchesSearch = searchTerm === "" || 
      referral.referrerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      referral.refereeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      referral.referrerEmail.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "" || referral.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const handleCreateReferral = () => {
    setSelectedReferral(null)
    openReferralModal()
  }

  const handleEditReferral = (referral) => {
    setSelectedReferral(referral)
    openReferralModal()
  }

  const handleDeleteReferral = (referralId) => {
    setReferrals(prev => prev.filter(referral => referral.id !== referralId))
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "Active": return "green"
      case "Pending": return "yellow"
      case "Completed": return "blue"
      case "Rejected": return "red"
      default: return "gray"
    }
  }

  const getTierColor = (tier) => {
    switch (tier) {
      case "Bronze": return "orange"
      case "Silver": return "gray" 
      case "Gold": return "yellow"
      case "Platinum": return "violet"
      default: return "blue"
    }
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const copyReferralLink = () => {
    const referralLink = "https://app.company.com/signup?ref=USER123"
    navigator.clipboard.writeText(referralLink)
    // You could add a notification here
  }

  const totalCommissions = referrals.reduce((sum, ref) => sum + ref.commission, 0)
  const paidCommissions = referrals.reduce((sum, ref) => sum + ref.paidCommission, 0)
  const activeReferrals = referrals.filter(ref => ref.status === "Active").length

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Referral Program</h1>
            <p className="text-gray-600">Manage referral campaigns and track commissions</p>
          </div>
          <Group>
            <Button 
              leftSection={<IconShare size={16} />}
              variant="outline"
              color="#a33da1"
              onClick={copyReferralLink}
            >
              Copy Referral Link
            </Button>
            <Button 
              leftSection={<IconPlus size={16} />}
              onClick={handleCreateReferral}
              color="#a33da1"
            >
              Add Referral
            </Button>
          </Group>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-900">Total Referrals</p>
                <p className="text-2xl font-bold text-blue-700">{referrals.length}</p>
              </div>
              <IconUsers className="text-blue-600" size={32} />
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Active Referrals</p>
                <p className="text-2xl font-bold text-green-700">{activeReferrals}</p>
              </div>
              <IconCheck className="text-green-600" size={32} />
            </div>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-900">Total Commissions</p>
                <p className="text-2xl font-bold text-purple-700">{formatCurrency(totalCommissions)}</p>
              </div>
              <IconCurrencyDollar className="text-purple-600" size={32} />
            </div>
          </div>
          <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500" style={{ borderRadius: '10px' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-900">Paid Commissions</p>
                <p className="text-2xl font-bold text-orange-700">{formatCurrency(paidCommissions)}</p>
              </div>
              <IconGift className="text-orange-600" size={32} />
            </div>
          </div>
        </div>

        {/* Referral Program Settings */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold">Program Settings</h2>
            <Button size="sm" variant="light" color="#a33da1">
              Edit Settings
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <IconGift className="mx-auto mb-2 text-blue-600" size={32} />
              <Text weight={500}>Commission Rate</Text>
              <Text size="xl" weight={700} color="blue">$250</Text>
              <Text size="sm" color="dimmed">Per successful referral</Text>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <IconTrendingUp className="mx-auto mb-2 text-green-600" size={32} />
              <Text weight={500}>Bonus Threshold</Text>
              <Text size="xl" weight={700} color="green">10 Referrals</Text>
              <Text size="sm" color="dimmed">For tier upgrade</Text>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <IconUsers className="mx-auto mb-2 text-purple-600" size={32} />
              <Text weight={500}>Active Period</Text>
              <Text size="xl" weight={700} color="purple">90 Days</Text>
              <Text size="sm" color="dimmed">Referral validity</Text>
            </div>
          </div>
        </Paper>

        {/* Main Content */}
        <Paper shadow="sm" p="md" style={{ borderRadius: '10px' }}>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <TextInput
              placeholder="Search referrals..."
              leftSection={<IconSearch size={16} />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
              variant="filled"
            />
            <Select
              placeholder="Filter by status"
              value={statusFilter}
              onChange={(value) => setStatusFilter(value || "")}
              data={[
                { value: "", label: "All Status" },
                { value: "Active", label: "Active" },
                { value: "Pending", label: "Pending" },
                { value: "Completed", label: "Completed" },
                { value: "Rejected", label: "Rejected" }
              ]}
              className="sm:w-48"
              variant="filled"
            />
          </div>

          {/* Referrals Table */}
          <Table striped highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Referrer</Table.Th>
                <Table.Th>Referee</Table.Th>
                <Table.Th>Signup Date</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Tier</Table.Th>
                <Table.Th>Commission</Table.Th>
                <Table.Th>Total Earned</Table.Th>
                <Table.Th>Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filteredReferrals.map((referral) => (
                <Table.Tr key={referral.id}>
                  <Table.Td>
                    <div className="flex items-center gap-2">
                      <Avatar size="sm" name={referral.referrerName} color="blue" />
                      <div>
                        <Text fw={500} size="sm">{referral.referrerName}</Text>
                        <Text size="xs" color="dimmed">{referral.referrerEmail}</Text>
                      </div>
                    </div>
                  </Table.Td>
                  <Table.Td>
                    <div>
                      <Text fw={500} size="sm">{referral.refereeName}</Text>
                      <Text size="xs" color="dimmed">{referral.refereeEmail}</Text>
                    </div>
                  </Table.Td>
                  <Table.Td>
                    <TextInput 
                      type="date" 
                      variant="filled" 
                      value={referral.signupDate}
                      readOnly
                      size="xs"
                    />
                  </Table.Td>
                  <Table.Td>
                    <Badge color={getStatusColor(referral.status)} variant="light">
                      {referral.status}
                    </Badge>
                  </Table.Td>
                  <Table.Td>
                    <Badge color={getTierColor(referral.tier)} variant="light">
                      {referral.tier}
                    </Badge>
                  </Table.Td>
                  <Table.Td>{formatCurrency(referral.commission)}</Table.Td>
                  <Table.Td>
                    <div>
                      <Text fw={500}>{formatCurrency(referral.paidCommission)}</Text>
                      <Text size="xs" color="dimmed">{referral.totalReferrals} referrals</Text>
                    </div>
                  </Table.Td>
                  <Table.Td>
                    <Group gap="xs">
                      <ActionIcon 
                        variant="light" 
                        color="orange"
                        onClick={() => handleEditReferral(referral)}
                      >
                        <IconEdit size={16} />
                      </ActionIcon>
                      <ActionIcon 
                        variant="light" 
                        color="blue"
                      >
                        <IconMail size={16} />
                      </ActionIcon>
                      <ActionIcon 
                        variant="light" 
                        color="red"
                        onClick={() => handleDeleteReferral(referral.id)}
                      >
                        <IconTrash size={16} />
                      </ActionIcon>
                    </Group>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Paper>

        {/* Create/Edit Referral Drawer */}
        <Drawer
          opened={referralModalOpened}
          onClose={closeReferralModal}
          title={selectedReferral ? "Edit Referral" : "Add Referral"}
          position="right"
          size="lg"
        >
          <Stack gap="md">
            <Grid>
              <Grid.Col span={6}>
                <TextInput
                  label="Referrer Name"
                  placeholder="Enter referrer name"
                  required
                  defaultValue={selectedReferral?.referrerName || ""}
                  variant="filled"
                />
              </Grid.Col>
              <Grid.Col span={6}>
                <TextInput
                  label="Referrer Email"
                  placeholder="Enter referrer email"
                  type="email"
                  required
                  defaultValue={selectedReferral?.referrerEmail || ""}
                  variant="filled"
                />
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={6}>
                <TextInput
                  label="Referee Name"
                  placeholder="Enter referee name"
                  required
                  defaultValue={selectedReferral?.refereeName || ""}
                  variant="filled"
                />
              </Grid.Col>
              <Grid.Col span={6}>
                <TextInput
                  label="Referee Email"
                  placeholder="Enter referee email"
                  type="email"
                  required
                  defaultValue={selectedReferral?.refereeEmail || ""}
                  variant="filled"
                />
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={4}>
                <TextInput
                  label="Signup Date"
                  type="date"
                  variant="filled"
                  defaultValue={selectedReferral?.signupDate || ""}
                  required
                />
              </Grid.Col>
              <Grid.Col span={4}>
                <Select
                  label="Status"
                  data={[
                    { value: "Active", label: "Active" },
                    { value: "Pending", label: "Pending" },
                    { value: "Completed", label: "Completed" },
                    { value: "Rejected", label: "Rejected" }
                  ]}
                  defaultValue={selectedReferral?.status || "Pending"}
                  required
                  variant="filled"
                />
              </Grid.Col>
              <Grid.Col span={4}>
                <Select
                  label="Tier"
                  data={[
                    { value: "Bronze", label: "Bronze" },
                    { value: "Silver", label: "Silver" },
                    { value: "Gold", label: "Gold" },
                    { value: "Platinum", label: "Platinum" }
                  ]}
                  defaultValue={selectedReferral?.tier || "Bronze"}
                  required
                  variant="filled"
                />
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={6}>
                <NumberInput
                  label="Commission Amount"
                  placeholder="0.00"
                  decimalScale={2}
                  prefix="$"
                  defaultValue={selectedReferral?.commission || 250}
                  variant="filled"
                />
              </Grid.Col>
              <Grid.Col span={6}>
                <NumberInput
                  label="Total Paid Commission"
                  placeholder="0.00"
                  decimalScale={2}
                  prefix="$"
                  defaultValue={selectedReferral?.paidCommission || 0}
                  variant="filled"
                />
              </Grid.Col>
            </Grid>

            <Divider />

            <Group justify="flex-end">
              <Button variant="outline" color="#ff6900" onClick={closeReferralModal}>
                Cancel
              </Button>
              <Button color="#a33da1">
                {selectedReferral ? "Update Referral" : "Create Referral"}
              </Button>
            </Group>
          </Stack>
        </Drawer>
      </div>
    </DashboardLayout>
  )
}
