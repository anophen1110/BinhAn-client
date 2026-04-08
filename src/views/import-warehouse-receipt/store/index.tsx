// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataImportWarehouseReceipt,
  IFResponseListImportWarehouseReceiptApi,
  IFPagingApi
} from '@src/domain/models/IImportWarehouseReceipt'

// ** Imports constants
import { IMPORTWAREHOUSERECEIPT} from '@src/domain/constants'

interface IFState {
  items: IFDataImportWarehouseReceipt[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataImportWarehouseReceipt | null
}

const initialState: IFState = {
  items: [],
  checkInit: true,
  total: 1,
  pageIndex: 1,
  pageSize: 20,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFPagingApi>(IMPORTWAREHOUSERECEIPT.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListImportWarehouseReceiptApi = await api.importWarehouseReceiptApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(IMPORTWAREHOUSERECEIPT.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.importWarehouseReceiptApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataImportWarehouseReceipt>(IMPORTWAREHOUSERECEIPT.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.importWarehouseReceiptApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataImportWarehouseReceipt>(IMPORTWAREHOUSERECEIPT.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.importWarehouseReceiptApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(IMPORTWAREHOUSERECEIPT.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.importWarehouseReceiptApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const importWarehouseReceiptSlice = createSlice({
  name: 'importWarehouseReceipt',
  initialState,
  reducers: {
    updateImportWarehouseReceipt: (state, action: PayloadAction<IFDataImportWarehouseReceipt>) => {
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
  }
})

export const { updateImportWarehouseReceipt } = importWarehouseReceiptSlice.actions
