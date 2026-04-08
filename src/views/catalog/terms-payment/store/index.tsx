// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataPaymentTerm,
  IFResponseListPaymentTermApi,
  IFPagingApi
} from '@src/domain/models/IPaymentTerm'


// ** Imports constants
import { PAYMENTTERM } from '@src/domain/constants'

interface IFPaymentTermState {
  items: IFDataPaymentTerm[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataPaymentTerm | null
}

const initialState: IFPaymentTermState = {
  items: [],
  checkInit: false,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFPagingApi>(PAYMENTTERM.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListPaymentTermApi = await api.paymentTermApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(PAYMENTTERM.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.paymentTermApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataPaymentTerm>(PAYMENTTERM.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try {
    return await api.paymentTermApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataPaymentTerm>(PAYMENTTERM.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try {
    return await api.paymentTermApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(PAYMENTTERM.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try {
    return await api.paymentTermApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getlistApi = createAsyncThunk<{$status: number, $organizationId?: string}, any>(PAYMENTTERM.ACTION_TYPES.GET_LIST, async (param, thunkAPI) => {
  try {
    const response: any = await api.paymentTermApi.getlistApi(param)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const paymentTermSlice = createSlice({
  name: 'paymentTerm',
  initialState,
  reducers: {
    updatepaymentTermPlans: (state, action: PayloadAction<IFDataPaymentTerm>) => {
      state.selected = action.payload
    }
  },
  extraReducers: builder => {
    builder.addCase(addApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(addApi.pending, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(deleteApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(deleteApi.pending, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(editApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(editApi.pending, (state) => {
      state.checkInit = !state.checkInit
    })
  }
})

export const { updatepaymentTermPlans } = paymentTermSlice.actions
