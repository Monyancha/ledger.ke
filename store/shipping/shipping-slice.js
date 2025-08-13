import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import getLogger from "@/lib/shared/logger";

const logger = getLogger("Shipping");
const API_URL = process.env.NEXT_PUBLIC_API_URL;

const initialState = {
  getWarehouses: null,
  getWarehousesStatus: "idle",

  // shipments
  getShipments: null,
  getShipmentsStatus: "idle",

  //get containers
  getContainers: null,
  getContainersStatus: "idle",

  // get all containers
  getContainersAll: null,
  getContainersAllStatus: "idle",

  //getSingleShipment
  getSingleShipment: null,
  getSingleShipmentStatus: "idle",

  // getShipmentTimeline
  getShipmentTimeline: null,
  getShipmentTimelineStatus: "idle",

  // getQuotations
  getQuotations: null,
  getQuotationsStatus: "idle",

  // getVoyages
  getVoyages: null,
  getVoyagesStatus: "idle",

  // getLocations
  getLocations: null,
  getLocationsStatus: "idle",
};

// getLocations
export const getLocations = createAsyncThunk(
  "shipping/getLocations",
  async ({ page = null, filter = null, accessToken = null } = {}) => {
    if (!accessToken) {
      return;
    }

    let url = undefined;
    if (page) {
      url = page + "&";
    } else {
      url = `${API_URL}/locations?`;
    }

    const params = {};

    if (filter) {
      params["filter"] = filter;
    }

    url += new URLSearchParams(params);

    const startTime = new Date();
    logger.log("getLocations::BEGIN");
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${accessToken} `,
        Accept: "application/json",
      },
    }).then(async (response) => {
      const data = await response.json();
      const endTime = new Date();
      const seconds = endTime.getTime() - startTime.getTime();
      logger.log("getLocations::END", { took: seconds, data });

      if (!response.ok) {
        throw data;
      }

      return data;
    });

    return response;
  }
);

// getVoyages
export const getVoyages = createAsyncThunk(
  "shipping/getVoyages",
  async ({ page = null, filter = null, accessToken = null } = {}) => {
    if (!accessToken) {
      return;
    }

    let url = undefined;
    if (page) {
      url = page + "&";
    } else {
      url = `${API_URL}/voyages?`;
    }

    const params = {};

    if (filter) {
      params["filter"] = filter;
    }

    url += new URLSearchParams(params);

    const startTime = new Date();
    logger.log("getVoyages::BEGIN");
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${accessToken} `,
        Accept: "application/json",
      },
    }).then(async (response) => {
      const data = await response.json();
      const endTime = new Date();
      const seconds = endTime.getTime() - startTime.getTime();
      logger.log("getVoyages::END", { took: seconds, data });

      if (!response.ok) {
        throw data;
      }

      return data;
    });

    return response;
  }
);

// getQuotations
export const getQuotations = createAsyncThunk(
  "shipping/getQuotations",
  async ({ page = null, filter = null, accessToken = null } = {}) => {
    if (!accessToken) {
      return;
    }

    let url = undefined;
    if (page) {
      url = page + "&";
    } else {
      url = `${API_URL}/quotations?`;
    }

    const params = {};

    if (filter) {
      params["filter"] = filter;
    }

    url += new URLSearchParams(params);

    const startTime = new Date();
    logger.log("getQuotations::BEGIN");
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${accessToken} `,
        Accept: "application/json",
      },
    }).then(async (response) => {
      const data = await response.json();
      const endTime = new Date();
      const seconds = endTime.getTime() - startTime.getTime();
      logger.log("getQuotations::END", { took: seconds, data });

      if (!response.ok) {
        throw data;
      }

      return data;
    });

    return response;
  }
);


// getShipmentTimeline
export const getShipmentTimeline = createAsyncThunk(
  "shipping/getShipmentTimeline",
  async ({ item_id = null, accessToken = null } = {}) => {
    if (!item_id || !accessToken) {
      return;
    }

    const url = `${API_URL}/shipments/timeline/${item_id}`;

    const startTime = new Date();
    logger.log("getShipmentTimeline::BEGIN");
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${accessToken} `,
        Accept: "application/json",
      },
    }).then(async (response) => {
      const data = await response.json();
      const endTime = new Date();
      const seconds = endTime.getTime() - startTime.getTime();
      logger.log("getShipmentTimeline::END", { took: seconds, data });

      if (!response.ok) {
        throw data;
      }

      return data;
    });

    return response;
  }
);

