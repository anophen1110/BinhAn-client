// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFResponseListPaymentTermApi,
  IPaymentTerm
} from '@src/domain/models/IShippingMethod'

// ** Imports constants
import { SHIPPINGMETHOD } from '@src/domain/constants'
import { IFPagingApiParams } from '@src/domain/models/IPaging'

interface IFState {
  items: IPaymentTerm[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IPaymentTerm | null
}
const initialState: IFState = {
  items: [],
  checkInit: false,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getlistApi = createAsyncThunk<{ $status: number }, any>(SHIPPINGMETHOD.ACTION_TYPES.GET_LIST_CBX, async (param, thunkAPI) => {
  try {
    const response: any = await api.shippingMethodApi.getlistApi(param)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getPagingApi = createAsyncThunk<any, IFPagingApiParams>(SHIPPINGMETHOD.ACTION_TYPES.GET_DATA, async (params, thunkAPI) => {
  try {
    const response: IFResponseListPaymentTermApi = await api.shippingMethodApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IPaymentTerm>(SHIPPINGMETHOD.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try {
    return await api.shippingMethodApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IPaymentTerm>(SHIPPINGMETHOD.ACTION_TYPES.EDIT, async (params, thunkAPI) => {
  try {
    return await api.shippingMethodApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(SHIPPINGMETHOD.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try {
    return await api.shippingMethodApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const shippingMethodSlice = createSlice({
  name: 'shippingMethod',
  initialState,
  reducers: {
    updateShippingMethod: (state, action: PayloadAction<IPaymentTerm>) => {
      state.selected = action.payload
    }
  },
  extraReducers: (builder) => {
    builder.addCase(addApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(deleteApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(editApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
  }
})

export const { updateShippingMethod } = shippingMethodSlice.actions
