import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { DASHBOARD } from "@src/domain/constants"
import { IDashboardRequest, IUpdateAction } from "@src/domain/models/IDashboard"
import api from "@src/infra/api"
interface IFState {
  checkInit: number
  checkInitProduct: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
}
const initialState: IFState = {
  checkInitProduct: false,
  checkInit: 0,
  total: 0,
  pageIndex: 0,
  pageSize: 20,
  successfully: false
}

export const countVendorApi = createAsyncThunk<any, IDashboardRequest>(
  DASHBOARD.ACTION_TYPES.COUNT_VENDOR,
  async (params, thunkAPI) => {
    try {
      return await api.dashboardApi.countVendorApi()
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const updateActionApi = createAsyncThunk<any, IUpdateAction>(
  DASHBOARD.ACTION_TYPES.COUNT_VENDOR,
  async (params, thunkAPI) => {
    try {
      return await api.dashboardApi.updateActionApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const countPurchaseWatingApi = createAsyncThunk<any, IDashboardRequest>(
  DASHBOARD.ACTION_TYPES.COUNT_WATING_PURCHASE,
  async (params, thunkAPI) => {
    try {
      return await api.dashboardApi.countPurchaseWatingApi()
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const countOverviewApi = createAsyncThunk<any, IDashboardRequest>(
  DASHBOARD.ACTION_TYPES.COUNT_OVERVIEW,
  async (params, thunkAPI) => {
    try {
      return await api.dashboardApi.countOverviewApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const countPoByTypeApi = createAsyncThunk<any, IDashboardRequest>(
  DASHBOARD.ACTION_TYPES.COUNT_PO_BY_TYPE_API,
  async (params, thunkAPI) => {
    try {
      return await api.dashboardApi.countPoByTypeApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const countPcByTypeApi = createAsyncThunk<any, IDashboardRequest>(
  DASHBOARD.ACTION_TYPES.COUNT_PC_BY_TYPE_API,
  async (params, thunkAPI) => {
    try {
      return await api.dashboardApi.countPcByTypeApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const topProductPurchaseQtyApi = createAsyncThunk<any, IDashboardRequest>(
  DASHBOARD.ACTION_TYPES.TOP_PRODUCT_PURCHASE_QTY_API,
  async (params, thunkAPI) => {
    try {
      return await api.dashboardApi.topProductPurchaseQtyApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const topVendorReturnValueApi = createAsyncThunk<any, IDashboardRequest>(
  DASHBOARD.ACTION_TYPES.TOP_VENDOR_RETURN_VALUE_API,
  async (params, thunkAPI) => {
    try {
      return await api.dashboardApi.topVendorReturnValueApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const countPurchaseValueApi = createAsyncThunk<any, IDashboardRequest>(
  DASHBOARD.ACTION_TYPES.COUNT_PURCHASEVALUE,
  async (params, thunkAPI) => {
    try {
      return await api.dashboardApi.countPurchaseValueApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const getPurchaseValueMonthApi = createAsyncThunk<any, IDashboardRequest>(
  DASHBOARD.ACTION_TYPES.GET_PURCHASE_VALUE_MONTH,
  async (params, thunkAPI) => {
    try {
      return await api.dashboardApi.getPurchaseValueMonthApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const situationPaymentApi = createAsyncThunk<any, IDashboardRequest>(
  DASHBOARD.ACTION_TYPES.SITUATION_PAYMENT,
  async (params, thunkAPI) => {
    try {
      return await api.dashboardApi.situationPaymentApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)
export const dashboardOverviewApi = createAsyncThunk<any, IDashboardRequest>(
  DASHBOARD.ACTION_TYPES.DASHBOARD_OVERVIEW,
  async (params, thunkAPI) => {
    try {
      return await api.dashboardApi.dashboardOverviewApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)
export const dashboardSlice = createSlice({
  name: "Dashboard",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(updateActionApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(updateActionApi.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(updateActionApi.rejected, (state) => {
      state.checkInit = 2
    })
  }
})
