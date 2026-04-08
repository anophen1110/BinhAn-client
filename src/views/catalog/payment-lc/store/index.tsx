// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataPaymentLC,
  IFResponseListPaymentLCApi,
  IFPagingApi
} from '@src/domain/models/IPaymentLC'


// ** Imports constants
import { PAYMENTLC} from '@src/domain/constants'

interface IFBankState {
  items: IFDataPaymentLC[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataPaymentLC | null
}

const initialState: IFBankState = {
  items: [],
  checkInit: false,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFPagingApi>(PAYMENTLC.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListPaymentLCApi = await api.paymentLCApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(PAYMENTLC.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.paymentLCApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any, any>(PAYMENTLC.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataPaymentLC = await api.paymentLCApi.getlistApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataPaymentLC>(PAYMENTLC.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.paymentLCApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataPaymentLC>(PAYMENTLC.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.paymentLCApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(PAYMENTLC.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.paymentLCApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const paymentLCSlice = createSlice({
  name: 'paymentLC',
  initialState,
  reducers: {
    updatePaymentLC: (state, action: PayloadAction<IFDataPaymentLC>) => {
      state.selected = action.payload
    }
  },
  extraReducers: builder => {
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

export const { updatePaymentLC } = paymentLCSlice.actions
