"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { Badge, Button, Select, TextInput, Skeleton } from "@mantine/core";
import { IconBox, IconFileExcel, IconFolderOpen } from "@tabler/icons-react";
import { useEffect, useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { useSession } from "next-auth/react";
import store from "@/store/store";
import { formatNumber, getDateFilterFrom, getDateFilterTo } from "@/lib/shared/data-formatters";
import { getCustomers } from "@/store/reports/reports-slice";
import Pagination from "@/components/layout/pagination";
import { showNotification } from "@mantine/notifications";

export default function CustomersReport() {
  const { data: session, status } = useSession();
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState(getDateFilterFrom());
  const [endDate, setEndDate] = useState(getDateFilterTo());
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [product, setProduct] = useState(null);
  const [partnerName, setPartnerName] = useState(null);
  const [isLoadingExcel, setIsLoadingExcel] = useState(false);
const [channel, setChannel] = useState(null);
const [department, setDepartment] = useState(null);
  const [customerType, setCustomerType] = useState(null);
  const [isApplyingFilters, setIsApplyingFilters] = useState(false);

  const itemStatus = useSelector((state) => state.report.getCustomersStatus);
  const items = useSelector((state) => state.report.getCustomers);

  // Apply filters function
  const applyFilters = async () => {
    setIsApplyingFilters(true);
    const params = { 
      accessToken: session.user.session_id, 
      page, 
      page_size: pageSize,
      filter: searchTerm, 
      product, 
      partnerName: partnerName, 
      customer_type: customerType, 
      department 
    };
    if (startDate) params.startDate = new Date(startDate).toISOString().split('T')[0];
    if (endDate) params.endDate = new Date(endDate).toISOString().split('T')[0];

    await store.dispatch(getCustomers(params));
    setIsApplyingFilters(false);
  };

  // Prepare query params
  useEffect(() => {
    if (!session || status !== "authenticated") return;
    applyFilters();
  }, [session, status, page, pageSize]);

  // Handle page size change
  const handlePageSizeChange = (newPageSize) => {
    setPageSize(newPageSize);
    setPage(1); // Reset to first page when changing page size
  };

  const exportExcel = async () => {
    try {
      setIsLoadingExcel(true);
      const params = new URLSearchParams();
      if (startDate) params.append("start_date", startDate);
      if (endDate) params.append("end_date", endDate);
      params.append("sid", session.user.session_id);
      if (searchTerm) params.append("searchParam", searchTerm);
      if (product) params.append("loan_type", product);
      if (partnerName) params.append("partnerName", partnerName);
      if (channel) params.append("payment_method", channel);
      if (department) params.append("department", department);
      if (customerType) params.append("customer_type", customerType);
      params.append("download", true);

      const urlPath = `/partner_lending.services.reports.customer_insight.customer_report?${params.toString()}`;
      const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);
      if (!response.ok) throw new Error();

      const blob = await response.blob();
      const cd = response.headers.get("content-disposition");
      let filename = "Loan Portfolio.xlsx";
      if (cd) {
        const match = cd.match(/filename[^;=]*=("?)([^";]*)/);
        if (match) filename = match[2].endsWith('.xlsx') ? match[2] : `${match[2]}.xlsx`;
      }

      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();

      showNotification({ title: 'Success', message: 'Download Successful', color: 'green' });
    } catch {
      showNotification({ title: 'Error', message: 'Download failed!', color: 'red' });
    } finally {
      setIsLoadingExcel(false);
    }
  };

  const headers = useMemo(() => [
    'Customer ID', 'Customer Name', 'Phone', 'Email', 'ID Number', 'Payroll', 'Partner', 'Department', 'Customer Type', 'DOB', 'Age', 'Wallet Balance', 'M-Pesa Act.', 'Bank Act.', 'Mpesa No. Match', 'Status'
  ], []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header & Filters */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Customers Report</h1>
              <p className="text-gray-600 mt-1">Comprehensive overview of your customers</p>
            </div>
            <Button color="#a33da1" onClick={exportExcel} loading={isLoadingExcel} leftSection={<IconFileExcel size={18} />} radius="md" variant="filled" className="w-full lg:w-auto mt-2 lg:mt-0">
              Export
            </Button>
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <div>
              <TextInput
                label="Phone No"
                placeholder="Search here..."
                radius="md"
                variant="filled"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <Select
                label="Partner"
                data={[
                  { value: 'Ledger.ke Ltd', label: 'Ledger.ke Ltd' },
                  { value: 'RMS', label: 'RMS' },
                  { value: 'NAIVAS LIMITED', label: 'NAIVAS LIMITED' },
                  { value: 'JOANTO FARM GATE LIMITED', label: 'JOANTO FARM GATE LIMITED' },
                  { value: 'ACHIEVO LIMITED', label: 'ACHIEVO LIMITED' },
                  { value: 'MONVID INSURANCE AGENCY', label: 'MONVID INSURANCE AGENCY' },
                  { value: 'CLEANSHELF SUPERMARKET', label: 'CLEANSHELF SUPERMARKET' },
                  { value: 'Be ENERGY LIMITED', label: 'Be ENERGY LIMITED' },
                  { value: 'MAJID AL FUTTAIM RETAIL', label: 'MAJID AL FUTTAIM RETAIL' },
                  { value: 'PRIME MATTRESS LIMITED', label: 'PRIME MATTRESS LIMITED' },
                  { value: 'Elevate Test', label: 'Elevate Test' },
                  { value: 'WHATHEPOP COMPANY LIMITED', label: 'WHATHEPOP COMPANY LIMITED' },
                  { value: 'Sobetra Kenya', label: 'Sobetra Kenya' },
                ]}
                placeholder="Select Partner"
                radius="md"
                searchable
                variant="filled"
                clearable
                value={partnerName}
                onChange={setPartnerName}

              />
            </div>

            <div>
              <Select
                label="Department"
                data={[
                  { value: 'GOODNIGHT', label: 'GOODNIGHT' },
                { value: 'STORE', label: 'STORE' },
                { value: 'Be ENERGY LIMITED', label: 'Be ENERGY LIMITED' },
                { value: 'NAIVAS', label: 'NAIVAS' },
                { value: 'HYGIENE', label: 'HYGIENE' },
                { value: 'LOSS CONTROL', label: 'LOSS CONTROL' },
                { value: 'RSD', label: 'RSD' },
                { value: 'MONVID INSURANCE AGENCY', label: 'MONVID INSURANCE AGENCY' },
                { value: 'RETAIL', label: 'RETAIL' },
                { value: 'WEST KENYA', label: 'WEST KENYA' },
                { value: 'Ledger.ke Ltd', label: 'Ledger.ke Ltd' },
                { value: 'Admin & Mngt', label: 'Admin & Mngt' },
                { value: 'TIMSALES', label: 'TIMSALES' },
                  
                ]}
                placeholder="Select Department"
                radius="md"
                variant="filled"
                clearable
                searchable
                value={department}
                onChange={setDepartment}

              />
            </div>

            <div>
              <Select
                label="Customer Type"
                data={[
                  { value: 'Partner Employee', label: 'Partner Employee' },
                { value: 'Partner Supplier', label: 'Partner Supplier' },
                
                  
                ]}
                placeholder="Select Customer Type"
                radius="md"
                variant="filled"
                clearable
                searchable
                value={customerType}
                onChange={setCustomerType}

              />
            </div>

            <div className="flex items-end">
              <Button 
                color="#a33da1" 
                onClick={applyFilters} 
                loading={isApplyingFilters} 
                radius="md" 
                variant="filled" 
                className="w-full"
              >
                Apply Filters
              </Button>
            </div>

          </div>
        </div>


        {/* Report Table */}
        <div className="grid grid-cols-1 lg:grid-cols-1 bg-white rounded-xl shadow-md  p-4">
          <div className="overflow-x-auto scrollbar-hide touch-auto">
            <table className="w-full text-sm text-left text-gray-700">
              <thead className="bg-gray-50 text-xs rounded-xl uppercase text-gray-500 border-b">
                <tr>
                  {headers.map((head) => (
                    <th key={head} className="px-4 py-2">{head}</th>
                  ))}
                </tr>
              </thead>
             <tbody>
                {itemStatus === 'loading' ? (
                  Array.from({ length: 10 }).map((_, i) => (
                    <tr key={i} className="border-b">
                      {headers.map((_, idx) => (
                        <td key={idx} className="px-4 py-2">
                          <Skeleton height={16} />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : items?.message?.customers?.length > 0 ? (
                  items.message.customers.map((item) => (
                    <tr key={item.customer_id} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-2 font-medium">{item.customer_id}</td>
                      <td className="px-4 py-2 font-medium">{item.customer_name}</td>
                      <td className="px-4 py-2">{item.phone ?? '-'}</td>
                      <td className="px-4 py-2">{item.customer_email ?? '-'}</td>
                      <td className="px-4 py-2">{item.id_number ?? '-'}</td>
                      <td className="px-4 py-2">{item.payroll_number ?? '-'}</td>
                      <td className="px-4 py-2">{item.partner_name ?? '-'}</td>
                      <td className="px-4 py-2">{item.department ?? '-'}</td>
                      <td className="px-4 py-2">{item.customer_type ?? '-'}</td>
                      {/* date_of_birth  */}
                      <td className="px-4 py-2">{item.date_of_birth ?? '-'}</td>
                      <td className="px-4 py-2">{item.age ?? '-'}</td>
                      <td className="px-4 py-2">KES {formatNumber(item.wallet_balance ?? 0)}</td>
                      <td className="px-4 py-2">{item.mpesa_account ?? '-'}</td>
                      {/* bank_account_no */}
                      <td className="px-4 py-2">{item.bank_account_no ?? '-'}</td>
                      <td className="px-4 py-2">
                        <Badge fullWidth color={item.mpesa_no_match == 'Correct' ? 'green' : 'red'} variant="filled">
                          {item.mpesa_no_match}
                        </Badge>
                      </td>
                      <td className="px-4 py-2">
                        <Badge fullWidth color={item.customer_status === 'Active' ? 'green' : 'red'} variant="filled">
                          {item.customer_status}
                        </Badge>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={headers.length} className="text-center py-10">
                      <div className="flex flex-col items-center justify-center text-gray-500">
                        <IconFolderOpen size={58} />
                        <p className="mt-2 text-sm">No Records Found</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>
          <div className="mt-4">
            <Pagination
              page={page}
              pageSize={pageSize}
              totalItems={items?.message?.meta?.total_customers}
              onPageChange={setPage}
              onPageSizeChange={handlePageSizeChange}
            />
          </div>
        </div>



      </div>
    </DashboardLayout>
  );
}
