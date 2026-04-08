// ** Redux Imports
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataDistrict,
  IFResponseListDistrictApi,
  IFListBoxDistrictApi
} from '@src/domain/models/IDistrict'


// ** Imports constants
import { DISTRICT } from '@src/domain/constants'
import { IFDataSort } from '@src/domain/models/ISort'
import { IFopPagingRequest } from '@src/domain/models/IModel'

interface IFDistrictState {
  checkInit: boolean
}

const initialState: IFDistrictState = {
  checkInit: false
}

export const getPagingApi = createAsyncThunk<any, IFopPagingRequest>(DISTRICT.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListDistrictApi = await api.districtApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getListBoxApi = createAsyncThunk<any, IFListBoxDistrictApi>(DISTRICT.ACTION_TYPES.GET_LIST_BOX, async (params, thunkAPI) => {
  try {
    return await api.districtApi.getListBoxApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(DISTRICT.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    return await api.districtApi.getByIdApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataDistrict>(DISTRICT.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try {
    return await api.districtApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataDistrict>(DISTRICT.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try {
    return await api.districtApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const sortApi = createAsyncThunk<any, IFDataSort>(DISTRICT.ACTION_TYPES.SORT, async (params, thunkAPI) => {
  try {
    return await api.districtApi.sortApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(DISTRICT.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try {
    return await api.districtApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const districtSlice = createSlice({
  name: 'district',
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
