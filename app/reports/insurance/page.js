"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { Badge, Button, Select, TextInput, Skeleton } from "@mantine/core";
import { IconBox, IconFileExcel, IconFolderOpen, IconMoneybag, IconEye, IconEyeOff } from "@tabler/icons-react";
import { useEffect, useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { useSession } from "next-auth/react";
import store from "@/store/store";
import { formatNumber, getDateFilterFrom, getDateFilterTo } from "@/lib/shared/data-formatters";
import { getLoanPortfolio } from "@/store/reports/reports-slice";
import Pagination from "@/components/layout/pagination";
import { showNotification } from "@mantine/notifications";
import StatCard from "@/components/ui/stat-card";

export default function InsuranceReport() {
  const { data: session, status } = useSession();
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState(getDateFilterFrom());
  const [endDate, setEndDate] = useState(getDateFilterTo());
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [product, setProduct] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [isLoadingExcel, setIsLoadingExcel] = useState(false);
  const [partnerName, setPartnerName] = useState(null);
  const [department, setDepartment] = useState(null);
  const [isApplyingFilters, setIsApplyingFilters] = useState(false);
  const [showPartnerBreakdown, setShowPartnerBreakdown] = useState(false);
  const [showLoanTypeBreakdown, setShowLoanTypeBreakdown] = useState(false);


  const itemStatus = useSelector((state) => state.report.getLoanPortfolioStatus);
  const items = useSelector((state) => state.report.getLoanPortfolio);

  const loading =
      useSelector((s) => s.dashboard.getDashboardLoansStatus) === "loading" ||
      !items?.message;

  // Apply filters function
  const applyFilters = async () => {
    setIsApplyingFilters(true);
    const params = { 
      accessToken: session.user.session_id, 
      page, 
      page_size: pageSize,
      filter: searchTerm, 
      product, 
      status: paymentStatus, 
      partnerName, 
      department 
    };
    if (startDate) params.startDate = new Date(startDate).toISOString().split('T')[0];
    if (endDate) params.endDate = new Date(endDate).toISOString().split('T')[0];

    await store.dispatch(getLoanPortfolio(params));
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
      if (paymentStatus) params.append("repayment_status", paymentStatus);
      if (partnerName) params.append("partner_name", partnerName);
      if (department) params.append("department", department);
      params.append("insurance", true);

      const urlPath = `/partner_lending.services.reports.portfolio.download_loan_portfolio_excel?${params.toString()}`;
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
    'Loan ID', '#Customer_ID', 'Customer', 'ID Number', 'Director ID', 'Company', 'Type', 'Phone', 'Email', 'DOB', 'Age', 'Product', 'Partner', 'Department', 'Term', 'Loan Date', 'Interest %', 'Applied', 'Disbursed', 'Expected', 'Repaid', 'Outstanding', 'Interest', 'Principal', 'Installment', 'Next Due', 'Days Arrears', 'Aging', 'Overdue', 'Approval Date', 'Status'
  ], []);

  const renderStatCard = (key, title, value, change, color, icon) =>
    itemStatus == "loading" ? (
      <div key={Math.random()} className="bg-white rounded-xl p-4 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <Skeleton height={14} width="60%" radius="xl" />
          <div className="bg-gray-100 p-2 rounded-full">
            <Skeleton width={32} height={32} radius="xl" />
          </div>
        </div>
        <Skeleton height={24} width="80%" radius="xl" />
        <Skeleton height={14} width="50%" radius="xl" />
      </div>
    ) : (
      <StatCard key={Math.random()} title={title} value={value} change={change} changeType="positive" color={color} icon={icon} />
    );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header & Filters */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Insurance Report</h1>
              <p className="text-gray-600 mt-1">Comprehensive overview of your insurance portfolio</p>
            </div>
            <Button color="#a33da1" onClick={exportExcel} loading={isLoadingExcel} leftSection={<IconFileExcel size={18} />} radius="md" variant="filled" className="w-full lg:w-auto mt-2 lg:mt-0">
              Export
            </Button>
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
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
              <TextInput
                label="From"
                type="date"
                radius="md"
                variant="filled"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                
              />
            </div>
            <div>
              <TextInput
                label="To"
                type="date"
                radius="md"
                variant="filled"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                
              />
            </div>
            <div>
              <Select
                label="Status"
                data={[
                  { value: 'Paid', label: 'Paid' },
                  { value: 'Unpaid', label: 'Unpaid' },
                  { value: 'Partly Paid', label: 'Partly Paid' },
                ]}
                placeholder="Select Payment Status"
                radius="md"
                variant="filled"
                clearable
                value={paymentStatus}
                onChange={setPaymentStatus}
                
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
                label="Product"
                data={[
                  { value: 'Invoice Discounting', label: 'Invoice Discounting' },
                  { value: 'Salary Advance', label: 'Salary Advance' },
                  { value: 'Business Advance', label: 'Business Advance' },
                  { value: 'Revolving Fund', label: 'Revolving Fund' },
                  { value: 'Logbook Loan', label: 'Logbook Loan' },
                ]}
                placeholder="Select Product"
                radius="md"
                variant="filled"
                clearable
                value={product}
                onChange={setProduct}
                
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

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {renderStatCard(
            "active",
            "Total Disbursed",
            `KES ${formatNumber(items?.message?.summary?.total_disbursed || 0)}`,
            `From ${formatNumber(items?.message?.summary?.total_loans || 0)} loans`,
            "green",
            <IconMoneybag size={24} />
          )}
          {renderStatCard(
            "active",
            "Active Loans",
            `KES ${formatNumber(items?.message?.summary?.active_loans_value || 0)}`,
            `From ${formatNumber(items?.message?.summary?.active_loans || 0)} loans`,
            "orange",
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                      />
                    </svg>
          )}
          {renderStatCard(
            "payable",
            "Total Payable",
            `KES ${formatNumber(items?.message?.summary?.total_payable || 0)}`,
            `From ${formatNumber(items?.message?.summary?.total_loans || 0)} loans`,
            "green",
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                      />
                    </svg>
          )}
          {renderStatCard(
            "outstanding",
            "Outstanding Loans",
            `KES ${formatNumber(items?.message?.summary?.total_outstanding || 0)}`,
            `From ${formatNumber(items?.message?.summary?.outstanding_loans || 0)} loans`,
            "purple",
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                      />
                    </svg>
          )}
          {renderStatCard(
            "repaid",
            "Total Repaid",
            `KES ${formatNumber(items?.message?.summary?.total_repaid || 0)}`,
            `From ${formatNumber(items?.message?.summary?.collection_rate_loans - items?.message?.summary?.settled_loans  || 0)} partly paid & ${formatNumber(items?.message?.summary?.settled_loans || 0)} settled loans with ${items?.message?.summary?.collection_rate || 0}% collection rate`,
            "blue",
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
          )}
          {renderStatCard(
            "non_performing",
            "Non-performing Loans",
            `KES ${formatNumber(items?.message?.summary?.non_performing || 0)}`,
            `From ${formatNumber(items?.message?.summary?.non_performing_loans || 0)} loans > 90 Days`,
            "red",
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          )}
          {renderStatCard(
            "portfolio_at_risk",
            "Portfolio at Risk",
            `KES ${formatNumber(items?.message?.summary?.portfolio_at_risk || 0)}`,
            `From ${formatNumber(items?.message?.summary?.portfolio_at_risk_loans || 0)} loans >= 1 Day with ${((items?.message?.summary?.portfolio_at_risk || 0) / (items?.message?.summary?.total_outstanding || 1) * 100).toFixed(2)}% PAR`,
            "yellow",
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          )}
          {renderStatCard(
            "average_loan_size",
            "Average Loan Size",
            `KES ${formatNumber(items?.message?.summary?.average_loan_size || 0)}`,
            `From ${formatNumber(items?.message?.summary?.average_loan_size_loans || 0)} loans`,
            "blue",
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          )}
        </div>

        {/* Enhanced Breakdown Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Partner Breakdown */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                    <IconBox className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Partner Breakdown</h3>
                    <p className="text-sm text-gray-600">Loan distribution by partner</p>
                  </div>
                </div>
                <Button
                  color="orange"
                  variant="filled"
                  radius="md"
                  size="sm"
                  onClick={() => setShowPartnerBreakdown(!showPartnerBreakdown)}
                  leftSection={showPartnerBreakdown ? <IconEyeOff size={16} /> : <IconEye size={16} />}
                >
                  {showPartnerBreakdown ? 'Hide' : 'Show'}
                </Button>
              </div>
            </div>
            {showPartnerBreakdown && (
              <div className="p-4">
                {itemStatus === 'loading' ? (
                  <div className="space-y-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div className="space-y-2">
                          <Skeleton height={16} width="60%" />
                          <Skeleton height={12} width="40%" />
                        </div>
                        <div className="text-right space-y-2">
                          <Skeleton height={16} width="80px" />
                          <Skeleton height={12} width="100px" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : items?.message?.breakdown_by_partner?.length > 0 ? (
                  <div className="space-y-3">
                    {items.message.breakdown_by_partner.map((partner, index) => (
                      <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <div>
                          <p className="font-medium text-gray-900">{partner.name}</p>
                          <p className="text-sm text-gray-600">{partner.total_loans} loans</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-gray-900">KES {formatNumber(partner.total_disbursed)}</p>
                          <p className="text-sm text-gray-600">Outstanding: KES {formatNumber(partner.total_outstanding)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <IconFolderOpen size={48} className="mx-auto mb-2" />
                    <p>No partner data available</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Loan Type Breakdown */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
                    <IconMoneybag className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Loan Type Breakdown</h3>
                    <p className="text-sm text-gray-600">Loan distribution by product type</p>
                  </div>
                </div>
                <Button
                  color="orange"
                  variant="filled"
                  radius="md"
                  size="sm"
                  onClick={() => setShowLoanTypeBreakdown(!showLoanTypeBreakdown)}
                  leftSection={showLoanTypeBreakdown ? <IconEyeOff size={16} /> : <IconEye size={16} />}
                >
                  {showLoanTypeBreakdown ? 'Hide' : 'Show'}
                </Button>
              </div>
            </div>
            {showLoanTypeBreakdown && (
              <div className="p-4">
                {itemStatus === 'loading' ? (
                  <div className="space-y-3">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div className="space-y-2">
                          <Skeleton height={16} width="60%" />
                          <Skeleton height={12} width="40%" />
                        </div>
                        <div className="text-right space-y-2">
                          <Skeleton height={16} width="80px" />
                          <Skeleton height={12} width="100px" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : items?.message?.breakdown_by_loan_type?.length > 0 ? (
                  <div className="space-y-3">
                    {items.message.breakdown_by_loan_type.map((loanType, index) => (
                      <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <div>
                          <p className="font-medium text-gray-900">{loanType.name}</p>
                          <p className="text-sm text-gray-600">{loanType.total_loans} loans</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-gray-900">KES {formatNumber(loanType.total_disbursed)}</p>
                          <p className="text-sm text-gray-600">Outstanding: KES {formatNumber(loanType.total_outstanding)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <IconFolderOpen size={48} className="mx-auto mb-2" />
                    <p>No loan type data available</p>
                  </div>
                )}
              </div>
            )}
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
                ) : items?.message?.loans?.length > 0 ? (
                  items.message.loans.map((item, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-2 font-medium">{item.loan_id}</td>
                      <td className="px-4 py-2 font-medium">{item.customer_identifier}</td>
                      <td className="px-4 py-2 font-medium">{item.customer_name ?? '-'}</td>
                      <td className="px-4 py-2 font-medium">{item.id_number ?? '-'}</td>
                      <td className="px-4 py-2 font-medium">{item.director_id ?? '-'}</td>
                      <td className="px-4 py-2 font-medium">{item.company ?? '-'}</td>
                      <td className="px-4 py-2 font-medium">{item.customer_type ?? '-'}</td>
                      <td className="px-4 py-2">{item.customer_phone ?? '-'}</td>
                      <td className="px-4 py-2">{item.customer_email ?? '-'}</td>
                      <td className="px-4 py-2">{item.date_of_birth ?? '-'}</td>
                      <td className="px-4 py-2">{item.customer_age ?? '-'}</td>
                      <td className="px-4 py-2 font-medium">{item.loan_type ?? '-'}</td>
                      <td className="px-4 py-2 font-medium">{item.partner_name ?? '-'}</td>
                      <td className="px-4 py-2">{item.department ?? '-'}</td>
                      <td className="px-4 py-2">{item.loan_term ? `${item.loan_term} months` : '-'}</td>
                      <td className="px-4 py-2">{item.loan_date ?? '-'}</td>
                      <td className="px-4 py-2">{item.interest_rate ? `${item.interest_rate}%` : '-'}</td>
                      <td className="px-4 py-2">KES {formatNumber(item.loan_amount)}</td>
                      <td className="px-4 py-2">KES {formatNumber(item.disbursible_amount)}</td>
                      <td className="px-4 py-2">KES {formatNumber(item.total_payable_amount)}</td>
                      <td className="px-4 py-2">KES {formatNumber(item.total_repaid_amount)}</td>
                      <td className="px-4 py-2">KES {formatNumber(item.total_outstanding_amount)}</td>
                      <td className="px-4 py-2">KES {formatNumber(item.total_interest)}</td>
                      <td className="px-4 py-2">KES {formatNumber(item.total_principal)}</td>
                      <td className="px-4 py-2">KES {formatNumber(item.installment_amount)}</td>
                      <td className="px-4 py-2">{item.next_due_date ?? '-'}</td>
                      <td className="px-4 py-2">{item.days_in_arrears ?? 0}</td>
                      <td className="px-4 py-2">{item.aging_bracket ?? '-'}</td>
                      <td className="px-4 py-2">
                        <Badge size="sm" color={item.is_overdue ? 'red' : 'green'}>
                          {item.is_overdue ? 'Yes' : 'No'}
                        </Badge>
                      </td>
                      <td className="px-4 py-2">{item.loan_approval_date ?? '-'}</td>
                      <td className="px-4 py-2">
                        <Badge fullWidth color={
                          item.loan_payment_status === 'Paid' ? 'green' :
                          item.loan_payment_status === 'Partly Paid' ? 'orange' :
                          'red'
                        }>
                          {item.loan_payment_status}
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
              totalItems={items?.message?.meta?.total_loans}
              onPageChange={setPage}
              onPageSizeChange={handlePageSizeChange}
            />
          </div>
        </div>



      </div>
    </DashboardLayout>
  );
}
