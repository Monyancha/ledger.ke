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
  bill: string;
  paidAmount: number;
}

export default function VendorStatement({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [dateFrom, setDateFrom] = useState("2024-01-01");
  const [dateTo, setDateTo] = useState("2025-08-31");

  // Mock vendor and company data
  const vendor = {
    name: "Anthony B Renfroe",
    address: "4351 Maple Court",
    city: "Jefferson City",
    state: "Missouri",
    postalCode: "80976",
    country: "United States",
    taxNumber: "+15733533404"
  };

  const company = {
    name: "My Company",
    email: "company@example.com",
    address: "4351 Maple Court",
    city: "Jefferson City",
    state: "Missouri",
    postalCode: "80976",
    country: "United States",
    phone: "+15733533404"
  };

  // Mock transactions
  const transactions: StatementTransaction[] = [
    { date: "Apr 9, 2025", bill: "#BILL000022", paidAmount: 30.00 }
  ];

  const total = {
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
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 text-white p-8 rounded-3xl shadow-2xl print:hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="white"
                leftSection={<IconArrowLeft size={16} />}
                onClick={() => router.back()}
                radius="xl"
                className="text-emerald-600 hover:bg-emerald-50 shadow-lg"
              >
                Back
              </Button>
              <div>
                <h1 className="text-3xl font-bold mb-2">Vendor Statement</h1>
                <div className="flex items-center gap-2 text-emerald-100">
                  <span className="px-2 py-1 bg-white/20 rounded-md">Dashboard</span>
                  <span>›</span>
                  <span className="px-2 py-1 bg-white/20 rounded-md">Vendor</span>
                  <span>›</span>
                  <span className="px-2 py-1 bg-white/30 rounded-md font-medium">Anthony B Renfroe</span>
                  <span>›</span>
                  <span className="px-2 py-1 bg-white/30 rounded-md font-medium">Vendor Statement</span>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                leftSection={<IconPrinter size={16} />}
                variant="white"
                radius="xl"
                className="text-emerald-600 hover:bg-emerald-50 shadow-lg"
                onClick={handlePrint}
              >
                Print
              </Button>
              <Button
                leftSection={<IconDownload size={16} />}
                variant="white"
                radius="xl"
                className="text-emerald-600 hover:bg-emerald-50 shadow-lg"
                onClick={handleDownload}
              >
                Download
              </Button>
            </div>
          </div>
        </div>

        {/* Date Filter */}
        <Paper shadow="lg" p="xl" radius="2xl" className="border-0 bg-gradient-to-br from-orange-50 to-amber-50 print:hidden">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl shadow-lg">
              <IconCalendar size={20} className="text-white" />
            </div>
            <h3 className="font-bold text-gray-900 text-xl">Date Filter</h3>
          </div>
          <div className="flex items-end gap-4">
            <TextInput
              label="From Date"
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              leftSection={<IconCalendar size={16} />}
              variant="filled"
              radius="xl"
              className="flex-1"
              size="md"
            />
            <TextInput
              label="Until Date"
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              leftSection={<IconCalendar size={16} />}
              variant="filled"
              radius="xl"
              className="flex-1"
              size="md"
            />
            <Button
              onClick={applyDateFilter}
              radius="xl"
              size="md"
              className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Apply
            </Button>
          </div>
        </Paper>

        {/* Statement Content */}
        <Paper shadow="lg" p="xl" radius="2xl" className="border-0 bg-gradient-to-br from-slate-50 to-gray-50">
          <div className="bg-white p-8 rounded-2xl shadow-xl">
            {/* Statement Header */}
            <div className="flex justify-between items-start mb-8 pb-6 border-b-2 border-gradient-to-r from-emerald-300 to-teal-300">
              <div className="flex items-center gap-4">
                <div className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">ACCOUNTGO</div>
                <div className="text-sm text-gray-500 font-medium">POWERED BY WORLDGO</div>
              </div>
              <div className="text-right p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl">
                <div className="text-xl font-bold text-gray-900 mb-2">{company.name}</div>
                <div className="text-sm text-gray-600 space-y-1">
                  <div>{company.email}</div>
                  <div>{company.address}</div>
                  <div>{company.city}, {company.state}</div>
                  <div>{company.postalCode}, {company.country}</div>
                  <div className="font-medium">{company.phone}</div>
                </div>
              </div>
            </div>

            {/* Statement Title and Period */}
            <div className="text-center mb-8 py-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">Statement of Account</h2>
              <p className="text-gray-600 font-medium">{dateFrom} to {dateTo}</p>
            </div>

            {/* Vendor Details */}
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div className="p-6 bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl shadow-sm">
                <h3 className="font-bold text-emerald-700 text-lg mb-4">Vendor Details</h3>
                <div className="space-y-2 text-sm">
                  <p className="font-medium text-gray-900">{vendor.name}</p>
                  <p className="text-gray-700">{vendor.address}</p>
                  <p className="text-gray-700">{vendor.city}, {vendor.state} {vendor.postalCode}</p>
                  <p className="text-gray-700">{vendor.country}</p>
                  <p className="text-gray-600">Tax Number : {vendor.taxNumber}</p>
                </div>
              </div>
              <div className="p-6 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl shadow-sm">
                <h3 className="font-bold text-teal-700 text-lg mb-4">Shipped To</h3>
                <div className="space-y-2 text-sm">
                  <p className="font-medium text-gray-900">{vendor.name}</p>
                  <p className="text-gray-700">{vendor.address}</p>
                  <p className="text-gray-700">{vendor.city}, {vendor.state} {vendor.postalCode}</p>
                  <p className="text-gray-700">{vendor.country}</p>
                  <p className="text-gray-600">Tax Number : {vendor.taxNumber}</p>
                </div>
              </div>
            </div>

            {/* Transactions Table */}
            <div className="mb-8 bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white p-4">
                <h3 className="font-bold text-lg">Transaction History</h3>
              </div>
              <Table striped highlightOnHover className="bg-white">
                <Table.Thead className="bg-gradient-to-r from-emerald-100 to-teal-100">
                  <Table.Tr>
                    <Table.Th className="font-bold text-emerald-700">DATE</Table.Th>
                    <Table.Th className="font-bold text-emerald-700">BILL</Table.Th>
                    <Table.Th className="text-right font-bold text-emerald-700">PAID AMOUNT</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {transactions.map((transaction, index) => (
                    <Table.Tr key={index} className="hover:bg-emerald-50 transition-colors duration-200">
                      <Table.Td className="text-gray-700 font-medium">{transaction.date}</Table.Td>
                      <Table.Td className="font-semibold text-gray-900">{transaction.bill}</Table.Td>
                      <Table.Td className="text-right font-mono font-bold text-gray-900">{formatCurrency(transaction.paidAmount)}</Table.Td>
                    </Table.Tr>
                  ))}
                  <Table.Tr className="bg-gradient-to-r from-emerald-100 to-teal-100">
                    <Table.Td colSpan={2} className="font-bold text-emerald-700">TOTAL :</Table.Td>
                    <Table.Td className="text-right font-mono font-bold text-emerald-700">{formatCurrency(total.paidAmount)}</Table.Td>
                  </Table.Tr>
                </Table.Tbody>
              </Table>
            </div>

            {/* Footer */}
            <div className="text-center text-xs text-gray-500 mt-8 pt-4 border-t">
              © 2025 AccountGo Saas
            </div>
          </div>
        </Paper>

        {/* Print Actions */}
        <div className="flex gap-2 print:hidden">
          <Button
            leftSection={<IconPrinter size={16} />}
            onClick={handlePrint}
            color="#a33da1"
            variant="filled"
            radius="md"
            className="flex-1"
          >
            Print Statement
          </Button>
          <Button
            leftSection={<IconDownload size={16} />}
            onClick={handleDownload}
            color="#10b981"
            variant="filled"
            radius="md"
            className="flex-1"
          >
            Download PDF
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
