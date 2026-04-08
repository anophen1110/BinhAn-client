// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataBusinessindustry,
  IFResponseListBusinessindustryApi,
  IFPagingApi
} from '@src/domain/models/IBusinessindustry'


// ** Imports constants
import { CATALOG } from '@src/domain/constants'

interface IFBusinessindustryState {
  items: IFDataBusinessindustry[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataBusinessindustry | null
}

const initialState: IFBusinessindustryState = {
  items: [],
  checkInit: false,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}
export const getlistApi = createAsyncThunk<{$status: number, $type: number}, any>(CATALOG.ACTION_TYPES.GET_LIST, async (param, thunkAPI) => {
  try {
    const response: any = await api.businessindustryApi.getlistApi(param)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getPagingApi = createAsyncThunk<any, IFPagingApi>(CATALOG.ACTION_TYPES.GET_PAGING_CATALOG, async (params, thunkAPI) => {
  try {
    const response: IFResponseListBusinessindustryApi = await api.businessindustryApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(CATALOG.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.businessindustryApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataBusinessindustry>(CATALOG.ACTION_TYPES.ADD_CATALOG, async (params, thunkAPI) => {
  try {
    return await api.businessindustryApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataBusinessindustry>(CATALOG.ACTION_TYPES.EDIT_CATALOG, async (params, thunkAPI) => {
  try {
    return await api.businessindustryApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(CATALOG.ACTION_TYPES.DELETE_CATALOG, async (id, thunkAPI) => {
  try {
    return await api.businessindustryApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const businessindustrySlice = createSlice({
  name: 'businessindustry',
  initialState,
  reducers: {
    updateBusinessindustryPlans: (state, action: PayloadAction<IFDataBusinessindustry>) => {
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

export const { updateBusinessindustryPlans } = businessindustrySlice.actions
