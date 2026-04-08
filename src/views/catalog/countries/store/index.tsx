// ** Redux Imports
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataCountry,
  IFResponseListCountryApi,
  IFListBoxCountryApi
} from '@src/domain/models/ICountry'


// ** Imports constants
import { COUNTRY} from '@src/domain/constants'
import { IFDataSort } from '@src/domain/models/ISort'
import { IFopPagingRequest } from '@src/domain/models/IModel'

interface IFCountryState {
  checkInit: boolean,
  items: [],
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

const initialState: IFCountryState = {
  checkInit: false,
  items: [],
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFopPagingRequest>(COUNTRY.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListCountryApi = await api.countryApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(COUNTRY.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    return await api.countryApi.getByIdApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getListBoxApi = createAsyncThunk<any, IFListBoxCountryApi>(COUNTRY.ACTION_TYPES.GET_LIST_BOX, async (params, thunkAPI) => {
  try {
    return await api.countryApi.getListBoxApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataCountry>(COUNTRY.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.countryApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataCountry>(COUNTRY.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.countryApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const sortApi = createAsyncThunk<any, IFDataSort>(COUNTRY.ACTION_TYPES.SORT, async (params, thunkAPI) => {
  try { 
    return await api.countryApi.sortApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(COUNTRY.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.countryApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const countrySlice = createSlice({
  name: 'country',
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
