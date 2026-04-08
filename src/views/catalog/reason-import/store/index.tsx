// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataReasonImport,
  IFResponseListReasonImportApi
} from '@src/domain/models/IReasonImport'


// ** Imports constants
import { REASONIMPORT } from '@src/domain/constants'
import { IFStatus } from '@src/domain/models/IModel'
import { IFPagingApiParams } from '@src/domain/models/IPaging'

interface IFReasonImportState {
  items: IFDataReasonImport[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataReasonImport | null
}

const initialState: IFReasonImportState = {
  items: [],
  checkInit: false,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFPagingApiParams>(REASONIMPORT.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListReasonImportApi = await api.reasonImportApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(REASONIMPORT.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.reasonImportApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any, IFStatus>(REASONIMPORT.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataReasonImport = await api.reasonImportApi.getlistApi(id)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataReasonImport>(REASONIMPORT.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try {
    return await api.reasonImportApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataReasonImport>(REASONIMPORT.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try {
    return await api.reasonImportApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(REASONIMPORT.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try {
    return await api.reasonImportApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const reasonImportSlice = createSlice({
  name: 'ReasonImport',
  initialState,
  reducers: {
    reasonImport: (state, action: PayloadAction<IFDataReasonImport>) => {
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

export const { reasonImport } = reasonImportSlice.actions
