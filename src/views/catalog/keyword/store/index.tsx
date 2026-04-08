// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataKeyword,
  IFResponseListKeywordApi,
  IFPagingApi
} from '@src/domain/models/IKeyword'


// ** Imports constants
import { KEYWORD} from '@src/domain/constants'

interface IFIncotermState {
  items: IFDataKeyword[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataKeyword | null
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

export const getPagingApi = createAsyncThunk<any, IFPagingApi>(KEYWORD.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListKeywordApi = await api.keywordApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(KEYWORD.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.keywordApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any>(KEYWORD.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataKeyword = await api.keywordApi.getListApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataKeyword>(KEYWORD.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.keywordApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataKeyword>(KEYWORD.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.keywordApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(KEYWORD.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.keywordApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const keywordSlice = createSlice({
  name: 'keyword',
  initialState,
  reducers: {
    updateKeyword: (state, action: PayloadAction<IFDataKeyword>) => {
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

export const { updateKeyword } = keywordSlice.actions
