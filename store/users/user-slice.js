import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import getLogger from "@/lib/shared/logger";

const logger = getLogger("Users");
const API_URL = process.env.NEXT_PUBLIC_API_URL;

const initialState = {
  getCustomers: null,
  getCustomersStatus: "idle",


  // get users
  getUsers: null,
  getUsersStatus: "idle",

  // get All Customers
  getAllCustomers: null,
  getAllCustomersStatus: "idle",

  getAgents: null,
  getAgentsStatus: "idle",

  getSingleUser: null,
  getSingleUserStatus: "idle",
};

// getSingleUser
export const getSingleUser = createAsyncThunk(
  "dashboard/getSingleUser",
  async ({ page = null, accessToken = null, item_id = null } = {}) => {
    if (!accessToken) {
      return;
    }

    let url = undefined;
    if (page) {
      url = page + "&";
    } else {
      url = `${API_URL}/users/${item_id}?`;
    }

    const startTime = new Date();
    logger.log("getSingleUser::BEGIN");
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${accessToken} `,
        Accept: "application/json",
      },
    }).then(async (response) => {
      const data = await response.json();
      const endTime = new Date();
      const seconds = endTime.getTime() - startTime.getTime();
      logger.log("getSingleUser::END", { took: seconds, data });

      if (!response.ok) {
        throw data;
      }

      return data;
    });

    return response;
  }
);


// export agents
export const getAgents = createAsyncThunk(
  "dashboard/getAgents",
  async ({ page = null, accessToken = null } = {}) => {
    if (!accessToken) {
      return;
    }

    let url = undefined;
    if (page) {
      url = page + "&";
    } else {
      url = `${API_URL}/users/agents?`;
    }

    const startTime = new Date();
    logger.log("getAgents::BEGIN");
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${accessToken} `,
        Accept: "application/json",
      },
    }).then(async (response) => {
      const data = await response.json();
      const endTime = new Date();
      const seconds = endTime.getTime() - startTime.getTime();
      logger.log("getAgents::END", { took: seconds, data });

      if (!response.ok) {
        throw data;
      }

      return data;
    });

    return response;
  }
);

//export
export  const getAllCustomers = createAsyncThunk(
    "dashboard/getAllCustomers",
    async ({ page = null, accessToken = null } = {}) => {
      if (!accessToken) {
        return;
      }
  
      let url = undefined;
      if (page) {
        url = page + "&";
      } else {
        url = `${API_URL}/customers/all?`;
      }
  
      const startTime = new Date();
      logger.log("getAllCustomers::BEGIN");
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${accessToken} `,
          Accept: "application/json",
        },
      }).then(async (response) => {
        const data = await response.json();
        const endTime = new Date();
        const seconds = endTime.getTime() - startTime.getTime();
        logger.log("getAllCustomers::END", { took: seconds, data });
  
        if (!response.ok) {
          throw data;
        }
  
        return data;
      });
  
      return response;
    }
  );

export const getUsers = createAsyncThunk(
  "dashboard/getUsers",
  async ({ page = null, accessToken = null } = {}) => {
    if (!accessToken) {
      return;
    }

    let url = undefined;
    if (page) {
      url = page + "&";
    } else {
      url = `${API_URL}/users?`;
    }

    const startTime = new Date();
    logger.log("getUsers::BEGIN");
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${accessToken} `,
        Accept: "application/json",
      },
    }).then(async (response) => {
      const data = await response.json();
      const endTime = new Date();
      const seconds = endTime.getTime() - startTime.getTime();
      logger.log("getUsers::END", { took: seconds, data });

      if (!response.ok) {
        throw data;
      }

      return data;
    });

    return response;
  }
);

export const getCustomers = createAsyncThunk(
    "dashboard/getCustomers",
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
        url = `${API_URL}/customers?`;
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
      logger.log("getCustomers::BEGIN");
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${accessToken} `,
          Accept: "application/json",
        },
      }).then(async (response) => {
        const data = await response.json();
        const endTime = new Date();
        const seconds = endTime.getTime() - startTime.getTime();
        logger.log("getCustomers::END", { took: seconds, data });
  
        if (!response.ok) {
          throw data;
        }
  
        return data;
      });
  
      return response;
    }
  );


const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      // Tenants Data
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

      // getSingleUser
      .addCase(getSingleUser.pending, (state) => {
        state.getSingleUserStatus = "loading";
      })
      .addCase(getSingleUser.rejected, (state) => {
        state.getSingleUserStatus = "rejected";
      })
      .addCase(getSingleUser.fulfilled, (state, action) => {
        state.getSingleUserStatus = "fulfilled";
        state.getSingleUser = action.payload;
      })

      // get agents
      .addCase(getAgents.pending, (state) => {
        state.getAgentsStatus = "loading";
      })
      .addCase(getAgents.rejected, (state) => {
        state.getAgentsStatus = "rejected";
      })
      .addCase(getAgents.fulfilled, (state, action) => {
        state.getAgentsStatus = "fulfilled";
        state.getAgents = action.payload;
      })

      // get all customers
      .addCase(getAllCustomers.pending, (state) => {
        state.getAllCustomersStatus = "loading";
      })
      .addCase(getAllCustomers.rejected, (state) => {
        state.getAllCustomersStatus = "rejected";
      })
      .addCase(getAllCustomers.fulfilled, (state, action) => {
        state.getAllCustomersStatus = "fulfilled";
        state.getAllCustomers = action.payload;
      })

      // get users
      .addCase(getUsers.pending, (state) => {
        state.getUsersStatus = "loading";
      })
      .addCase(getUsers.rejected, (state) => {
        state.getUsersStatus = "rejected";
      })
      .addCase(getUsers.fulfilled, (state, action) => {
        state.getUsersStatus = "fulfilled";
        state.getUsers = action.payload;
      });
  },
});

export default userSlice.reducer;
