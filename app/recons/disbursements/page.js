"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import StatCard from "@/components/ui/stat-card"
import ChartWrapper from "@/components/charts/chart-wrapper"
import DateFilter from "@/components/ui/date-filter"
import Pagination from "@/components/layout/pagination"
import { useState } from "react"
import { Button } from "@mantine/core";
import { IconCircleCheck } from "@tabler/icons-react";


const loanData = [
  {
    id: 1,
    loan_id: "14001",
    customer: "Enock Monyancha",
    email: "enocmonyancha@gmail.com",
    phone: "+254712345678",
    amount: 5000,
    due: "2025-07-10",
    balance: 0,
    defaultRate: "3.5%",
    loanCount: 25,
    totalValue: 567000,
    partner: "Achievo",
    department: "RSD",
    interest: "12%",
    product: "Salary Advance",
    duration: "6 months",
  },
  {
    id: 2,
    loan_id: "14001",
    customer: "Enock Monyancha",
    email: "enocmonyancha@gmail.com",
    phone: "+254712345678",
    amount: 5000,
    due: "2025-07-10",
    balance: 0,
    defaultRate: "3.5%",
    loanCount: 25,
    totalValue: 567000,
    partner: "Achievo",
    department: "RSD",
    interest: "12%",
    product: "Salary Advance",
    duration: "6 months",
  },
  {
    id: 3,
    loan_id: "14001",
    customer: "Enock Monyancha",
    email: "enocmonyancha@gmail.com",
    phone: "+254712345678",
    amount: 5000,
    due: "2025-07-10",
    balance: 0,
    defaultRate: "3.5%",
    loanCount: 25,
    totalValue: 567000,
    partner: "Achievo",
    department: "RSD",
    interest: "12%",
    product: "Salary Advance",
    duration: "6 months",
  },
  {
    id: 4,
    loan_id: "14001",
    customer: "Enock Monyancha",
    email: "enocmonyancha@gmail.com",
    phone: "+254712345678",
    amount: 5000,
    due: "2025-07-10",
    balance: 0,
    defaultRate: "3.5%",
    loanCount: 25,
    totalValue: 567000,
    partner: "Achievo",
    department: "RSD",
    interest: "12%",
    product: "Salary Advance",
    duration: "6 months",
  },
  {
    id: 1,
    loan_id: "14001",
    customer: "Enock Monyancha",
    email: "enocmonyancha@gmail.com",
    phone: "+254712345678",
    amount: 5000,
    due: "2025-07-10",
    balance: 0,
    defaultRate: "3.5%",
    loanCount: 25,
    totalValue: 567000,
    partner: "Achievo",
    department: "RSD",
    interest: "12%",
    product: "Salary Advance",
    duration: "6 months",
  },
  {
    id: 5,
    loan_id: "14001",
    customer: "Enock Monyancha",
    email: "enocmonyancha@gmail.com",
    phone: "+254712345678",
    amount: 5000,
    due: "2025-07-10",
    balance: 0,
    defaultRate: "3.5%",
    loanCount: 25,
    totalValue: 567000,
    partner: "Achievo",
    department: "RSD",
    interest: "12%",
    product: "Salary Advance",
    duration: "6 months",
  },
  {
    id: 6,
    loan_id: "14001",
    customer: "Enock Monyancha",
    email: "enocmonyancha@gmail.com",
    phone: "+254712345678",
    amount: 5000,
    due: "2025-07-10",
    balance: 0,
    defaultRate: "3.5%",
    loanCount: 25,
    totalValue: 567000,
    partner: "Achievo",
    department: "RSD",
    interest: "12%",
    product: "Salary Advance",
    duration: "6 months",
  },
  // Add more loan objects...
];


