import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import getLogger from "@/lib/shared/logger";

const logger = getLogger("Notification");
const API_URL = process.env.NEXT_PUBLIC_API_URL;

const initialState = {
  getNotification: null,
  getNotificationStatus: "idle",

  getShipmentNotification: null,
  getShipmentNotificationStatus: "idle",

  getNotificationsData: null,
  getNotificationsDataStatus: "idle",

};

//getNotificationsData
export const getNotificationsData = createAsyncThunk(
    "dashboard/getNotificationsData",
    async ({
      page = null,
      filter = null,
      accessToken = null,
      startDate = null,
      endDate = null,
    } = {}) => {

      if(!accessToken){
        return;
      }
  
      let url = undefined;
      if (page) {
        url = page + "&";
      } else {
        url = `${API_URL}/notifications/data?`;
      }
  
      const params = {};

      if (filter) {
        params["filter"] = filter;
      }

      if (startDate) {
        params["start_date"] = startDate;
      }
      if (endDate) {
        params["end_date"] = endDate;
      }
  
      url += new URLSearchParams(params);
  
      const startTime = new Date();
      logger.log("getNotificationsData::BEGIN");
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${accessToken} `,
          Accept: "application/json",
        },
      }).then(async (response) => {
        const data = await response.json();
        const endTime = new Date();
        const seconds = endTime.getTime() - startTime.getTime();
        logger.log("getNotificationsData::END", { took: seconds, data });
  
        if (!response.ok) {
          throw data;
        }
  
        return data;
      });
  
      return response;
    }
  );


//getShipmentNotification
export const getShipmentNotification = createAsyncThunk(
    "dashboard/getShipmentNotification",
    async ({
      page = null,
      filter = null,
      item_id = null,
      accessToken = null,
      startDate = null,
      endDate = null,
    } = {}) => {

      if(!accessToken){
        return;
      }
  
      let url = undefined;
      if (page) {
        url = page + "&";
      } else {
        url = `${API_URL}/notifications/shipment/${item_id}?`;
      }
  
      const params = {};

      if (filter) {
        params["filter"] = filter;
      }

      if (startDate) {
        params["start_date"] = startDate;
      }
      if (endDate) {
        params["end_date"] = endDate;
      }
  
      url += new URLSearchParams(params);
  
      const startTime = new Date();
      logger.log("getShipmentNotification::BEGIN");
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${accessToken} `,
          Accept: "application/json",
        },
      }).then(async (response) => {
        const data = await response.json();
        const endTime = new Date();
        const seconds = endTime.getTime() - startTime.getTime();
        logger.log("getShipmentNotification::END", { took: seconds, data });
  
        if (!response.ok) {
          throw data;
        }
  
        return data;
      });
  
      return response;
    }
  );


export const getNotification = createAsyncThunk(
    "dashboard/getNotification",
    async ({
      page = null,
      filter = null,
      accessToken = null,
      startDate = null,
      endDate = null,
    } = {}) => {

      if(!accessToken){
        return;
      }
  
      let url = undefined;
      if (page) {
        url = page + "&";
      } else {
        url = `${API_URL}/notifications?`;
      }
  
      const params = {};

      if (filter) {
        params["filter"] = filter;
      }

      if (startDate) {
        params["start_date"] = startDate;
      }
      if (endDate) {
        params["end_date"] = endDate;
      }
  
      url += new URLSearchParams(params);
  
      const startTime = new Date();
      logger.log("getNotification::BEGIN");
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${accessToken} `,
          Accept: "application/json",
        },
      }).then(async (response) => {
        const data = await response.json();
        const endTime = new Date();
        const seconds = endTime.getTime() - startTime.getTime();
        logger.log("getNotification::END", { took: seconds, data });
  
        if (!response.ok) {
          throw data;
        }
  
        return data;
      });
  
      return response;
    }
  );


const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder

     //getShipmentNotification
     .addCase(getShipmentNotification.pending, (state) => {
        state.getShipmentNotificationStatus = "loading";
      })
      .addCase(getShipmentNotification.rejected, (state) => {
        state.getShipmentNotificationStatus = "rejected";
      })
      .addCase(getShipmentNotification.fulfilled, (state, action) => {
        state.getShipmentNotificationStatus = "fulfilled";
        state.getShipmentNotification = action.payload;
      })

      // getNotificationsData
      .addCase(getNotificationsData.pending, (state) => {
        state.getNotificationsDataStatus = "loading";
      })
      .addCase(getNotificationsData.rejected, (state) => {
        state.getNotificationsDataStatus = "rejected";
      })
      .addCase(getNotificationsData.fulfilled, (state, action) => {
        state.getNotificationsDataStatus = "fulfilled";
        state.getNotificationsData = action.payload;
      })

      // Tenants Data
      .addCase(getNotification.pending, (state) => {
        state.getNotificationStatus = "loading";
      })
      .addCase(getNotification.rejected, (state) => {
        state.getNotificationStatus = "rejected";
      })
      .addCase(getNotification.fulfilled, (state, action) => {
        state.getNotificationStatus = "fulfilled";
        state.getNotification = action.payload;
      });
  },
});

export default notificationSlice.reducer;
