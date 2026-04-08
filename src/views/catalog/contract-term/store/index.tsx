// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFResponseListPaymentTermApi,
  IPaymentTerm
} from '@src/domain/models/IContractTerm'

// ** Imports constants
import { CONTRACTTERM} from '@src/domain/constants'
import { IFopPagingRequest } from '@src/domain/models/IModel'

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

export const getlistApi = createAsyncThunk<{$status: number}, any>(CONTRACTTERM.ACTION_TYPES.GET_LIST_CBX, async (param, thunkAPI) => {
  try {
    const response: any = await api.contractTermApi.getlistApi(param)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getPagingApi = createAsyncThunk<any, IFopPagingRequest>(CONTRACTTERM.ACTION_TYPES.GET_DATA, async (params, thunkAPI) => {
  try {
    const response: IFResponseListPaymentTermApi = await api.contractTermApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getByIdApi = createAsyncThunk<any, string>(CONTRACTTERM.ACTION_TYPES.GET_BY_ID, async (params, thunkAPI) => {
  try {
    const response: any = await api.contractTermApi.getByIdApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IPaymentTerm>(CONTRACTTERM.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try {
    return await api.contractTermApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IPaymentTerm>(CONTRACTTERM.ACTION_TYPES.EDIT, async (params, thunkAPI) => {
  try {
    return await api.contractTermApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(CONTRACTTERM.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try {
    return await api.contractTermApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const contractTermSlice = createSlice({
  name: 'contractTerm',
  initialState,
  reducers: {
    updatecontractTerm: (state, action: PayloadAction<IPaymentTerm>) => {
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

export const { updatecontractTerm } = contractTermSlice.actions
