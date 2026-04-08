// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataProduct,
  IFResponseListProductApi,
  IFPagingProductApi,
  IFInventoryProductApi,
  IFResponseInventory,
  IFInventoryWarehouseProductApi
} from '@src/domain/models/IProduct'

// ** Imports constants
import { PRODUCT} from '@src/domain/constants'

interface IFEmployeeState {
  items: IFDataProduct[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataProduct | null
}

const initialState: IFEmployeeState = {
  items: [],
  checkInit: false,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFPagingProductApi>(PRODUCT.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListProductApi = await api.productApi.getPagingProductApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getProductByIdApi = createAsyncThunk<any, string>(PRODUCT.ACTION_TYPES.GET_BY_ID, async (params, thunkAPI) => {
  try {
    const response: any = await api.productApi.getProductByIdApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getProductInventoryApi = createAsyncThunk<any, IFInventoryWarehouseProductApi>(PRODUCT.ACTION_TYPES.GET_IVENTORY, async (params, thunkAPI) => {
  try {
    const response: any = await api.productApi.getProductInventoryApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getPagingCompareApi = createAsyncThunk<any, IFPagingProductApi>(PRODUCT.ACTION_TYPES.GET_PAGING_COMPARE, async (params, thunkAPI) => {
  try {
    const response: IFResponseListProductApi = await api.productApi.getPagingCompareProductApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getInventoryByListIdApi = createAsyncThunk<any, IFInventoryProductApi>(PRODUCT.ACTION_TYPES.GET_INVENTORY_BY_LIST_ID, async (params, thunkAPI) => {
  try {
    const response: IFResponseInventory = await api.productApi.getInventoryByListIdApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getInventoryDetailByListIdApi = createAsyncThunk<any, IFInventoryProductApi>(PRODUCT.ACTION_TYPES.GET_INVENTORY_DETAIL_BY_LIST_ID, async (params, thunkAPI) => {
  try {
    const response: IFResponseInventory = await api.productApi.getInventoryDetailByListIdApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getInventoryByIdApi = createAsyncThunk<any, string>(PRODUCT.ACTION_TYPES.GET_INVENTORY_BY_ID, async (id, thunkAPI) => {
  try {
    const response: any = await api.productApi.getInventoryByIdApi(id)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getInventoryByWarehouseApi = createAsyncThunk<any, string>(PRODUCT.ACTION_TYPES.GET_INVENTORY_BY_WAREHOUSE_PRODUCT, async (id, thunkAPI) => {
  try {
    return await api.productApi.getInventoryByWarehouseApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})
export const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    updateProduct: (state, action: PayloadAction<IFDataProduct>) => {
      state.selected = action.payload
    }
  },
  extraReducers: () => {
  }
})

export const { updateProduct } = productSlice.actions
