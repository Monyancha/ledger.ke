import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import getLogger from "@/lib/shared/logger";

const logger = getLogger("Payment");
const API_URL = process.env.NEXT_PUBLIC_API_URL;

const initialState = {
  getPaymentDetails: null,
  getPaymentDetailsStatus: "idle",

  getPaymentList: null,
  getPaymentListStatus: "idle",
};

// getPaymentDetails
export const getPaymentDetails = createAsyncThunk(
  "payment/getPaymentDetails",
  async ({ paymentId = null, accessToken = null } = {}) => {
    if (!paymentId || !accessToken) {
      return;
    }

    const baseMethod = "partner_lending.services.reports.bulky_b2c_upload.get_bulk_payment";
    const params = new URLSearchParams();
    
    if (accessToken) params.append("sid", accessToken);
    if (paymentId) params.append("name", paymentId);

    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getPaymentDetails::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getPaymentDetails::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);

// getPaymentList
export const getPaymentList = createAsyncThunk(
  "payment/getPaymentList",
  async ({
    page = 1,
    filter = null,
    accessToken = null,
    startDate = null,
    endDate = null,
    status = null,
    serviceProvider = null,
    paymentMethod = null,
  } = {}) => {
    if (!accessToken) {
      return;
    }


    const baseMethod = "partner_lending.services.reports.bulky_b2c_upload.get_bulk_payments";
    const params = new URLSearchParams();

    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    if (accessToken) params.append("sid", accessToken);
    if (filter) params.append("searchParam", filter);
    if (page) params.append("page", page);
    if (status) params.append("payment_status", status);
    // if (serviceProvider) params.append("service_provider", serviceProvider);
    // if (paymentMethod) params.append("payment_method", paymentMethod);

    const urlPath =
      params.toString().length > 0
        ? `/${baseMethod}?${params.toString()}`
        : `/${baseMethod}`;

    const startTime = new Date();
    logger.log("getPaymentList::BEGIN");

    const response = await fetch(`/api/proxy?url=${encodeURIComponent(urlPath)}`);

    const data = await response.json();
    const endTime = new Date();
    const seconds = endTime.getTime() - startTime.getTime();
    logger.log("getPaymentList::END", { took: seconds, data });

    if (!response.ok) {
      throw data;
    }

    return data;
  }
);

const paymentSlice = createSlice({
  name: "payment",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      // getPaymentDetails
      .addCase(getPaymentDetails.pending, (state) => {
        state.getPaymentDetailsStatus = "loading";
      })
      .addCase(getPaymentDetails.rejected, (state) => {
        state.getPaymentDetailsStatus = "rejected";
      })
      .addCase(getPaymentDetails.fulfilled, (state, action) => {
        state.getPaymentDetailsStatus = "fulfilled";
        state.getPaymentDetails = action.payload;
      })

      // getPaymentList
      .addCase(getPaymentList.pending, (state) => {
        state.getPaymentListStatus = "loading";
      })
      .addCase(getPaymentList.rejected, (state) => {
        state.getPaymentListStatus = "rejected";
      })
      .addCase(getPaymentList.fulfilled, (state, action) => {
        state.getPaymentListStatus = "fulfilled";
        state.getPaymentList = action.payload;
      });
  },
});

export default paymentSlice.reducer;
