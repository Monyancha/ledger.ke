import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import getLogger from "@/lib/shared/logger";

const logger = getLogger("Setting");
const API_URL = process.env.NEXT_PUBLIC_API_URL;

const initialState = {
  getSettings: null,
  getSettingsStatus: "idle",

};


export const getSettings = createAsyncThunk(
    "settings/getSettings",
    async ({
      page = null,
      accessToken = null,
    } = {}) => {

      if(!accessToken){
        return;
      }
  
      let url = undefined;
      if (page) {
        url = page + "&";
      } else {
        url = `${API_URL}/settings?`;
      }
  
      const params = {};

  
      url += new URLSearchParams(params);
  
      const startTime = new Date();
      logger.log("getSettings::BEGIN");
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${accessToken} `,
          Accept: "application/json",
        },
      }).then(async (response) => {
        const data = await response.json();
        const endTime = new Date();
        const seconds = endTime.getTime() - startTime.getTime();
        logger.log("getSettings::END", { took: seconds, data });
  
        if (!response.ok) {
          throw data;
        }
  
        return data;
      });
  
      return response;
    }
  );


const settingSlice = createSlice({
  name: "setting",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder

      // Settings Data
      .addCase(getSettings.pending, (state) => {
        state.getSettingsStatus = "loading";
      })
      .addCase(getSettings.rejected, (state) => {
        state.getSettingsStatus = "rejected";
      })
      .addCase(getSettings.fulfilled, (state, action) => {
        state.getSettingsStatus = "fulfilled";
        state.getSettings = action.payload;
      });
  },
});

export default settingSlice.reducer;