export default function DisbursementReconsPage() {
  // Disbursement analytics data

    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
  
    const paginatedData = loanData.slice(
      (page - 1) * pageSize,
      page * pageSize
    );
  
    const pageCount = Math.ceil(loanData.length / pageSize);

    const handlePageSizeChange = (newPageSize) => {
      setPageSize(newPageSize);
      setPage(1); // Reset to first page when page size changes
    };
  
  
 
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        {/* <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Disbursement Analytics</h1>
            <p className="text-gray-600 mt-1">Comprehensive loan disbursement tracking and analysis</p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-3">
            <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Export Report
            </button>
            <button className="gradient-bg text-white px-6 py-2 rounded-xl font-medium hover:opacity-90 transition-opacity">
              New Disbursement
            </button>
          </div>
        </div> */}

        <DateFilter className="w-full" />

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Disbursed"
            value="KES 52.3M"
            change="+16.8% from last month"
            changeType="positive"
            color="orange"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            }
          />
          <StatCard
            title="Success Rate"
            value="97.8%"
            change="+1.2% from last month"
            changeType="positive"
            color="green"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
          />
          <StatCard
            title="Avg Processing Time"
            value="2.3 Hours"
            change="-15% from last month"
            changeType="positive"
            color="blue"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
          />
          <StatCard
            title="Pending Amount"
            value="KES 3.2M"
            change="-8.5% from last month"
            changeType="positive"
            color="purple"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
          />
        </div>



        {/* Table  */}

    <div className="grid grid-cols-1 lg:grid-cols-1 bg-white rounded-xl shadow-md  p-4 ">
      <div class="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-900">Disbursements</h3>
        
        <Button leftSection={<IconCircleCheck size={18} />} size="xs" radius="md" variant="filled" color="#a33da1">Bulk Reconcile</Button>
      </div>

      <div className="overflow-x-auto scrollbar-hide touch-auto">
      <table className=" w-full text-sm text-left text-gray-700">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500 border-b">
          <tr>
            {/* Loan ID */}
            <th className="px-4 py-2">#ID</th>
            <th className="px-4 py-2">Customer</th>
            {/* <th className="px-4 py-2">Email</th> */}
            <th className="px-4 py-2">Phone</th>
            <th className="px-4 py-2">Amount</th>
            {/* <th className="px-4 py-2">Due</th> */}
            {/* <th className="px-4 py-2">Balance</th>
            <th className="px-4 py-2">Default Rate</th>
            <th className="px-4 py-2"># Loans</th>
            <th className="px-4 py-2">Total Value</th> */}
            <th className="px-4 py-2">Partner</th>
            <th className="px-4 py-2">Department</th>
            {/* <th className="px-4 py-2">Interest</th> */}
            <th className="px-4 py-2">Product</th>
            {/* <th className="px-4 py-2">Duration</th> */}
            <th className="px-4 text-right py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((loan) => (
            <tr key={loan.id} className="border-b roundex-xl hover:bg-gray-50">
              <td className="px-4 py-2 font-medium">{loan.loan_id}</td>
              <td className="px-4 py-2 font-medium">{loan.customer}</td>
              {/* <td className="px-4 py-2">{loan.email}</td> */}
              <td className="px-4 py-2">{loan.phone}</td>
              <td className="px-4 py-2">KES {loan.amount.toLocaleString()}</td>
              {/* <td className="px-4 py-2">{loan.due}</td> */}
              {/* <td className="px-4 py-2">KES {loan.balance.toLocaleString()}</td>
              <td className="px-4 py-2">{loan.defaultRate}</td>
              <td className="px-4 py-2">{loan.loanCount}</td>
              <td className="px-4 py-2">KES {loan.totalValue.toLocaleString()}</td> */}
              <td className="px-4 py-2">{loan.partner}</td>
              <td className="px-4 py-2">{loan.department}</td>
              {/* <td className="px-4 py-2">{loan.interest}</td> */}
              <td className="px-4 py-2">{loan.product}</td>
              {/* <td className="px-4 py-2">{loan.duration}</td> */}
              <td className="px-4 py-2 text-right">
                <div className="flex justify-end items-center gap-2">
                  <Button size="xs" radius="md" variant="filled" color="green">Reconcile</Button>
                  <Button size="xs" radius="md" variant="filled" color="red">Reject</Button>
                  <Button size="xs" radius="md" variant="filled" color="blue">Details</Button>
                </div>
              </td>

            </tr>
          ))}
        </tbody>
      </table>

      
    </div>

    {/* Pagination */}
    <Pagination
      currentPage={page}
      totalPages={pageCount}
      onPageChange={setPage}
      pageSize={pageSize}
      onPageSizeChange={handlePageSizeChange}
      totalItems={loanData.length}
    />

        </div>
      


      </div>
    </DashboardLayout>
  )
}
