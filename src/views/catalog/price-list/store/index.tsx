// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataPriceList,
  IFResponseListPriceListApi,
  IFPagingApi,
  IFListboxPriceListApi
} from '@src/domain/models/IPriceList'
import {
  IFOptionCurrencyApi,
  IFDataCurrency
} from '@src/domain/models/ICurrency'

// ** Imports constants
import { CURRENCY, PRICELISTDETAIL, PRICELIST, VENDOR} from '@src/domain/constants'

interface IFPriceListState {
  items: IFDataPriceList[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataPriceList | null
}

const initialState: IFPriceListState = {
  items: [],
  checkInit: true,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFPagingApi>(PRICELIST.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListPriceListApi = await api.priceListApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(PRICELIST.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.priceListApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getDetailByItemIdApi = createAsyncThunk<any, string>(PRICELISTDETAIL.ACTION_TYPES.GET_BY_ITEMID, async (id, thunkAPI) => {
  try {
    return await api.priceListApi.getDetailByItemIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any, IFListboxPriceListApi>(PRICELIST.ACTION_TYPES.GET_LIST, async (params, thunkAPI) => {
  try {
    return await api.priceListApi.getlistApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getCurrencyOption = createAsyncThunk<any, IFOptionCurrencyApi>(CURRENCY.ACTION_TYPES.GET_LIST_CBX, async (params, thunkAPI) => {
  try {
    const response: IFDataCurrency = await api.currencyApi.getlistApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getVendorOption = createAsyncThunk<any>(VENDOR.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataCurrency = await api.vendorApi.getlistApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataPriceList>(PRICELIST.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.priceListApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataPriceList>(PRICELIST.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.priceListApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(PRICELIST.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.priceListApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const PriceListSlice = createSlice({
  name: 'priceList',
  initialState,
  reducers: {
    updatePriceList: (state, action: PayloadAction<IFDataPriceList>) => {
      state.selected = action.payload
    }
  },
  extraReducers: builder => {
    builder.addCase(addApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(addApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(addApi.rejected, (state) => {
      state.checkInit = true
    })
    builder.addCase(deleteApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(deleteApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(deleteApi.rejected, (state) => {
      state.checkInit = true
    })
    builder.addCase(editApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(editApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(editApi.rejected, (state) => {
      state.checkInit = true
    })
  }
})

export const { updatePriceList } = PriceListSlice.actions
