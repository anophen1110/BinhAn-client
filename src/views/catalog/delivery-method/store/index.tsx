// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFResponseListPaymentTermApi,
  IPaymentTerm
} from '@src/domain/models/IDeliveryMethod'

// ** Imports constants
import { DELIVERYMETHOD } from '@src/domain/constants'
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

export const getlistApi = createAsyncThunk<{ $status: number }, any>(DELIVERYMETHOD.ACTION_TYPES.GET_LIST_CBX, async (param, thunkAPI) => {
  try {
    const response: any = await api.deliveryMethodApi.getlistApi(param)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getPagingApi = createAsyncThunk<any, IFPagingApiParams>(DELIVERYMETHOD.ACTION_TYPES.GET_DATA, async (params, thunkAPI) => {
  try {
    const response: IFResponseListPaymentTermApi = await api.deliveryMethodApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IPaymentTerm>(DELIVERYMETHOD.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try {
    return await api.deliveryMethodApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IPaymentTerm>(DELIVERYMETHOD.ACTION_TYPES.EDIT, async (params, thunkAPI) => {
  try {
    return await api.deliveryMethodApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(DELIVERYMETHOD.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try {
    return await api.deliveryMethodApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const deliveryMethodSlice = createSlice({
  name: 'deliveryMethod',
  initialState,
  reducers: {
    updatedeliveryMethod: (state, action: PayloadAction<IPaymentTerm>) => {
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

export const { updatedeliveryMethod } = deliveryMethodSlice.actions
