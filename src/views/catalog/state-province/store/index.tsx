// ** Redux Imports
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataStateProvince,
  IFResponseListStateProvinceApi,
  IFListBoxStateProvinceApi
} from '@src/domain/models/IStateProvince'


// ** Imports constants
import { STATEPROVINCE} from '@src/domain/constants'
import { IFDataSort } from '@src/domain/models/ISort'
import { IFopPagingRequest } from '@src/domain/models/IModel'

interface IFStateProvinceState {
  checkInit: boolean
}

const initialState: IFStateProvinceState = {
  checkInit: false
}

export const getPagingApi = createAsyncThunk<any, IFopPagingRequest>(STATEPROVINCE.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListStateProvinceApi = await api.stateProvinceApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getListBoxApi = createAsyncThunk<any, IFListBoxStateProvinceApi>(STATEPROVINCE.ACTION_TYPES.GET_LIST_BOX, async (params, thunkAPI) => {
  try {
    return await api.stateProvinceApi.getListBoxApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(STATEPROVINCE.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    return await api.stateProvinceApi.getByIdApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataStateProvince>(STATEPROVINCE.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.stateProvinceApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataStateProvince>(STATEPROVINCE.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.stateProvinceApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const sortApi = createAsyncThunk<any, IFDataSort>(STATEPROVINCE.ACTION_TYPES.SORT, async (params, thunkAPI) => {
  try { 
    return await api.stateProvinceApi.sortApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(STATEPROVINCE.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.stateProvinceApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const stateProvinceSlice = createSlice({
  name: 'stateProvince',
  initialState,
  reducers: {},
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