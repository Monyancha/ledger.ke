import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import getLogger from "@/lib/shared/logger";

const logger = getLogger("Dashboard");
const API_URL = process.env.NEXT_PUBLIC_API_URL;

const initialState = {
  getDashboard: null,
  getDashboardStatus: "idle",

  getDashboardLoans: null,
  getDashboardLoansStatus: "idle",

  // Separate state for comparison data
  getDashboardLoansComparison: null,
  getDashboardLoansComparisonStatus: "idle",

  getDashboardCustomer: null,
  getDashboardCustomerStatus: "idle",

  getDashboardPayments: null,
  getDashboardPaymentsStatus: "idle",

  getDashboardRevenue: null,
  getDashboardRevenueStatus: "idle",

};

// getDashboardPayments
export const getDashboardPayments = createAsyncThunk(
  "dashboard/getDashboardPayments",
  async ({
    page = null,
    accessToken = null,
    startDate = null,
    endDate = null,
  } = {}) => {
    if (!accessToken) {
      return;
    }

    const baseMethod = page
      ? page
      : "partner_lending.services.reports.payment_analytics.payment_analytics";

    const params = new URLSearchParams();

    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (accessToken) params.append("sid", accessToken);

    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getDashboardPayments::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getDashboardPayments::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);


export const getDashboard = createAsyncThunk(
  "dashboard/getDashboard",
  async ({
    page = null,
    accessToken = null,
    startDate = null,
    endDate = null,
  } = {}) => {
    if (!accessToken) {
      return;
    }

    const baseMethod = page
      ? page
      : "partner_lending.services.reports.dashboard.get_loan_portfolio_trends";

    const params = new URLSearchParams();

    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (accessToken) params.append("sid", accessToken);


    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getDashboard::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getDashboard::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);



export const getDashboardLoans = createAsyncThunk(
  "dashboard/getDashboardLoans",
  async ({
    page = null,
    accessToken = null,
    startDate = null,
    endDate = null,
  } = {}) => {
    if (!accessToken) {
      return;
    }

    const baseMethod = page
      ? page
      : "partner_lending.services.reports.portfolio.get_loan_portfolio_breakdown";

    const params = new URLSearchParams();

    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (accessToken) params.append("sid", accessToken);


    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getDashboardLoans::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getDashboardLoans::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);

// Separate thunk for comparison data to avoid Redux state conflicts
export const getDashboardLoansComparison = createAsyncThunk(
  "dashboard/getDashboardLoansComparison",
  async ({
    page = null,
    accessToken = null,
    startDate = null,
    endDate = null,
  } = {}) => {
    if (!accessToken) {
      return;
    }

    const baseMethod = page
      ? page
      : "partner_lending.services.reports.portfolio.get_loan_portfolio_breakdown";

    const params = new URLSearchParams();

    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (accessToken) params.append("sid", accessToken);

    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getDashboardLoansComparison::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getDashboardLoansComparison::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);

// getDashboardCustomer
export const getDashboardCustomer = createAsyncThunk(
  "dashboard/getDashboardCustomer",
  async ({
    page = null,
    accessToken = null,
    startDate = null,
    endDate = null,
  } = {}) => {
    if (!accessToken) {
      return;
    }

    const baseMethod = page
      ? page
      : "partner_lending.services.reports.customer_insight.customers_insight";

    const params = new URLSearchParams();

    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (accessToken) params.append("sid", accessToken);


    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getDashboardCustomer::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getDashboardCustomer::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);



const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      // Tenants Data
      .addCase(getDashboard.pending, (state) => {
        state.getDashboardStatus = "loading";
      })
      .addCase(getDashboard.rejected, (state) => {
        state.getDashboardStatus = "rejected";
      })
      .addCase(getDashboard.fulfilled, (state, action) => {
        state.getDashboardStatus = "fulfilled";
        state.getDashboard = action.payload;
      })

      // getDashboardPayments
      .addCase(getDashboardPayments.pending, (state) => {
        state.getDashboardPaymentsStatus = "loading";
      })
      .addCase(getDashboardPayments.rejected, (state) => {
        state.getDashboardPaymentsStatus = "rejected";
      })
      .addCase(getDashboardPayments.fulfilled, (state, action) => {
        state.getDashboardPaymentsStatus = "fulfilled";
        state.getDashboardPayments = action.payload;
      })

      // getDashboardCustomer
      .addCase(getDashboardCustomer.pending, (state) => {
        state.getDashboardCustomerStatus = "loading";
      })
      .addCase(getDashboardCustomer.rejected, (state) => {
        state.getDashboardCustomerStatus = "rejected";
      })
      .addCase(getDashboardCustomer.fulfilled, (state, action) => {
        state.getDashboardCustomerStatus = "fulfilled";
        state.getDashboardCustomer = action.payload;
      })

      // Loans Data
      .addCase(getDashboardLoans.pending, (state) => {
        state.getDashboardLoansStatus = "loading";
      })
      .addCase(getDashboardLoans.rejected, (state) => {
        state.getDashboardLoansStatus = "rejected";
      })
      .addCase(getDashboardLoans.fulfilled, (state, action) => {
        state.getDashboardLoansStatus = "fulfilled";
        state.getDashboardLoans = action.payload;
      })

      // Loans Comparison Data
      .addCase(getDashboardLoansComparison.pending, (state) => {
        state.getDashboardLoansComparisonStatus = "loading";
      })
      .addCase(getDashboardLoansComparison.rejected, (state) => {
        state.getDashboardLoansComparisonStatus = "rejected";
      })
      .addCase(getDashboardLoansComparison.fulfilled, (state, action) => {
        state.getDashboardLoansComparisonStatus = "fulfilled";
        state.getDashboardLoansComparison = action.payload;
      });
  },
});

export default dashboardSlice.reducer;
