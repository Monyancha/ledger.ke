import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import getLogger from "@/lib/shared/logger";

const logger = getLogger("Reports");
const API_URL = process.env.NEXT_PUBLIC_API_URL;

const initialState = {
  getLoanPortfolio: null,
  getLoanPortfolioStatus: "idle",

  getDisbursements: null,
  getDisbursementsStatus: "idle",

  getRepayments: null,
  getRepaymentsStatus: "idle",

  getUnallocatedRepayments: null,
  getUnallocatedRepaymentsStatus: "idle",

  getArrearsReport: null,
  getArrearsReportStatus: "idle",

  getTATReport: null,
  getTATReportStatus: "idle",

  getMissedDeductions: null,
  getMissedDeductionsStatus: "idle",

  getRunningBalance: null,
  getRunningBalanceStatus: "idle",

  getInvoices: null,
  getInvoicesStatus: "idle",

  getCustomers: null,
  getCustomersStatus: "idle",

  // getFailedPayments
  getFailedPayments: null,
  getFailedPaymentsStatus: "idle",

  // getLPOs
  getLPOs: null,
  getLPOsStatus: "idle",

};

// getLPOs
export const getLPOs = createAsyncThunk(
  "dashboard/getLPOs",
  async ({
    page = 1,
    page_size = 10,
    filter = null,
    accessToken = null,
    startDate = null,
    endDate = null,
    partnerName = null,
    product = null,
    channel = null,
    department = null,
    workflow_state = null,
    invoice_number = null,
    grn_number = null,
    lpo_number = null,
    loan = null,
  } = {}) => {

    if (!accessToken) {
      return;
    }
    const baseMethod = "partner_lending.services.reports.revolving_fund_lpo_report.loan_lpo_report_api";

    const params = new URLSearchParams();

    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (accessToken) params.append("sid", accessToken);
    if (filter) params.append("searchParam", filter);
    if (page) params.append("page", page);
    if (page_size) params.append("page_size", page_size);
    if (product) params.append("loan_type", product);
    if (partnerName) params.append("partner_name", partnerName);
    if (channel) params.append("payment_method", channel);
    if (department) params.append("department", department);
    if (workflow_state) params.append("workflow_state", workflow_state);
    if (invoice_number) params.append("invoice_number", invoice_number);
    if (grn_number) params.append("grn_number", grn_number);
    if (lpo_number) params.append("lpo_number", lpo_number);
    if (loan) params.append("loan", loan);




    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getLPOs::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getLPOs::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);



// getFailedPayments
export const getFailedPayments = createAsyncThunk(
  "dashboard/getFailedPayments",
  async ({
    page = 1,
    page_size = 10,
    filter = null,
    accessToken = null,
    startDate = null,
    endDate = null,
    partnerName = null,
    product = null,
    channel = null,
    department = null,
  } = {}) => {

    if (!accessToken) {
      return;
    }


    const baseMethod = "partner_lending.services.reports.invoiced_failed_payments.failed_invoiced_loan_payments";

    const params = new URLSearchParams();

    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (accessToken) params.append("sid", accessToken);
    // if (filter) params.append("searchParam", filter);
    if (page) params.append("page", page);
    if (page_size) params.append("page_size", page_size);
    // if (product) params.append("loan_type", product);
    // if (partnerName) params.append("partner_name", partnerName);
    // if (channel) params.append("payment_method", channel);
    // if (department) params.append("department", department);

    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getFailedPayments::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getFailedPayments::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);

// getCustomers
export const getCustomers = createAsyncThunk(
  "dashboard/getCustomers",
  async ({
    page = 1,
    page_size = 10,
    filter = null,
    accessToken = null,
    startDate = null,
    endDate = null,
    partnerName = null,
    product = null,
    customer_type = null,
    department = null,
  } = {}) => {

    if (!accessToken) {
      return;
    }

    const baseMethod = "partner_lending.services.reports.customer_insight.customer_report";

    const params = new URLSearchParams();

    // if (startDate) params.append("start_date", startDate);
    // if (endDate) params.append("end_date", endDate);
    if (accessToken) params.append("sid", accessToken);
    if (filter) params.append("searchParam", filter);
    if (page) params.append("page", page);
    if (page_size) params.append("page_size", page_size);
    // if (product) params.append("loan_type", product);
    if (partnerName) params.append("partner_name", partnerName);
    // if (channel) params.append("payment_method", channel);
    if (department) params.append("department", department);
    if (customer_type) params.append("customer_type", customer_type);

    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getCustomers::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getCustomers::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);

// getInvoices
export const getInvoices = createAsyncThunk(
  "dashboard/getInvoices",
  async ({
    page = 1,
    page_size = 10,
    filter = null,
    accessToken = null,
    startDate = null,
    endDate = null,
    partnerName = null,
    product = null,
    channel = null,
    department = null,
    workflow_state = null,
    invoice_number = null,
    grn_number = null,
    lpo_number = null,
    loan = null,
  } = {}) => {

    if (!accessToken) {
      return;
    }
    
 
    const baseMethod = "partner_lending.services.reports.idf_invoices_report.loan_invoice_report_api";

    const params = new URLSearchParams();

    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (accessToken) params.append("sid", accessToken);
    if (filter) params.append("searchParam", filter);
    if (page) params.append("page", page);
    if (page_size) params.append("page_size", page_size);
    if (product) params.append("loan_type", product);
    if (partnerName) params.append("partner_name", partnerName);
    if (channel) params.append("payment_method", channel);
    if (department) params.append("department", department);
    if (workflow_state) params.append("workflow_state", workflow_state);
    if (invoice_number) params.append("invoice_number", invoice_number);
    if (grn_number) params.append("grn_number", grn_number);
    if (lpo_number) params.append("lpo_number", lpo_number);
    if (loan) params.append("loan", loan);




    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getInvoices::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getInvoices::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);


// getRunningBalance
export const getRunningBalance = createAsyncThunk(
  "dashboard/getRunningBalance",
  async ({
    page = 1,
    page_size = 10,
    filter = null,
    accessToken = null,
    startDate = null,
    endDate = null,
    partnerName = null,
    product = null,
    channel = null,
    department = null,
  } = {}) => {

    if (!accessToken) {
      return;
    }

    const baseMethod = "partner_lending.services.reports.portfolio.loan_running_balance_report";

    const params = new URLSearchParams();

    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (accessToken) params.append("sid", accessToken);
    if (filter) params.append("searchParam", filter);
    if (page) params.append("page", page);
    if (page_size) params.append("page_size", page_size);
    if (product) params.append("loan_type", product);
    if (partnerName) params.append("partner_name", partnerName);
    if (channel) params.append("payment_method", channel);
    if (department) params.append("department", department);

    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getRunningBalance::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getRunningBalance::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);

// getMissedDeductions
export const getMissedDeductions = createAsyncThunk(
  "dashboard/getMissedDeductions",
  async ({
    page = 1,
    page_size = 10,
    filter = null,
    accessToken = null,
    startDate = null,
    endDate = null,
    partnerName = null,
    product = null,
    channel = null,
    department = null,
  } = {}) => {

    if (!accessToken) {
      return;
    }
    
    const baseMethod = "partner_lending.services.reports.portfolio.missed_deduction_trend";

    const params = new URLSearchParams();

    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (accessToken) params.append("sid", accessToken);
    if (filter) params.append("searchParam", filter);
    if (page) params.append("page", page);
    if (page_size) params.append("page_size", page_size);
    if (product) params.append("loan_type", product);
    if (partnerName) params.append("partner_name", partnerName);
    if (channel) params.append("payment_method", channel);
    if (department) params.append("department", department);

    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getMissedDeductions::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getMissedDeductions::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);

// getTATReport
export const getTATReport = createAsyncThunk(
  "dashboard/getTATReport",
  async ({
    page = 1,
    page_size = 10,
    filter = null,
    accessToken = null,
    startDate = null,
    endDate = null,
    partnerName = null,
    product = null,
    channel = null,
    department = null,
  } = {}) => {

    if (!accessToken) {
      return;
    }

    const baseMethod = "partner_lending.services.reports.portfolio.get_turnaround_report";

    const params = new URLSearchParams();

    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (accessToken) params.append("sid", accessToken);
    if (filter) params.append("searchParam", filter);
    if (page) params.append("page", page);
    if (page_size) params.append("page_size", page_size);
    if (product) params.append("loan_type", product);
    if (partnerName) params.append("partner_name", partnerName);
    if (channel) params.append("payment_method", channel);
    if (department) params.append("department", department);

    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getTATReport::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getTATReport::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);

// getArrearsReport
export const getArrearsReport = createAsyncThunk(
  "dashboard/getArrearsReport",
  async ({
    page = 1,
    page_size = 10,
    filter = null,
    accessToken = null,
    startDate = null,
    endDate = null,
    partnerName = null,
    product = null,
    channel = null,
    department = null,
  } = {}) => {

    if (!accessToken) {
      return;
    }

    const baseMethod = "partner_lending.services.reports.portfolio.arrears_aging_report";

    const params = new URLSearchParams();

    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (accessToken) params.append("sid", accessToken);
    if (filter) params.append("searchParam", filter);
    if (page) params.append("page", page);
    if (page_size) params.append("page_size", page_size);
    if (product) params.append("loan_type", product);
    if (partnerName) params.append("partner_name", partnerName);
    if (channel) params.append("payment_method", channel);
    if (department) params.append("department", department);

    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getArrearsReport::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getArrearsReport::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);

// getUnallocatedRepayments
export const getUnallocatedRepayments = createAsyncThunk(
  "dashboard/getUnallocatedRepayments",
  async ({
    page = 1,
    page_size = 10,
    filter = null,
    accessToken = null,
    startDate = null,
    endDate = null,
    partnerName = null,
    product = null,
    channel = null,
    department = null,
  } = {}) => {

    if (!accessToken) {
      return;
    }

    const baseMethod = "partner_lending.services.reports.payment_analytics.loan_repayments";

    const params = new URLSearchParams();

    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (accessToken) params.append("sid", accessToken);
    if (filter) params.append("searchParam", filter);
    if (page) params.append("page", page);
    if (page_size) params.append("page_size", page_size);
    if (product) params.append("loan_type", product);
    if (partnerName) params.append("partner_name", partnerName);
    if (channel) params.append("payment_method", channel);
    if (department) params.append("department", department);

    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getUnallocatedRepayments::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getUnallocatedRepayments::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);

// getRepayments
export const getRepayments = createAsyncThunk(
  "dashboard/getRepayments",
  async ({
    page = 1,
    page_size = 10,
    filter = null,
    accessToken = null,
    startDate = null,
    endDate = null,
    partnerName = null,
    product = null,
    channel = null,
    department = null,
  } = {}) => {

    if (!accessToken) {
      return;
    }

    const baseMethod = "partner_lending.services.reports.payment_analytics.loan_repayments";

    const params = new URLSearchParams();

    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (accessToken) params.append("sid", accessToken);
    if (filter) params.append("searchParam", filter);
    if (page) params.append("page", page);
    if (page_size) params.append("page_size", page_size);
    if (product) params.append("loan_type", product);
    if (partnerName) params.append("partner_name", partnerName);
    if (channel) params.append("payment_method", channel);
    if (department) params.append("department", department);

    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getRepayments::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getRepayments::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);


// getDisbursements
export const getDisbursements = createAsyncThunk(
  "dashboard/getDisbursements",
  async ({
    page = 1,
    page_size = 10,
    filter = null,
    accessToken = null,
    startDate = null,
    endDate = null,
    partnerName = null,
    product = null,
    channel = null,
    department = null,
  } = {}) => {

    if (!accessToken) {
      return;
    }

    const baseMethod = "partner_lending.services.reports.portfolio.loan_disbursement_report";

    const params = new URLSearchParams();

    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (accessToken) params.append("sid", accessToken);
    if (filter) params.append("searchParam", filter);
    if (page) params.append("page", page);
    if (page_size) params.append("page_size", page_size);
    if (product) params.append("loan_type", product);
    if (partnerName) params.append("partner_name", partnerName);
    if (channel) params.append("payment_method", channel);
    if (department) params.append("department", department);

    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getDisbursements::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getDisbursements::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);


export const getLoanPortfolio = createAsyncThunk(
  "dashboard/getLoanPortfolio",
  async ({
    page = 1,
    page_size = 10,
    filter = null,
    accessToken = null,
    startDate = null,
    endDate = null,
    status = null,
    product = null,
    partnerName = null,
    department = null,
    arrears = false,
    deductions = false,
    active_loans = false
  } = {}) => {

    if (!accessToken) {
      return;
    }

    const baseMethod = "partner_lending.services.reports.portfolio.loan_portfolio_report";

    const params = new URLSearchParams();

    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (deductions == true) params.append("deductions", deductions);
    if (accessToken) params.append("sid", accessToken);
    if (filter) params.append("searchParam", filter);
    if (page) params.append("page", page);
    if (page_size) params.append("page_size", page_size);
    if (product) params.append("loan_type", product);
    if (status) params.append("repayment_status", status);
    if (partnerName) params.append("partner_name", partnerName);
    if (department) params.append("department", department);
    if (arrears == true) params.append("arrears", arrears);
    if (active_loans == true) params.append("active_loans", active_loans);

    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getLoanPortfolio::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getLoanPortfolio::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);


const reportSlice = createSlice({
  name: "report",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder

    // getFailedPayments Data
      .addCase(getFailedPayments.pending, (state) => {
        state.getFailedPaymentsStatus = "loading";
      })
      .addCase(getFailedPayments.rejected, (state) => {
        state.getFailedPaymentsStatus = "rejected";
      })
      .addCase(getFailedPayments.fulfilled, (state, action) => {
        state.getFailedPaymentsStatus = "fulfilled";
        state.getFailedPayments = action.payload;
      })

      //getLPOs
      .addCase(getLPOs.pending, (state) => {
        state.getLPOsStatus = "loading";
      })
      .addCase(getLPOs.rejected, (state) => {
        state.getLPOsStatus = "rejected";
      })
      .addCase(getLPOs.fulfilled, (state, action) => {
        state.getLPOsStatus = "fulfilled";
        state.getLPOs = action.payload;
      })

    // getDisbursements Data
      .addCase(getDisbursements.pending, (state) => {
        state.getDisbursementsStatus = "loading";
      })
      .addCase(getDisbursements.rejected, (state) => {
        state.getDisbursementsStatus = "rejected";
      })
      .addCase(getDisbursements.fulfilled, (state, action) => {
        state.getDisbursementsStatus = "fulfilled";
        state.getDisbursements = action.payload;
      })

      // getTATReport Data
      .addCase(getTATReport.pending, (state) => {
        state.getTATReportStatus = "loading";
      })
      .addCase(getTATReport.rejected, (state) => {
        state.getTATReportStatus = "rejected";
      })
      .addCase(getTATReport.fulfilled, (state, action) => {
        state.getTATReportStatus = "fulfilled";
        state.getTATReport = action.payload;
      })

      // getArrearsReport Data
      .addCase(getArrearsReport.pending, (state) => {
        state.getArrearsReportStatus = "loading";
      })
      .addCase(getArrearsReport.rejected, (state) => {
        state.getArrearsReportStatus = "rejected";
      })
      .addCase(getArrearsReport.fulfilled, (state, action) => {
        state.getArrearsReportStatus = "fulfilled";
        state.getArrearsReport = action.payload;
      })

      // getMissedDeductions Data
      .addCase(getMissedDeductions.pending, (state) => {
        state.getMissedDeductionsStatus = "loading";
      })
      .addCase(getMissedDeductions.rejected, (state) => {
        state.getMissedDeductionsStatus = "rejected";
      })
      .addCase(getMissedDeductions.fulfilled, (state, action) => {
        state.getMissedDeductionsStatus = "fulfilled";
        state.getMissedDeductions = action.payload;
      })

      // getUnallocatedRepayments Data
      .addCase(getUnallocatedRepayments.pending, (state) => {
        state.getUnallocatedRepaymentsStatus = "loading";
      })
      .addCase(getUnallocatedRepayments.rejected, (state) => {
        state.getUnallocatedRepaymentsStatus = "rejected";
      })
      .addCase(getUnallocatedRepayments.fulfilled, (state, action) => {
        state.getUnallocatedRepaymentsStatus = "fulfilled";
        state.getUnallocatedRepayments = action.payload;
      })

      // getInvoices Data 
      .addCase(getInvoices.pending, (state) => {
        state.getInvoicesStatus = "loading";
      })
      .addCase(getInvoices.rejected, (state) => {
        state.getInvoicesStatus = "rejected";
      })
      .addCase(getInvoices.fulfilled, (state, action) => {
        state.getInvoicesStatus = "fulfilled";
        state.getInvoices = action.payload;
      })

      // reportss Data
      .addCase(getLoanPortfolio.pending, (state) => {
        state.getLoanPortfolioStatus = "loading";
      })
      .addCase(getLoanPortfolio.rejected, (state) => {
        state.getLoanPortfolioStatus = "rejected";
      })
      .addCase(getLoanPortfolio.fulfilled, (state, action) => {
        state.getLoanPortfolioStatus = "fulfilled";
        state.getLoanPortfolio = action.payload;
      })

      // getCustomers Data
      .addCase(getCustomers.pending, (state) => {
        state.getCustomersStatus = "loading";
      })
      .addCase(getCustomers.rejected, (state) => {
        state.getCustomersStatus = "rejected";
      })
      .addCase(getCustomers.fulfilled, (state, action) => {
        state.getCustomersStatus = "fulfilled";
        state.getCustomers = action.payload;
      })

      // getRunningBalance Data
      .addCase(getRunningBalance.pending, (state) => {
        state.getRunningBalanceStatus = "loading";
      })
      .addCase(getRunningBalance.rejected, (state) => {
        state.getRunningBalanceStatus = "rejected";
      })
      .addCase(getRunningBalance.fulfilled, (state, action) => {
        state.getRunningBalanceStatus = "fulfilled";
        state.getRunningBalance = action.payload;
      })

      // getRepayments Data
      .addCase(getRepayments.pending, (state) => {
        state.getRepaymentsStatus = "loading";
      })
      .addCase(getRepayments.rejected, (state) => {
        state.getRepaymentsStatus = "rejected";
      })
      .addCase(getRepayments.fulfilled, (state, action) => {
        state.getRepaymentsStatus = "fulfilled";
        state.getRepayments = action.payload;
      });
  },
});

export default reportSlice.reducer;