// export
export const getContainersAll = createAsyncThunk(
  "shipping/getContainersAll",
  async ({ page = null, filter = null, accessToken = null } = {}) => {
    if (!accessToken) {
      return;
    }

    let url = undefined;
    if (page) {
      url = page + "&";
    } else {
      url = `${API_URL}/containers/all?`;
    }

    const params = {};

    if (filter) {
      params["filter"] = filter;
    }

    url += new URLSearchParams(params);

    const startTime = new Date();
    logger.log("getContainersAll::BEGIN");
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${accessToken} `,
        Accept: "application/json",
      },
    }).then(async (response) => {
      const data = await response.json();
      const endTime = new Date();
      const seconds = endTime.getTime() - startTime.getTime();
      logger.log("getContainersAll::END", { took: seconds, data });

      if (!response.ok) {
        throw data;
      }

      return data;
    });

    return response;
  }
);

//export
export const getSingleShipment = createAsyncThunk(
  "shipping/getSingleShipment",
  async ({ item_id = null, accessToken = null } = {}) => {
    if (!item_id || !accessToken) {
      return;
    }

    const url = `${API_URL}/shipments/${item_id}`;

    const startTime = new Date();
    logger.log("getSingleShipment::BEGIN");
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${accessToken} `,
        Accept: "application/json",
      },
    }).then(async (response) => {
      const data = await response.json();
      const endTime = new Date();
      const seconds = endTime.getTime() - startTime.getTime();
      logger.log("getSingleShipment::END", { took: seconds, data });

      if (!response.ok) {
        throw data;
      }

      return data;
    });

    return response;
  }
);

// export
  export const getContainers = createAsyncThunk(
    "shipping/getContainers",
    async ({ page = null, filter = null, accessToken = null } = {}) => {
      if(!accessToken){
        return;
      }
  
      let url = undefined;
      if (page) {
        url = page + "&";
      } else {
        url = `${API_URL}/containers?`;
      }
  
      const params = {};
  
      if (filter) {
        params["filter"] = filter;
      }
  
      url += new URLSearchParams(params);
  
      const startTime = new Date();
      logger.log("getContainers::BEGIN");
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${accessToken} `,
          Accept: "application/json",
        },
      }).then(async (response) => {
        const data = await response.json();
        const endTime = new Date();
        const seconds = endTime.getTime() - startTime.getTime();
        logger.log("getContainers::END", { took: seconds, data });
  
        if (!response.ok) {
          throw data;
        }
  
        return data;
      });
  
      return response;
    }
  );


export const getShipments = createAsyncThunk(
  "shipping/getShipments",
  async ({
    page = null,
    filter = null,
    customer = null,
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
      url = `${API_URL}/shipments?`;
    }

    const params = {};

    if (filter) {
      params["filter"] = filter;
    }

    if (customer) {
      params["customer"] = customer;
    }

    if (startDate) {
      params["start_date"] = startDate;
    }
    if (endDate) {
      params["end_date"] = endDate;
    }

    url += new URLSearchParams(params);

    const startTime = new Date();
    logger.log("getShipments::BEGIN");
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${accessToken} `,
        Accept: "application/json",
      },
    }).then(async (response) => {
      const data = await response.json();
      const endTime = new Date();
      const seconds = endTime.getTime() - startTime.getTime();
      logger.log("getShipments::END", { took: seconds, data });

      if (!response.ok) {
        throw data;
      }

      return data;
    });

    return response;
  }
);

