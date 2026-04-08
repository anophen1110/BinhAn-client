// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataImportWarehouse,
  IFResponseListImportWarehouseApi
} from '@src/domain/models/IImportWarehouse'
import { IFPagingApiParams } from '@src/domain/models/IPaging'

// ** Imports constants
import { IMPORTWAREHOUSE} from '@src/domain/constants'
import { IProcessRequest } from '@src/domain/models/IPurchaseRequest'

interface IFState {
  items: IFDataImportWarehouse[]
  checkInit: boolean
  mediaInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataImportWarehouse | null
}

const initialState: IFState = {
  items: [],
  checkInit: true,
  mediaInit: false,
  total: 1,
  pageIndex: 1,
  pageSize: 20,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFPagingApiParams>(IMPORTWAREHOUSE.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListImportWarehouseApi = await api.importWarehouseApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getDetailPagingApi = createAsyncThunk<any, IFPagingApiParams>(IMPORTWAREHOUSE.ACTION_TYPES.GET_DETAIL_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListImportWarehouseApi = await api.importWarehouseApi.getDetailPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(IMPORTWAREHOUSE.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.importWarehouseApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any, any>(IMPORTWAREHOUSE.ACTION_TYPES.GET_LIST, async (status, thunkAPI) => {
  try {
    const response: IFDataImportWarehouse = await api.importWarehouseApi.getlistApi(status)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const exportExcelApi = createAsyncThunk<any, string>(IMPORTWAREHOUSE.ACTION_TYPES.EXPORT_EXCEL, async (id, thunkAPI) => {
  try { 
    return await api.importWarehouseApi.exportExcelApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getAllApi = createAsyncThunk<any, any>(IMPORTWAREHOUSE.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataImportWarehouse = await api.importWarehouseApi.getAllApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataImportWarehouse>(IMPORTWAREHOUSE.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.importWarehouseApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataImportWarehouse>(IMPORTWAREHOUSE.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.importWarehouseApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const processApi = createAsyncThunk<any, IProcessRequest>(IMPORTWAREHOUSE.ACTION_TYPES.PROCESS, async (params, thunkAPI) => {
  try { 
    return await api.importWarehouseApi.processApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(IMPORTWAREHOUSE.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.importWarehouseApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const importWarehouseSlice = createSlice({
  name: 'ImportWarehouseRequest',
  initialState,
  reducers: {
    updateImportWarehouse: (state, action: PayloadAction<IFDataImportWarehouse>) => {
      state.selected = action.payload
    }
  },
  extraReducers: builder => {
    builder.addCase(addApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(addApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(addApi.rejected, (state) => {
      state.checkInit = true
    })
    builder.addCase(deleteApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(deleteApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(deleteApi.rejected, (state) => {
      state.checkInit = true
    })
    builder.addCase(editApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(editApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(editApi.rejected, (state) => {
      state.checkInit = true
    })
    builder.addCase(processApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(processApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(processApi.rejected, (state) => {
      state.checkInit = true
    })
  }
})

export const { updateImportWarehouse } = importWarehouseSlice.actions
