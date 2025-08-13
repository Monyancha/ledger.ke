import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import getLogger from "@/lib/shared/logger";
import { get } from "http";

const logger = getLogger("Loan");

const initialState = {
  getLoanList: null,
  getLoanListStatus: "idle",

  getLoanDetails: null,
  getLoanDetailsStatus: "idle",

  getLoanApprovalTAT: null,
  getLoanApprovalTATStatus: "idle",
};

// getLoanApprovalTAT:
export const getLoanApprovalTAT = createAsyncThunk(
  "loan/getLoanApprovalTAT",
  async ({
    accessToken = null,
    startDate = null,
    endDate = null,
    department = null,
    pageSize = 10,
    page = 1,
    searchParam = null,
    loan_type = null,
    repayment_status = null,
    partner_name = null,
  } = {}) => {
    if (!accessToken) {
      return;
    }

    const baseMethod = "partner_lending.services.reports.loan.get_loan_approval_tat";

    const params = new URLSearchParams();
    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (accessToken) params.append("sid", accessToken);
    if (department) params.append("department", department);
    if (searchParam) params.append("searchParam", searchParam);
    if (loan_type) params.append("loan_type", loan_type);
    if (repayment_status) params.append("repayment_status", repayment_status);
    if (partner_name) params.append("partner_name", partner_name);
    if (page) params.append("page", page);
    if (pageSize) params.append("page_size", pageSize);

    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getLoanApprovalTAT::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getLoanApprovalTAT::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);


// getLoanDetails:
export const getLoanDetails = createAsyncThunk(
  "loan/getLoanDetails",
  async ({ loanId, accessToken }) => {
    if (!loanId || !accessToken) {
      return;
    }

    const baseMethod = "partner_lending.services.reports.loan.loan_details";
    const params = new URLSearchParams({
      sid: accessToken,
      loan_id: loanId,
    });

    const urlPath = `/${baseMethod}?${params.toString()}`;

    const startTime = new Date();
    logger.log("getLoanDetails::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getLoanDetails::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);


export const getLoanList = createAsyncThunk(
  "loan/getLoanList",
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
  } = {}) => {

    if (!accessToken) {
      return;
    }


    const baseMethod = "partner_lending.services.reports.loan.loan_list";

    const params = new URLSearchParams();

    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (accessToken) params.append("sid", accessToken);
    if (filter) params.append("searchParam", filter);
    if (page) params.append("page", page);
    if (page_size) params.append("page_size", page_size);
    if (product) params.append("loan_type", product);
    if (status) params.append("repayment_status", status);
    if (partnerName) params.append("partner_name", partnerName);
    if (department) params.append("department", department);
    if (arrears == true) params.append("arrears", arrears);

    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getLoanList::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getLoanList::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);


const loanSlice = createSlice({
  name: "loan",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      // Tenants Data
      .addCase(getLoanList.pending, (state) => {
        state.getLoanListStatus = "loading";
      })
      .addCase(getLoanList.rejected, (state) => {
        state.getLoanListStatus = "rejected";
      })
      .addCase(getLoanList.fulfilled, (state, action) => {
        state.getLoanListStatus = "fulfilled";
        state.getLoanList = action.payload;
      })

      // Loan Approval TAT
      .addCase(getLoanApprovalTAT.pending, (state) => {
        state.getLoanApprovalTATStatus = "loading";
      })
      .addCase(getLoanApprovalTAT.rejected, (state) => {
        state.getLoanApprovalTATStatus = "rejected";
      })
      .addCase(getLoanApprovalTAT.fulfilled, (state, action) => {
        state.getLoanApprovalTATStatus = "fulfilled";
        state.getLoanApprovalTAT = action.payload;
      })

      // Loan Details
      .addCase(getLoanDetails.pending, (state) => {
        state.getLoanDetailsStatus = "loading";
      })
      .addCase(getLoanDetails.rejected, (state) => {
        state.getLoanDetailsStatus = "rejected";
      })
      .addCase(getLoanDetails.fulfilled, (state, action) => {
        state.getLoanDetailsStatus = "fulfilled";
        state.getLoanDetails = action.payload;
      });
  },
});

export default loanSlice.reducer;
