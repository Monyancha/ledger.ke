"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { Button, TextInput, Paper, Table, Divider } from "@mantine/core";
import { 
  IconDownload,
  IconPrinter,
  IconCalendar,
  IconArrowLeft
} from "@tabler/icons-react";
import { useState, use } from "react";
import { useRouter } from "next/navigation";

interface StatementTransaction {
  date: string;
  invoice: string;
  paymentType: string;
  invoiceTotal: number;
  paidAmount: number;
}

export default function CustomerStatement({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [dateFrom, setDateFrom] = useState("2025-01-01");
  const [dateTo, setDateTo] = useState("2025-08-31");

  // Mock customer and company data
  const customer = {
    name: "Aaron Clark",
    address: "198, Bombay Talkers Compal, Himanchalural Road, Malad (west)",
    city: "Mumbai",
    state: "Maharashtra", 
    postalCode: "400064",
    country: "India",
    taxNumber: "02228856140"
  };

  const company = {
    name: "Globex Corporation",
    email: "info@globex.com",
    address: "198, Bombay Talkers Compal, Himanchalural Road, Malad (west)",
    city: "Mumbai",
    state: "Maharashtra",
    postalCode: "400064", 
    country: "India",
    phone: "02228856140"
  };

  const accountSummary = {
    invoicedAmount: 1367.14,
    amountPaid: 110.00,
    balanceDue: 1257.14
  };

  // Mock transactions
  const transactions: StatementTransaction[] = [
    { date: "Apr 7, 2025", invoice: "#INV000274", paymentType: "Manually", invoiceTotal: 103.95, paidAmount: 20.00 },
    { date: "Apr 8, 2025", invoice: "#INV000277", paymentType: "Stripe", invoiceTotal: 593.94, paidAmount: 20.00 },
    { date: "Apr 8, 2025", invoice: "#INV000278", paymentType: "Stripe", invoiceTotal: 404.25, paidAmount: 20.00 },
    { date: "Apr 8, 2025", invoice: "#INV000279", paymentType: "Manually", invoiceTotal: 165.00, paidAmount: 50.00 }
  ];

  const total = {
    invoiceTotal: transactions.reduce((sum, t) => sum + t.invoiceTotal, 0),
    paidAmount: transactions.reduce((sum, t) => sum + t.paidAmount, 0)
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // Download PDF logic
    console.log("Downloading statement...");
  };

  const applyDateFilter = () => {
    // Apply date filter logic
    console.log(`Applying filter from ${dateFrom} to ${dateTo}`);
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
        {/* Header */}
        <div className="bg-white rounded-3xl shadow-2xl border border-blue-100 p-8 mb-8 print:hidden relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-100 to-transparent rounded-full transform translate-x-32 -translate-y-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-purple-100 to-transparent rounded-full transform -translate-x-24 translate-y-24"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <Button
                  variant="subtle"
                  leftSection={<IconArrowLeft size={18} />}
                  onClick={() => router.back()}
                  className="bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 hover:from-blue-100 hover:to-indigo-100 border border-blue-200 rounded-xl font-semibold"
                  size="lg"
                >
                  Back to Customer
                </Button>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Customer Statement
                  </h1>
                  <div className="flex items-center gap-2 text-lg text-gray-600 mt-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg font-medium">Dashboard</span>
                    <span className="text-purple-400">›</span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg font-medium">Customer</span>
                    <span className="text-purple-400">›</span>
                    <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-lg font-medium">Aaron Clark</span>
                    <span className="text-purple-400">›</span>
                    <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-medium">Statement</span>
                  </div>
                </div>
              </div>
              <Button
                leftSection={<IconDownload size={18} />}
                className="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl font-semibold"
                size="lg"
              >
                Download PDF
              </Button>
            </div>

            {/* Date Filter */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-100">
              <div className="flex items-end gap-4">
                <div className="flex-1">
                  <label className="text-sm font-semibold text-blue-700 mb-2 block">From Date</label>
                  <TextInput
                    type="date"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                    leftSection={<IconCalendar size={18} className="text-blue-500" />}
                    className="rounded-xl border-blue-200 focus:border-blue-400 bg-white"
                    size="lg"
                  />
                </div>
                <div className="flex-1">
                  <label className="text-sm font-semibold text-blue-700 mb-2 block">Until Date</label>
                  <TextInput
                    type="date"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                    leftSection={<IconCalendar size={18} className="text-blue-500" />}
                    className="rounded-xl border-blue-200 focus:border-blue-400 bg-white"
                    size="lg"
                  />
                </div>
                <Button
                  onClick={applyDateFilter}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl font-semibold"
                  size="lg"
                >
                  Apply Filter
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Statement Content */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
          {/* Statement Header */}
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-8 text-white">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-3xl font-bold">ACCOUNTGO</div>
                  <div className="text-sm bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">POWERED BY WORLDGO</div>
                </div>
                <div className="space-y-1 text-blue-100">
                  <p className="text-xl font-semibold text-white">{company.name}</p>
                  <p>{company.email}</p>
                  <p>{company.address}</p>
                  <p>{company.city}, {company.state}</p>
                  <p>{company.postalCode}, {company.country}</p>
                  <p>{company.phone}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
                  <h3 className="text-2xl font-bold mb-4">CUSTOMER STATEMENT</h3>
                  <div className="space-y-2 text-right">
                    <p><span className="font-semibold">Statement Date:</span> {new Date().toLocaleDateString()}</p>
                    <p><span className="font-semibold">Period:</span> {dateFrom} to {dateTo}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Statement Body */}
          <div className="p-8">
            {/* Customer Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                <h3 className="font-bold text-blue-800 mb-4 text-lg flex items-center gap-2">
                  <div className="p-2 bg-blue-500 rounded-lg">
                    <IconArrowLeft size={16} className="text-white transform rotate-180" />
                  </div>
                  Billed To
                </h3>
                <div className="space-y-2 text-gray-700">
                  <p className="font-semibold text-gray-900">{customer.name}</p>
                  <p>{customer.address}</p>
                  <p>{customer.city}, {customer.state}</p>
                  <p>{customer.postalCode}, {customer.country}</p>
                  <p className="text-sm text-blue-600 font-medium">Tax Number: {customer.taxNumber}</p>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-6 border border-emerald-100">
                <h3 className="font-bold text-emerald-800 mb-4 text-lg flex items-center gap-2">
                  <div className="p-2 bg-emerald-500 rounded-lg">
                    <IconDownload size={16} className="text-white" />
                  </div>
                  Account Summary
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-white rounded-xl shadow-sm">
                    <span className="text-gray-600">Total Invoiced:</span>
                    <span className="font-bold text-gray-900">{formatCurrency(accountSummary.invoicedAmount)}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white rounded-xl shadow-sm">
                    <span className="text-gray-600">Amount Paid:</span>
                    <span className="font-bold text-emerald-600">{formatCurrency(accountSummary.amountPaid)}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl shadow-lg">
                    <span className="font-semibold">Balance Due:</span>
                    <span className="font-bold text-xl">{formatCurrency(accountSummary.balanceDue)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Transactions Table */}
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-6 border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-6 text-xl flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg">
                  <IconDownload size={20} className="text-white" />
                </div>
                Transaction Details
              </h3>
              <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                <Table className="bg-transparent">
                  <Table.Thead className="bg-gradient-to-r from-blue-500 to-purple-500">
                    <Table.Tr>
                      <Table.Th className="text-white font-bold py-4 px-6">DATE</Table.Th>
                      <Table.Th className="text-white font-bold py-4 px-6">INVOICE</Table.Th>
                      <Table.Th className="text-white font-bold py-4 px-6">PAYMENT TYPE</Table.Th>
                      <Table.Th className="text-white font-bold py-4 px-6 text-right">INVOICE TOTAL</Table.Th>
                      <Table.Th className="text-white font-bold py-4 px-6 text-right">PAID AMOUNT</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {transactions.map((transaction, index) => (
                      <Table.Tr key={index} className={`hover:bg-blue-50 transition-colors duration-200 ${index % 2 === 0 ? 'bg-white' : 'bg-blue-25'}`}>
                        <Table.Td className="py-4 px-6 font-medium text-gray-700">{transaction.date}</Table.Td>
                        <Table.Td className="py-4 px-6 font-bold text-blue-600">{transaction.invoice}</Table.Td>
                        <Table.Td className="py-4 px-6">
                          <div className="px-3 py-1 bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 rounded-full text-sm font-semibold">
                            {transaction.paymentType}
                          </div>
                        </Table.Td>
                        <Table.Td className="py-4 px-6 text-right font-bold text-gray-900">{formatCurrency(transaction.invoiceTotal)}</Table.Td>
                        <Table.Td className="py-4 px-6 text-right font-bold text-emerald-600">{formatCurrency(transaction.paidAmount)}</Table.Td>
                      </Table.Tr>
                    ))}
                    <Table.Tr className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                      <Table.Td colSpan={3} className="py-4 px-6 font-bold text-lg">TOTAL</Table.Td>
                      <Table.Td className="py-4 px-6 text-right font-bold text-lg">{formatCurrency(total.invoiceTotal)}</Table.Td>
                      <Table.Td className="py-4 px-6 text-right font-bold text-lg">{formatCurrency(total.paidAmount)}</Table.Td>
                    </Table.Tr>
                  </Table.Tbody>
                </Table>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center text-gray-500 mt-8 pt-6 border-t border-gray-200">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-bold text-lg">
                © 2025 AccountGo Saas - Professional Financial Management
              </div>
              <p className="text-sm mt-2">This statement was generated on {new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        {/* Print Actions */}
        <div className="flex gap-4 print:hidden max-w-4xl mx-auto mt-6">
          <Button
            leftSection={<IconPrinter size={18} />}
            onClick={handlePrint}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl font-semibold flex-1"
            size="lg"
          >
            Print Statement
          </Button>
          <Button
            leftSection={<IconDownload size={18} />}
            onClick={handleDownload}
            className="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl font-semibold flex-1"
            size="lg"
          >
            Download PDF
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
