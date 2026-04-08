// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataIncoterm,
  IFResponseListIncotermApi,
  IFPagingApi
} from '@src/domain/models/IIncoterm'


// ** Imports constants
import { REASONIMPORT} from '@src/domain/constants'

interface IFIncotermState {
  items: IFDataIncoterm[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataIncoterm | null
}

const initialState: IFIncotermState = {
  items: [],
  checkInit: false,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFPagingApi>(REASONIMPORT.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListIncotermApi = await api.incotermApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(REASONIMPORT.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.incotermApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any, any>(REASONIMPORT.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataIncoterm = await api.incotermApi.getlistApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataIncoterm>(REASONIMPORT.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.incotermApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataIncoterm>(REASONIMPORT.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.incotermApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(REASONIMPORT.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.incotermApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const incotermSlice = createSlice({
  name: 'incoterm',
  initialState,
  reducers: {
    updateIcoterm: (state, action: PayloadAction<IFDataIncoterm>) => {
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

export const { updateIcoterm } = incotermSlice.actions
