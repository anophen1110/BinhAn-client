// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataImportMethod,
  IFResponseListImportMethodApi,
  IFPagingApi
} from '@src/domain/models/IImportMethod'


// ** Imports constants
import { IMPORTMETHOD} from '@src/domain/constants'

interface IFImportMethodState {
  items: IFDataImportMethod[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataImportMethod | null
}

const initialState: IFImportMethodState = {
  items: [],
  checkInit: false,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFPagingApi>(IMPORTMETHOD.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListImportMethodApi = await api.importMethodApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(IMPORTMETHOD.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.importMethodApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any, any>(IMPORTMETHOD.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataImportMethod = await api.importMethodApi.getlistApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataImportMethod>(IMPORTMETHOD.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.importMethodApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataImportMethod>(IMPORTMETHOD.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.importMethodApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(IMPORTMETHOD.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.importMethodApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const importMethodSlice = createSlice({
  name: 'importMethod',
  initialState,
  reducers: {
    updateImportMethod: (state, action: PayloadAction<IFDataImportMethod>) => {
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

export const { updateImportMethod } = importMethodSlice.actions
