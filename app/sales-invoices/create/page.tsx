"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { 
  Button, 
  TextInput, 
  Paper, 
  Select, 
  Textarea, 
  NumberInput, 
  Checkbox, 
  Modal,
  Table,
  ActionIcon,
  Group,
  Stack,
  Grid,
  Divider,
  Badge
} from "@mantine/core";
import { 
  IconPlus,
  IconTrash,
  IconArrowLeft,
  IconEye,
  IconDownload,
  IconDeviceFloppy,
  IconCalendar,
  IconUsers,
  IconPackage,
  IconReceipt
} from "@tabler/icons-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDisclosure } from "@mantine/hooks";

interface InvoiceItem {
  id: string;
  productService: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
  taxRate: number;
}

interface Customer {
  value: string;
  label: string;
}

interface Product {
  value: string;
  label: string;
  rate: number;
}

export default function CreateInvoice() {
  const router = useRouter();
  const [previewOpened, { open: openPreview, close: closePreview }] = useDisclosure(false);
  const [customerModalOpened, { open: openCustomerModal, close: closeCustomerModal }] = useDisclosure(false);
  const [productModalOpened, { open: openProductModal, close: closeProductModal }] = useDisclosure(false);

  // Form state
  const [formData, setFormData] = useState({
    customer: '',
    invoiceNumber: 'INV-2025-001',
    orderNumber: '',
    invoiceDate: '2025-08-02',
    dueDate: '2025-09-01',
    currency: 'USD',
    discount: 0,
    shipping: 0,
    adjustment: 0,
    notes: '',
    terms: '',
    isRecurring: false,
    recurringPeriod: 'monthly',
    recurringEndDate: ''
  });

  const [items, setItems] = useState<InvoiceItem[]>([
    {
      id: '1',
      productService: '',
      description: '',
      quantity: 1,
      rate: 0,
      amount: 0,
      taxRate: 10
    }
  ]);

  // Sample data
  const customers: Customer[] = [
    { value: 'medisure', label: 'MEDISURE HEALTH CAR' },
    { value: 'customer2', label: 'Another Customer' },
    { value: 'customer3', label: 'Third Customer' }
  ];

  const products: Product[] = [
    { value: 'agency_fee', label: 'AGENCY FEE', rate: 2500.00 },
    { value: 'os_charges', label: 'OS CHARGES', rate: 2500.00 },
    { value: 'consultation', label: 'Consultation Service', rate: 150.00 }
  ];

  const currencies = [
    { value: 'USD', label: 'USD - US Dollar' },
    { value: 'EUR', label: 'EUR - Euro' },
    { value: 'GBP', label: 'GBP - British Pound' },
    { value: 'KES', label: 'KES - Kenyan Shilling' }
  ];

  const recurringPeriods = [
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'quarterly', label: 'Quarterly' },
    { value: 'yearly', label: 'Yearly' }
  ];

  // Calculations
  const calculateItemAmount = (quantity: number, rate: number) => quantity * rate;
  const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
  const totalTax = items.reduce((sum, item) => sum + (item.amount * item.taxRate / 100), 0);
  const total = subtotal + totalTax + formData.shipping - formData.discount + formData.adjustment;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: formData.currency,
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const handleItemChange = (index: number, field: keyof InvoiceItem, value: any) => {
    const updatedItems = [...items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    
    if (field === 'quantity' || field === 'rate') {
      updatedItems[index].amount = calculateItemAmount(
        updatedItems[index].quantity, 
        updatedItems[index].rate
      );
    }
    
    setItems(updatedItems);
  };

  const addItem = () => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      productService: '',
      description: '',
      quantity: 1,
      rate: 0,
      amount: 0,
      taxRate: 10
    };
    setItems([...items, newItem]);
  };

  const removeItem = (index: number) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  const handleProductSelect = (index: number, productValue: string) => {
    const product = products.find(p => p.value === productValue);
    if (product) {
      handleItemChange(index, 'productService', productValue);
      handleItemChange(index, 'rate', product.rate);
    }
  };

  const handleSave = () => {
    console.log('Saving invoice...', { formData, items });
    // Save logic here
  };

  const handleDownload = () => {
    console.log('Downloading invoice...');
    // Download logic here
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-500 to-green-500 p-8 rounded-3xl shadow-2xl border-0 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 to-green-600/20"></div>
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Button
                variant="white"
                leftSection={<IconArrowLeft size={16} />}
                onClick={() => router.back()}
                radius="xl"
                className="text-emerald-600 hover:bg-emerald-50 shadow-lg hover:shadow-xl transition-all duration-200"
              >
                Back
              </Button>
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">
                  Create Invoice
                </h1>
                <div className="flex items-center gap-2 text-emerald-100">
                  <span className="px-3 py-1 bg-white/20 rounded-lg shadow-sm">Dashboard</span>
                  <span>›</span>
                  <span className="px-3 py-1 bg-white/20 rounded-lg shadow-sm">Sales Invoices</span>
                  <span>›</span>
                  <span className="px-3 py-1 bg-white/30 rounded-lg font-medium">Create Invoice</span>
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <Button
                leftSection={<IconEye size={16} />}
                variant="white"
                radius="xl"
                size="md"
                className="text-emerald-600 hover:bg-emerald-50 shadow-lg hover:shadow-xl transition-all duration-200"
                onClick={openPreview}
              >
                Preview
              </Button>
              <Button
                leftSection={<IconDeviceFloppy size={16} />}
                variant="white"
                radius="xl"
                size="md"
                className="text-emerald-600 hover:bg-emerald-50 shadow-lg hover:shadow-xl transition-all duration-200"
                onClick={handleSave}
              >
                Save Invoice
              </Button>
            </div>
          </div>
        </div>

        {/* Invoice Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Customer & Invoice Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Customer Selection */}
            <Paper shadow="2xl" p="2xl" radius="3xl" className="border-0 bg-gradient-to-br from-purple-50 to-indigo-50 hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl shadow-xl">
                  <IconUsers size={24} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-2xl">Customer Information</h3>
              </div>
              <div className="space-y-6">
                <Select
                  label="Customer"
                  placeholder="Select or create customer"
                  data={customers}
                  value={formData.customer}
                  onChange={(value) => setFormData({ ...formData, customer: value || '' })}
                  searchable
                  creatable
                  getCreateLabel={(query) => `+ Create customer "${query}"`}
                  onCreate={(query) => {
                    const item = { value: query.toLowerCase().replace(/\s+/g, '_'), label: query };
                    customers.push(item);
                    setFormData({ ...formData, customer: item.value });
                    return item;
                  }}
                  size="lg"
                  radius="xl"
                  className="text-lg"
                />
                <Button
                  variant="outline"
                  size="md"
                  radius="xl"
                  leftSection={<IconPlus size={16} />}
                  className="border-purple-200 text-purple-600 hover:bg-purple-50 shadow-md hover:shadow-lg transition-all duration-200"
                  onClick={openCustomerModal}
                >
                  New Customer
                </Button>
              </div>
            </Paper>

            {/* Invoice Details */}
            <Paper shadow="2xl" p="2xl" radius="3xl" className="border-0 bg-gradient-to-br from-blue-50 to-cyan-50 hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl shadow-xl">
                  <IconReceipt size={24} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-2xl">Invoice Details</h3>
              </div>
              <Grid>
                <Grid.Col span={6}>
                  <TextInput
                    label="Invoice Number"
                    value={formData.invoiceNumber}
                    onChange={(e) => setFormData({ ...formData, invoiceNumber: e.target.value })}
                    size="lg"
                    radius="xl"
                    className="font-medium"
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="P.O/S.O Number"
                    value={formData.orderNumber}
                    onChange={(e) => setFormData({ ...formData, orderNumber: e.target.value })}
                    size="lg"
                    radius="xl"
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Invoice Date"
                    type="date"
                    value={formData.invoiceDate}
                    onChange={(e) => setFormData({ ...formData, invoiceDate: e.target.value })}
                    leftSection={<IconCalendar size={18} className="text-blue-500" />}
                    size="lg"
                    radius="xl"
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Due Date"
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    leftSection={<IconCalendar size={18} className="text-blue-500" />}
                    size="lg"
                    radius="xl"
                  />
                </Grid.Col>
                <Grid.Col span={12}>
                  <Select
                    label="Currency"
                    data={currencies}
                    value={formData.currency}
                    onChange={(value) => setFormData({ ...formData, currency: value || 'USD' })}
                    size="lg"
                    radius="xl"
                  />
                </Grid.Col>
              </Grid>
            </Paper>

            {/* Invoice Items */}
            <Paper shadow="2xl" p="2xl" radius="3xl" className="border-0 bg-gradient-to-br from-rose-50 to-pink-50 hover:shadow-3xl transition-all duration-300">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-gradient-to-r from-rose-500 to-pink-500 rounded-2xl shadow-xl">
                    <IconPackage size={24} className="text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-2xl">Invoice Items</h3>
                </div>
                <Button
                  leftSection={<IconPlus size={18} />}
                  onClick={addItem}
                  size="lg"
                  radius="xl"
                  className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:-translate-y-1"
                >
                  Add Item
                </Button>
              </div>

              <div className="space-y-6">
                {items.map((item, index) => (
                  <div key={item.id} className="p-8 bg-white rounded-3xl shadow-xl border border-rose-100 hover:shadow-2xl transition-all duration-300">
                    <Grid>
                      <Grid.Col span={12}>
                        <div className="flex items-center gap-4 mb-6">
                          <Select
                            label="Product/Service"
                            placeholder="Select or create product"
                            data={products.map(p => ({ value: p.value, label: p.label }))}
                            value={item.productService}
                            onChange={(value) => value && handleProductSelect(index, value)}
                            searchable
                            creatable
                            getCreateLabel={(query) => `+ Create product "${query}"`}
                            onCreate={(query) => {
                              const newProduct = { 
                                value: query.toLowerCase().replace(/\s+/g, '_'), 
                                label: query,
                                rate: 0 
                              };
                              products.push(newProduct);
                              handleItemChange(index, 'productService', newProduct.value);
                              return { value: newProduct.value, label: newProduct.label };
                            }}
                            size="lg"
                            radius="xl"
                            className="flex-1"
                          />
                          {items.length > 1 && (
                            <ActionIcon
                              color="red"
                              size="xl"
                              radius="xl"
                              variant="light"
                              onClick={() => removeItem(index)}
                              className="mt-8 hover:scale-110 transition-transform duration-200 shadow-md hover:shadow-lg"
                            >
                              <IconTrash size={20} />
                            </ActionIcon>
                          )}
                        </div>
                      </Grid.Col>
                      <Grid.Col span={12}>
                        <Textarea
                          label="Description"
                          value={item.description}
                          onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                          size="lg"
                          radius="xl"
                          minRows={3}
                        />
                      </Grid.Col>
                      <Grid.Col span={3}>
                        <NumberInput
                          label="Quantity"
                          value={item.quantity}
                          onChange={(value) => handleItemChange(index, 'quantity', value || 0)}
                          min={0}
                          size="lg"
                          radius="xl"
                        />
                      </Grid.Col>
                      <Grid.Col span={3}>
                        <NumberInput
                          label="Rate"
                          value={item.rate}
                          onChange={(value) => handleItemChange(index, 'rate', value || 0)}
                          min={0}
                          decimalScale={2}
                          fixedDecimalScale
                          prefix="$"
                          size="lg"
                          radius="xl"
                        />
                      </Grid.Col>
                      <Grid.Col span={3}>
                        <NumberInput
                          label="Tax (%)"
                          value={item.taxRate}
                          onChange={(value) => handleItemChange(index, 'taxRate', value || 0)}
                          min={0}
                          max={100}
                          size="lg"
                          radius="xl"
                        />
                      </Grid.Col>
                      <Grid.Col span={3}>
                        <TextInput
                          label="Amount"
                          value={formatCurrency(item.amount)}
                          readOnly
                          size="lg"
                          radius="xl"
                          className="bg-gradient-to-r from-gray-50 to-gray-100 font-bold"
                        />
                      </Grid.Col>
                    </Grid>
                  </div>
                ))}
              </div>
            </Paper>
          </div>

          {/* Right Column - Summary & Settings */}
          <div className="space-y-8">
            {/* Invoice Summary */}
            <Paper shadow="2xl" p="2xl" radius="3xl" className="border-0 bg-gradient-to-br from-amber-50 to-orange-50 hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl shadow-xl">
                  <IconReceipt size={24} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-2xl">Invoice Summary</h3>
              </div>
              <div className="space-y-6">
                <div className="p-6 bg-white rounded-2xl border border-amber-100 shadow-lg space-y-4">
                  <div className="flex justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl">
                    <span className="text-gray-600 font-medium">Subtotal:</span>
                    <span className="font-bold text-lg">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl">
                    <span className="text-gray-600 font-medium">Tax:</span>
                    <span className="font-bold text-lg">{formatCurrency(totalTax)}</span>
                  </div>
                  <NumberInput
                    label="Discount"
                    value={formData.discount}
                    onChange={(value) => setFormData({ ...formData, discount: value || 0 })}
                    prefix="$"
                    size="lg"
                    radius="xl"
                  />
                  <NumberInput
                    label="Shipping"
                    value={formData.shipping}
                    onChange={(value) => setFormData({ ...formData, shipping: value || 0 })}
                    prefix="$"
                    size="lg"
                    radius="xl"
                  />
                  <NumberInput
                    label="Adjustment"
                    value={formData.adjustment}
                    onChange={(value) => setFormData({ ...formData, adjustment: value || 0 })}
                    prefix="$"
                    size="lg"
                    radius="xl"
                  />
                  <Divider className="my-6 border-amber-200" />
                  <div className="p-6 bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl shadow-md">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-xl text-gray-900">Total:</span>
                      <span className="font-bold text-2xl text-amber-700">{formatCurrency(total)}</span>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <Button
                    variant="outline"
                    leftSection={<IconEye size={20} />}
                    size="lg"
                    radius="xl"
                    className="border-amber-200 text-amber-600 hover:bg-amber-50 shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1"
                    onClick={openPreview}
                  >
                    Preview
                  </Button>
                  <Button
                    leftSection={<IconDeviceFloppy size={20} />}
                    size="lg"
                    radius="xl"
                    className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:-translate-y-1"
                    onClick={handleSave}
                  >
                    Save
                  </Button>
                </div>
              </div>
            </Paper>

            {/* Recurring Settings */}
            <Paper shadow="2xl" p="2xl" radius="3xl" className="border-0 bg-gradient-to-br from-teal-50 to-emerald-50 hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-2xl shadow-xl">
                  <IconCalendar size={24} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-2xl">Recurring Settings</h3>
              </div>
              <div className="space-y-6">
                <div className="p-6 bg-white rounded-2xl border border-teal-100 shadow-lg">
                  <Checkbox
                    label="Make this invoice recurring"
                    checked={formData.isRecurring}
                    onChange={(e) => setFormData({ ...formData, isRecurring: e.currentTarget.checked })}
                    size="lg"
                    className="font-medium text-gray-700"
                  />
                </div>
                {formData.isRecurring && (
                  <div className="space-y-6 animate-in slide-in-from-top-4 duration-300">
                    <Select
                      label="Recurring Period"
                      data={recurringPeriods}
                      value={formData.recurringPeriod}
                      onChange={(value) => setFormData({ ...formData, recurringPeriod: value || 'monthly' })}
                      size="lg"
                      radius="xl"
                    />
                    <TextInput
                      label="End Date (Optional)"
                      type="date"
                      value={formData.recurringEndDate}
                      onChange={(e) => setFormData({ ...formData, recurringEndDate: e.target.value })}
                      leftSection={<IconCalendar size={18} className="text-teal-500" />}
                      size="lg"
                      radius="xl"
                      description="When should the recurring stop?"
                    />
                  </div>
                )}
              </div>
            </Paper>

            {/* Additional Information */}
            <Paper shadow="2xl" p="2xl" radius="3xl" className="border-0 bg-gradient-to-br from-violet-50 to-purple-50 hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-gradient-to-r from-violet-500 to-purple-500 rounded-2xl shadow-xl">
                  <IconReceipt size={24} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-2xl">Additional Information</h3>
              </div>
              <div className="space-y-6">
                <Textarea
                  label="Notes"
                  placeholder="Any additional notes..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  size="lg"
                  radius="xl"
                  minRows={4}
                />
                <Textarea
                  label="Terms & Conditions"
                  placeholder="Payment terms and conditions..."
                  value={formData.terms}
                  onChange={(e) => setFormData({ ...formData, terms: e.target.value })}
                  size="lg"
                  radius="xl"
                  minRows={4}
                />
              </div>
            </Paper>
          </div>
        </div>

        {/* Preview Modal */}
        <Modal 
          opened={previewOpened} 
          onClose={closePreview} 
          title="" 
          size="xl" 
          radius="3xl"
          className="print:shadow-none"
          overlayProps={{ backgroundOpacity: 0.5, blur: 4 }}
        >
          <div className="bg-white">
            {/* Invoice Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8 rounded-2xl mb-8 shadow-xl">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-4xl font-bold mb-3">INVOICE</h1>
                  <p className="text-blue-100 text-lg">#{formData.invoiceNumber}</p>
                </div>
                <div className="text-right">
                  <h2 className="text-2xl font-bold mb-3">My Company</h2>
                  <div className="text-blue-100 space-y-1">
                    <p>company@example.com</p>
                    <p>123 Business Street</p>
                    <p>Business City, BC 12345</p>
                    <p>+1 (555) 123-4567</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Invoice Details */}
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Bill To:</h3>
                <div className="space-y-1 text-sm">
                  <p className="font-medium">{customers.find(c => c.value === formData.customer)?.label || 'Customer Name'}</p>
                  <p>Customer Address</p>
                  <p>City, State ZIP</p>
                  <p>Country</p>
                </div>
              </div>
              <div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="font-medium">Invoice Date:</span>
                    <span>{formData.invoiceDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Due Date:</span>
                    <span>{formData.dueDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Currency:</span>
                    <span>{formData.currency}</span>
                  </div>
                  {formData.orderNumber && (
                    <div className="flex justify-between">
                      <span className="font-medium">P.O/S.O Number:</span>
                      <span>{formData.orderNumber}</span>
                    </div>
                  )}
                  {formData.isRecurring && (
                    <div className="flex justify-between">
                      <span className="font-medium">Recurring:</span>
                      <Badge color="blue" variant="light">{formData.recurringPeriod}</Badge>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Items Table */}
            <div className="mb-8">
              <Table striped>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Product/Service</Table.Th>
                    <Table.Th>Description</Table.Th>
                    <Table.Th className="text-center">Qty</Table.Th>
                    <Table.Th className="text-right">Rate</Table.Th>
                    <Table.Th className="text-right">Tax</Table.Th>
                    <Table.Th className="text-right">Amount</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {items.map((item, index) => (
                    <Table.Tr key={index}>
                      <Table.Td className="font-medium">
                        {products.find(p => p.value === item.productService)?.label || item.productService}
                      </Table.Td>
                      <Table.Td className="text-sm">{item.description}</Table.Td>
                      <Table.Td className="text-center">{item.quantity}</Table.Td>
                      <Table.Td className="text-right">{formatCurrency(item.rate)}</Table.Td>
                      <Table.Td className="text-right">{item.taxRate}%</Table.Td>
                      <Table.Td className="text-right font-medium">{formatCurrency(item.amount)}</Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </div>

            {/* Invoice Summary */}
            <div className="flex justify-end">
              <div className="w-80 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax:</span>
                  <span>{formatCurrency(totalTax)}</span>
                </div>
                {formData.discount > 0 && (
                  <div className="flex justify-between">
                    <span>Discount:</span>
                    <span>-{formatCurrency(formData.discount)}</span>
                  </div>
                )}
                {formData.shipping > 0 && (
                  <div className="flex justify-between">
                    <span>Shipping:</span>
                    <span>{formatCurrency(formData.shipping)}</span>
                  </div>
                )}
                {formData.adjustment !== 0 && (
                  <div className="flex justify-between">
                    <span>Adjustment:</span>
                    <span>{formData.adjustment > 0 ? '+' : ''}{formatCurrency(formData.adjustment)}</span>
                  </div>
                )}
                <Divider />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total:</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>
            </div>

            {/* Notes and Terms */}
            {(formData.notes || formData.terms) && (
              <div className="mt-8 space-y-4">
                {formData.notes && (
                  <div>
                    <h4 className="font-semibold mb-2">Notes:</h4>
                    <p className="text-sm text-gray-600">{formData.notes}</p>
                  </div>
                )}
                {formData.terms && (
                  <div>
                    <h4 className="font-semibold mb-2">Terms & Conditions:</h4>
                    <p className="text-sm text-gray-600">{formData.terms}</p>
                  </div>
                )}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 mt-8 print:hidden">
              <Button
                leftSection={<IconDownload size={16} />}
                variant="outline"
                radius="xl"
                onClick={handleDownload}
              >
                Download PDF
              </Button>
              <Button
                leftSection={<IconDeviceFloppy size={16} />}
                className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white"
                radius="xl"
                onClick={() => {
                  handleSave();
                  closePreview();
                }}
              >
                Save Invoice
              </Button>
            </div>
          </div>
        </Modal>

        {/* Quick Customer Creation Modal */}
        <Modal 
          opened={customerModalOpened} 
          onClose={closeCustomerModal} 
          title=""
          size="lg" 
          radius="3xl"
          overlayProps={{ backgroundOpacity: 0.5, blur: 4 }}
        >
          <div className="p-6">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl shadow-xl">
                <IconUsers size={24} className="text-white" />
              </div>
              <h2 className="font-bold text-gray-900 text-2xl">Create New Customer</h2>
            </div>
            
            <div className="space-y-6">
              <TextInput 
                label="Customer Name" 
                placeholder="Enter customer name" 
                size="lg" 
                radius="xl"
                className="font-medium"
              />
              <div className="grid grid-cols-2 gap-4">
                <TextInput 
                  label="Email" 
                  placeholder="customer@email.com" 
                  size="lg" 
                  radius="xl" 
                />
                <TextInput 
                  label="Phone" 
                  placeholder="+1 (555) 123-4567" 
                  size="lg" 
                  radius="xl" 
                />
              </div>
              <TextInput 
                label="Company" 
                placeholder="Company name" 
                size="lg" 
                radius="xl" 
              />
              <Textarea 
                label="Address" 
                placeholder="Full address" 
                size="lg" 
                radius="xl" 
                minRows={3} 
              />
              <div className="flex justify-end gap-4 pt-6">
                <Button 
                  variant="outline" 
                  onClick={closeCustomerModal} 
                  size="lg"
                  radius="xl"
                  className="border-purple-200 text-purple-600 hover:bg-purple-50"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={closeCustomerModal} 
                  size="lg"
                  radius="xl"
                  className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white shadow-xl hover:shadow-2xl transition-all duration-200"
                >
                  Create Customer
                </Button>
              </div>
            </div>
          </div>
        </Modal>

        {/* Quick Product Creation Modal */}
        <Modal 
          opened={productModalOpened} 
          onClose={closeProductModal} 
          title=""
          size="lg" 
          radius="3xl"
          overlayProps={{ backgroundOpacity: 0.5, blur: 4 }}
        >
          <div className="p-6">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 bg-gradient-to-r from-rose-500 to-pink-500 rounded-2xl shadow-xl">
                <IconPackage size={24} className="text-white" />
              </div>
              <h2 className="font-bold text-gray-900 text-2xl">Create New Product/Service</h2>
            </div>
            
            <div className="space-y-6">
              <TextInput 
                label="Product/Service Name" 
                placeholder="Enter name" 
                size="lg" 
                radius="xl"
                className="font-medium"
              />
              <Textarea 
                label="Description" 
                placeholder="Product description" 
                size="lg" 
                radius="xl" 
                minRows={3} 
              />
              <div className="grid grid-cols-2 gap-4">
                <NumberInput 
                  label="Rate" 
                  placeholder="0.00" 
                  prefix="$" 
                  size="lg" 
                  radius="xl"
                  decimalScale={2}
                  fixedDecimalScale
                />
                <NumberInput 
                  label="Tax Rate (%)" 
                  placeholder="10" 
                  suffix="%" 
                  size="lg" 
                  radius="xl"
                  max={100}
                  min={0}
                />
              </div>
              <div className="flex justify-end gap-4 pt-6">
                <Button 
                  variant="outline" 
                  onClick={closeProductModal} 
                  size="lg"
                  radius="xl"
                  className="border-rose-200 text-rose-600 hover:bg-rose-50"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={closeProductModal} 
                  size="lg"
                  radius="xl"
                  className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white shadow-xl hover:shadow-2xl transition-all duration-200"
                >
                  Create Product
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      </div>
    </DashboardLayout>
  );
}
