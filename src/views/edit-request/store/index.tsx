// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataEditRequest,
  IFResponseListEditRequestApi,
  IFPagingApi
} from '@src/domain/models/IEditRequest'


// ** Imports constants
import { EDITREQUEST} from '@src/domain/constants'

interface IFState {
  items: IFDataEditRequest[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataEditRequest | null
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

export const getPagingApi = createAsyncThunk<any, IFPagingApi>(EDITREQUEST.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListEditRequestApi = await api.editRequestApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(EDITREQUEST.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.editRequestApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getAllApi = createAsyncThunk<any>(EDITREQUEST.ACTION_TYPES.GET_ALL, async (id, thunkAPI) => {
  try {
    const response: IFDataEditRequest = await api.editRequestApi.getAllApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any>(EDITREQUEST.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataEditRequest = await api.editRequestApi.getlistApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataEditRequest>(EDITREQUEST.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.editRequestApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataEditRequest>(EDITREQUEST.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.editRequestApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(EDITREQUEST.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.editRequestApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const editRequestSlice = createSlice({
  name: 'editRequest',
  initialState,
  reducers: {
    updateEditRequest: (state, action: PayloadAction<IFDataEditRequest>) => {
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

export const { updateEditRequest } = editRequestSlice.actions