export const getWarehouses = createAsyncThunk(
    "shipping/getWarehouses",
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
        url = `${API_URL}/warehouses?`;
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
      logger.log("getWarehouses::BEGIN");
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${accessToken} `,
          Accept: "application/json",
        },
      }).then(async (response) => {
        const data = await response.json();
        const endTime = new Date();
        const seconds = endTime.getTime() - startTime.getTime();
        logger.log("getWarehouses::END", { took: seconds, data });
  
        if (!response.ok) {
          throw data;
        }
  
        return data;
      });
  
      return response;
    }
  );


const shippingSlice = createSlice({
  name: "shipping",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      // Data
      .addCase(getWarehouses.pending, (state) => {
        state.getWarehousesStatus = "loading";
      })
      .addCase(getWarehouses.rejected, (state) => {
        state.getWarehousesStatus = "rejected";
      })
      .addCase(getWarehouses.fulfilled, (state, action) => {
        state.getWarehousesStatus = "fulfilled";
        state.getWarehouses = action.payload;
      })

      // Locations
      .addCase(getLocations.pending, (state) => {
        state.getLocationsStatus = "loading";
      })
      .addCase(getLocations.rejected, (state) => {
        state.getLocationsStatus = "rejected";
      })
      .addCase(getLocations.fulfilled, (state, action) => {
        state.getLocationsStatus = "fulfilled";
        state.getLocations = action.payload;
      })

      // Quotations
      .addCase(getQuotations.pending, (state) => {
        state.getQuotationsStatus = "loading";
      })
      .addCase(getQuotations.rejected, (state) => {
        state.getQuotationsStatus = "rejected";
      })
      .addCase(getQuotations.fulfilled, (state, action) => {
        state.getQuotationsStatus = "fulfilled";
        state.getQuotations = action.payload;
      })

      // getContainersAll
      .addCase(getContainersAll.pending, (state) => {
        state.getContainersAllStatus = "loading";
      })
      .addCase(getContainersAll.rejected, (state) => {
        state.getContainersAllStatus = "rejected";
      })
      .addCase(getContainersAll.fulfilled, (state, action) => {
        state.getContainersAllStatus = "fulfilled";
        state.getContainersAll = action.payload;
      })

      //getSingleShipment
      .addCase(getSingleShipment.pending, (state) => {
        state.getSingleShipmentStatus = "loading";
      })
      .addCase(getSingleShipment.rejected, (state) => {
        state.getSingleShipmentStatus = "rejected";
      })
      .addCase(getSingleShipment.fulfilled, (state, action) => {
        state.getSingleShipmentStatus = "fulfilled";
        state.getSingleShipment = action.payload;
      })

      //getVoyages
      .addCase(getVoyages.pending, (state) => {
        state.getVoyagesStatus = "loading";
      })
      .addCase(getVoyages.rejected, (state) => {
        state.getVoyagesStatus = "rejected";
      })
      .addCase(getVoyages.fulfilled, (state, action) => {
        state.getVoyagesStatus = "fulfilled";
        state.getVoyages = action.payload;
      })

      //getSingleShipment
      .addCase(getShipmentTimeline.pending, (state) => {
        state.getShipmentTimelineStatus = "loading";
      })
      .addCase(getShipmentTimeline.rejected, (state) => {
        state.getShipmentTimelineStatus = "rejected";
      })
      .addCase(getShipmentTimeline.fulfilled, (state, action) => {
        state.getShipmentTimelineStatus = "fulfilled";
        state.getShipmentTimeline = action.payload;
      })

      // Containers
      .addCase(getContainers.pending, (state) => {
        state.getContainersStatus = "loading";
      })
      .addCase(getContainers.rejected, (state) => {
        state.getContainersStatus = "rejected";
      })
      .addCase(getContainers.fulfilled, (state, action) => {
        state.getContainersStatus = "fulfilled";
        state.getContainers = action.payload;
      })

      .addCase(getShipments.pending, (state) => { 
        state.getShipmentsStatus = "loading";
      })
      .addCase(getShipments.rejected, (state) => {
        state.getShipmentsStatus = "rejected";
      })
      .addCase(getShipments.fulfilled, (state, action) => {
        state.getShipmentsStatus = "fulfilled";
        state.getShipments = action.payload;
      });

  },
});

export default shippingSlice.reducer;
