// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataReasonReturn,
  IFResponseListReasonReturnApi
} from '@src/domain/models/IReasonReturn'


// ** Imports constants
import { REASONRETURN } from '@src/domain/constants'
import { IFPagingApiParams } from '@src/domain/models/IPaging'

interface IFReasonReturnState {
  items: IFDataReasonReturn[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataReasonReturn | null
}

const initialState: IFReasonReturnState = {
  items: [],
  checkInit: false,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFPagingApiParams>(REASONRETURN.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListReasonReturnApi = await api.reasonReturnApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(REASONRETURN.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.reasonReturnApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any, any>(REASONRETURN.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataReasonReturn = await api.reasonReturnApi.getlistApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataReasonReturn>(REASONRETURN.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try {
    return await api.reasonReturnApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataReasonReturn>(REASONRETURN.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try {
    return await api.reasonReturnApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(REASONRETURN.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try {
    return await api.reasonReturnApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const reasonReturnSlice = createSlice({
  name: 'ReasonReturn',
  initialState,
  reducers: {
    reasonReturn: (state, action: PayloadAction<IFDataReasonReturn>) => {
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

export const { reasonReturn } = reasonReturnSlice.actions
