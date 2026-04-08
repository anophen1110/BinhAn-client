// ** Redux Imports
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataWard,
  IFResponseListWardApi,
  IFListBoxWardApi
} from '@src/domain/models/IWard'


// ** Imports constants
import { WARD} from '@src/domain/constants'
import { IFDataSort } from '@src/domain/models/ISort'
import { IFopPagingRequest } from '@src/domain/models/IModel'

interface IFWardState {
  checkInit: boolean
}

const initialState: IFWardState = {
  checkInit: false
}

export const getPagingApi = createAsyncThunk<any, IFopPagingRequest>(WARD.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListWardApi = await api.wardApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getListBoxApi = createAsyncThunk<any, IFListBoxWardApi>(WARD.ACTION_TYPES.GET_LIST_BOX, async (params, thunkAPI) => {
  try {
    return await api.wardApi.getListBoxApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(WARD.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    return await api.wardApi.getByIdApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataWard>(WARD.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.wardApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataWard>(WARD.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.wardApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const sortApi = createAsyncThunk<any, IFDataSort>(WARD.ACTION_TYPES.SORT, async (params, thunkAPI) => {
  try {
    return await api.wardApi.sortApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(WARD.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.wardApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const wardSlice = createSlice({
  name: 'ward',
  initialState,
  reducers: { },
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
    builder.addCase(sortApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
  }
})