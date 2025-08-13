"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { Badge, Button, Select, TextInput, Skeleton } from "@mantine/core";
import { IconBox, IconFileExcel, IconFolderOpen, IconMoneybag, IconClock } from "@tabler/icons-react";
import { useEffect, useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { useSession } from "next-auth/react";
import store from "@/store/store";
import { formatNumber, getDateFilterFrom, getDateFilterTo } from "@/lib/shared/data-formatters";
import { getLoanApprovalTAT } from "@/store/loan/loanSlice";
import Pagination from "@/components/layout/pagination";
import { showNotification } from "@mantine/notifications";
import ChartWrapper from "@/components/charts/chart-wrapper";

export default function ApprovalTAT() {
  // Stat cards for summary_by_transition
  const summaryByTransition = useSelector((state) => state.loan.getLoanApprovalTAT?.message?.summary_by_transition) || [];

  const transitionLabels = summaryByTransition.map(tr => tr.transition);
  const transitionTAT = summaryByTransition.map(tr => {
    const match = tr.average_tat.match(/(?:(\d+)\s*day[s]?)?\s*(?:(\d+)\s*hr[s]?)?\s*(?:(\d+)\s*min)?/);
    let hours = 0;
    if (match) {
      if (match[1]) hours += parseInt(match[1]) * 24;
      if (match[2]) hours += parseInt(match[2]);
      if (match[3]) hours += parseInt(match[3]) / 60;
    }
    return hours;
  });
  // Area chart (TAT) - use line chart with fill: true
  const transitionArea = {
    labels: transitionLabels,
    datasets: [
      {
        label: "Avg TAT (hrs)",
        data: transitionTAT,
        fill: true,
        borderColor: "#a33da1",
        backgroundColor: "rgba(163,61,161,0.1)",
        tension: 0.4,
        pointBackgroundColor: "#a33da1",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
        borderWidth: 3,
      },
    ],
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: true,
          position: 'top',
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          titleColor: '#ffffff',
          bodyColor: '#ffffff',
          borderColor: '#a33da1',
          borderWidth: 1,
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: 'rgba(163, 61, 161, 0.1)',
          },
          ticks: {
            callback: function(value) {
              return value + ' hrs';
            }
          }
        },
        x: {
          grid: {
            display: false,
          },
        },
      },
    },
  };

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


  const itemStatus = useSelector((state) => state.loan.getLoanApprovalTATStatus);
  const items = useSelector((state) => state.loan.getLoanApprovalTAT);
  const loading = itemStatus === "loading" || !items?.message;

  // Dynamic transitions columns for table
  const allTransitions = useMemo(() => {
    if (!items?.message?.loans) return [];
    const transitionsSet = new Set();
    items.message.loans.forEach(loan => {
      loan.transitions?.forEach(tr => {
        transitionsSet.add(tr.transition);
      });
    });
    return Array.from(transitionsSet);
  }, [items?.message?.loans]);

  const totalLoans = items?.message?.total_loans || 0;

  // Graph data for summary_by_partner_type (for future chart integration)
  const summaryByPartnerType = items?.message?.summary_by_partner_type || [];

  // Chart configs (like dashboard loans)
  const palette = ["#a33da1", "#ff6900", "#ffb347", "#4caf50", "#2196f3", "#10b981", "#ef4444", "#3b82f6", "#6b46c1", "#f59e0b"];
  const getColors = (n) => palette.slice(0, n);

  // ...existing code...

  // Most delayed transitions (top 5 by TAT)
  const delayed = [...summaryByTransition]
    .map((tr, i) => ({ label: tr.transition, value: transitionTAT[i] }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);
  const delayedBar = {
    labels: delayed.map(d => d.label),
    datasets: [
      {
        label: "Most Delayed Transitions (hrs)",
        data: delayed.map(d => d.value),
        backgroundColor: "rgba(239, 68, 68, 0.8)",
        borderColor: "#ef4444",
        borderWidth: 1,
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: true,
          position: 'top',
        },
        tooltip: {
          backgroundColor: 'rgba(239, 68, 68, 0.9)',
          titleColor: '#ffffff',
          bodyColor: '#ffffff',
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: 'rgba(239, 68, 68, 0.1)',
          },
          ticks: {
            callback: function(value) {
              return value + ' hrs';
            }
          }
        },
        x: {
          grid: {
            display: false,
          },
        },
      },
    },
  };

  // Fastest transitions (top 5 by TAT)
  const fastest = [...summaryByTransition]
    .map((tr, i) => ({ label: tr.transition, value: transitionTAT[i] }))
    .sort((a, b) => a.value - b.value)
    .slice(0, 5);
  const fastestBar = {
    labels: fastest.map(d => d.label),
    datasets: [
      {
        label: "Fastest Transitions (hrs)",
        data: fastest.map(d => d.value),
        backgroundColor: "rgba(16, 185, 129, 0.8)",
        borderColor: "#10b981",
        borderWidth: 1,
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: true,
          position: 'top',
        },
        tooltip: {
          backgroundColor: 'rgba(16, 185, 129, 0.9)',
          titleColor: '#ffffff',
          bodyColor: '#ffffff',
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: 'rgba(16, 185, 129, 0.1)',
          },
          ticks: {
            callback: function(value) {
              return value + ' hrs';
            }
          }
        },
        x: {
          grid: {
            display: false,
          },
        },
      },
    },
  };

  // Donut chart: partner distribution
  const partnerCounts = {};
  summaryByPartnerType.forEach(row => {
    partnerCounts[row.partner_name] = (partnerCounts[row.partner_name] || 0) + row.count;
  });
  const partnerLabels = Object.keys(partnerCounts);
  const partnerData = Object.values(partnerCounts);
  const partnerDonut = {
    labels: partnerLabels,
    datasets: [
      {
        data: partnerData,
        backgroundColor: getColors(partnerLabels.length),
        borderColor: '#ffffff',
        borderWidth: 3,
        hoverBorderWidth: 4,
        hoverOffset: 10,
        borderRadius: 10,
      },
    ],
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 20,
            usePointStyle: true,
            pointStyle: 'circle',

          },
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          titleColor: '#ffffff',
          bodyColor: '#ffffff',
          callbacks: {
            label: (ctx) => {
              const total = partnerData.reduce((a, b) => a + b, 0);
              const val = ctx.raw;
              const pct = ((val / total) * 100).toFixed(1);
              return `${ctx.label}: ${val} loans (${pct}%)`;
            },
          },
        },
      },
      cutout: '60%',
    },
  };

  // Chart expand/collapse
  const [expandedChart, setExpandedChart] = useState(null);
  const toggleExpand = (key) => {
    setExpandedChart(expandedChart === key ? null : key);
  };

  const renderChart = (key, type, data, title, src) => (
    <div
      key={key}
      className={`relative bg-white rounded-xl p-6 shadow-sm border border-gray-100 ${expandedChart === key ? "col-span-full" : ""}`}
    >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
          <p className="text-sm text-gray-500 mt-1">Visual representation of approval metrics</p>
        </div>
        <div className="flex gap-2">
          <Button color="purple" variant="subtle" size="xs" onClick={() => toggleExpand(key)}>
            {expandedChart === key ? "Collapse" : "Expand"}
          </Button>
        </div>
      </div>
      {loading ? (
        <div className="space-y-3">
          <Skeleton height={expandedChart === key ? 400 : 280} radius="md" />
          <div className="flex justify-center space-x-4">
            <Skeleton height={20} width={60} />
            <Skeleton height={20} width={80} />
            <Skeleton height={20} width={70} />
          </div>
        </div>
      ) : (
        <div className="relative overflow-hidden" style={{ borderRadius: '10px' }}>
          <ChartWrapper 
            type={type} 
            data={data} 
            height={expandedChart === key ? 400 : 280} 
            src={src} 
          />
          {/* Chart overlay for better visual appeal */}
          <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm rounded-xl px-3 py-1 text-xs text-gray-600 border">
            {type === 'line' ? 'Trend Analysis' : type === 'bar' ? 'Comparison View' : 'Distribution'}
          </div>
        </div>
      )}
    </div>
  );

  // Apply filters function
  const applyFilters = async () => {
    setIsApplyingFilters(true);
    const params = { 
      accessToken: session.user.session_id, 
      page,
      pageSize: pageSize
    };
    
    // Add date filters
    if (startDate) params.startDate = new Date(startDate).toISOString().split('T')[0];
    if (endDate) params.endDate = new Date(endDate).toISOString().split('T')[0];
    
    // Add other filters
    if (searchTerm) params.searchParam = searchTerm;
    if (product) params.loan_type = product;
    if (paymentStatus) params.repayment_status = paymentStatus;
    if (partnerName) params.partner_name = partnerName;
    if (department) params.department = department;

    await store.dispatch(getLoanApprovalTAT(params));
    setIsApplyingFilters(false);
  };

  // Prepare query params - trigger when filters change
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
      if (startDate) params.append("start_date", new Date(startDate).toISOString().split('T')[0]);
      if (endDate) params.append("end_date", new Date(endDate).toISOString().split('T')[0]);
      params.append("sid", session.user.session_id);
      if (searchTerm) params.append("searchParam", searchTerm);
      if (product) params.append("loan_type", product);
      if (paymentStatus) params.append("repayment_status", paymentStatus);
      if (partnerName) params.append("partner_name", partnerName);
      if (department) params.append("department", department);
      params.append("download", true);

      const urlPath = `/partner_lending.services.reports.loan.get_loan_approval_tat?${params.toString()}`;
      const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);
      if (!response.ok) throw new Error();

      const blob = await response.blob();
      const cd = response.headers.get("content-disposition");
      let filename = "Loan_Approval_TAT.xlsx";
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

  // Table headers: static columns + dynamic transitions columns (only TAT)
  const headers = useMemo(() => {
    const baseHeaders = [
      'Loan ID', 'Customer Name', 'Customer Email', 'Partner Name', 'Loan Type', 'Workflow State'
    ];
    // For each transition, add only TAT column
    const transitionHeaders = allTransitions.map(tr => `${tr} (TAT)`);
    return [...baseHeaders, ...transitionHeaders];
  }, [allTransitions]);

  // Helper function to check if column is a transition column
  const isTransitionColumn = (index) => {
    const baseHeadersCount = 6; // Number of base headers
    return index >= baseHeadersCount;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header & Filters */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Approval TAT</h1>
              <p className="text-gray-600 mt-1">Comprehensive overview of your Approval TAT</p>
            </div>
            <Button color="#a33da1" onClick={exportExcel} loading={isLoadingExcel} leftSection={<IconFileExcel size={18} />} radius="md" variant="filled" className="w-full lg:w-auto mt-2 lg:mt-0">
              Export
            </Button>
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div>
              <TextInput
                label="Loan ID"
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

        {/* Charts Section */}
        <div className="space-y-6">
          {/* Main TAT Chart - Full Width */}
          <div className="grid grid-cols-1">
            {renderChart("transitionArea", "line", transitionArea, "Transition Avg TAT (hrs)", "number")}
          </div>
          
          {/* Secondary Charts - 2 per row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {renderChart("delayedBar", "bar", delayedBar, "Most Delayed Transitions (hrs)", "number")}
            {renderChart("fastestBar", "bar", fastestBar, "Fastest Transitions (hrs)", "number")}
          </div>
        </div>

        {/* Partner Distribution Chart & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {renderChart("partnerDonut", "doughnut", partnerDonut, "Partner Distribution", "number")}
          <div className="bg-white rounded-xl p-4 lg:p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4 lg:mb-6">
              <div>
                <h2 className="text-base lg:text-lg font-semibold text-gray-900 flex items-center">
                  <IconClock className="mr-2 text-purple-600" size={18} />
                  Summary Statistics
                </h2>
                <p className="text-xs lg:text-sm text-gray-500 mt-1">Key performance metrics</p>
              </div>
            </div>
            <div className="space-y-3 lg:space-y-4">
              <div className="flex justify-between items-center p-3 lg:p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                <div className="flex items-center">
                  <div className="p-1.5 lg:p-2 bg-blue-500 rounded-xl mr-2 lg:mr-3">
                    <IconMoneybag size={16} className="text-white lg:w-5 lg:h-5" />
                  </div>
                  <span className="text-sm lg:text-base text-gray-700 font-medium">Total Loans</span>
                </div>
                <span className="font-bold text-lg lg:text-xl text-blue-600">{formatNumber(totalLoans)}</span>
              </div>
              <div className="flex justify-between items-center p-3 lg:p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl border border-purple-200">
                <div className="flex items-center">
                  <div className="p-1.5 lg:p-2 bg-purple-500 rounded-xl mr-2 lg:mr-3">
                    <IconBox size={16} className="text-white lg:w-5 lg:h-5" />
                  </div>
                  <span className="text-sm lg:text-base text-gray-700 font-medium">Total Transitions</span>
                </div>
                <span className="font-bold text-lg lg:text-xl text-purple-600">{allTransitions.length}</span>
              </div>
              <div className="flex justify-between items-center p-3 lg:p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl border border-green-200">
                <div className="flex items-center">
                  <div className="p-1.5 lg:p-2 bg-green-500 rounded-xl mr-2 lg:mr-3">
                    <IconClock size={16} className="text-white lg:w-5 lg:h-5" />
                  </div>
                  <span className="text-sm lg:text-base text-gray-700 font-medium">Avg Processing Time</span>
                </div>
                <span className="font-bold text-lg lg:text-xl text-green-600">
                  {transitionTAT.length > 0 ? `${(transitionTAT.reduce((a, b) => a + b, 0) / transitionTAT.length).toFixed(1)} hrs` : '0 hrs'}
                </span>
              </div>
            </div>
          </div>
        </div>
        

        {/* Report Table with dynamic transitions */}
        <div className="bg-white rounded-xl shadow-sm p-3 lg:p-4">
          <div className="mb-3 lg:mb-4">
            <h2 className="text-base lg:text-lg font-semibold text-gray-900">Loan Approval TAT Details</h2>
            <p className="text-xs lg:text-sm text-gray-600 mt-1">Detailed breakdown of approval turnaround times for each loan</p>
          </div>
          


          {/* Desktop Table View */}
          <div className="grid grid-cols-1 lg:grid-cols-1 bg-white rounded-xl  p-4">
            <div className="overflow-x-auto scrollbar-hide touch-auto">
            <table className="w-full text-sm text-left text-gray-700">
              <thead className="bg-gray-50 text-xs rounded-xl uppercase text-gray-500 border-b">
                <tr>
                  {headers.map((head, index) => (
                    <th 
                      key={head} 
                      className={`px-3 lg:px-4 py-3 text-center ${isTransitionColumn(index) ? 'border-l-2' : ''}`}
                      style={isTransitionColumn(index) ? { 
                        backgroundColor: '#f8f4ff', 
                        color: '#a33da1',
                        borderLeftColor: '#a33da1'
                      } : {}}
                    >
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {itemStatus === 'loading' ? (
                  Array.from({ length: 10 }).map((_, i) => (
                    <tr key={i} className="border-b">
                      {headers.map((_, idx) => (
                        <td 
                          key={idx} 
                          className={`px-3 lg:px-4 py-3 text-center ${isTransitionColumn(idx) ? 'border-l-2' : ''}`}
                          style={isTransitionColumn(idx) ? { 
                            backgroundColor: '#f8f4ff',
                            borderLeftColor: '#a33da1'
                          } : {}}
                        >
                          <Skeleton height={16} />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : items?.message?.loans?.length > 0 ? (
                  items.message.loans.map((loan, idx) => {
                    // Map transitions for this loan by transition name
                    const transitionMap = {};
                    loan.transitions?.forEach(tr => {
                      transitionMap[tr.transition] = tr;
                    });
                    return (
                      <tr key={loan.loan_id} className="border-b hover:bg-gray-50">
                        <td className="px-3 lg:px-4 py-3 font-medium text-center">{loan.loan_id}</td>
                        <td className="px-3 lg:px-4 py-3 text-center">{loan.customer_name || '-'}</td>
                        <td className="px-3 lg:px-4 py-3 text-center">{loan.customer_email || '-'}</td>
                        <td className="px-3 lg:px-4 py-3 text-center">{loan.partner_name || '-'}</td>
                        <td className="px-3 lg:px-4 py-3 text-center">{loan.loan_type || '-'}</td>
                        <td className="px-3 lg:px-4 py-3 text-center">
                          <Badge 
                            fullWidth 
                            color={
                              loan.workflow_state === 'Approved' ? 'green' : 
                              loan.workflow_state === 'Rejected' ? 'red' : 
                              loan.workflow_state === 'Pending' ? 'orange' :
                              'blue'
                            } 
                            variant="filled"
                          >
                            {loan.workflow_state || 'Unknown'}
                          </Badge>
                        </td>
                        {/* Dynamic transitions columns - only TAT */}
                        {allTransitions.map(trName => {
                          const tr = transitionMap[trName];
                          return (
                            <td 
                              key={`${loan.loan_id}-${trName}-tat`} 
                              className="px-3 lg:px-4 py-3 text-center border-l-2 font-medium"
                              style={{ 
                                backgroundColor: '#f8f4ff',
                                borderLeftColor: '#a33da1'
                              }}
                            >
                              {tr ? (
                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                                  <IconClock size={12} className="mr-1" />
                                  {tr.tat}
                                </span>
                              ) : (
                                <span className="text-gray-400">-</span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={headers.length} className="text-center py-10">
                      <div className="flex flex-col items-center justify-center text-gray-500">
                        <IconFolderOpen size={58} />
                        <p className="mt-2 text-sm">No Records Found</p>
                        <p className="text-xs text-gray-400">Try adjusting your filters</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            </div>
          </div>
          
          <div className="mt-4">
            <Pagination
              page={page}
              pageSize={pageSize}
              totalItems={items?.message?.total_loans}
              onPageChange={setPage}
              onPageSizeChange={handlePageSizeChange}
            />
          </div>
        </div>



      </div>
    </DashboardLayout>
  );
}
