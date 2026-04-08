// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'


// ** Imports constants
import { RETURNORDER} from '@src/domain/constants'
import { IFDataReturnOrder, IFResponseListReturnOrderApi, IProcessRequest, IProgressReturnOrderExportRequest } from '@src/domain/models/IReturnOrder'
import { IFopPagingRequest } from '@src/domain/models/IModel'

interface IFIncotermState {
  items: IFDataReturnOrder[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataReturnOrder | null
}

const initialState: IFIncotermState = {
  items: [],
  checkInit: true,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFopPagingRequest>(RETURNORDER.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListReturnOrderApi = await api.returnOrderApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getDetailPagingApi = createAsyncThunk<any, IFopPagingRequest>(RETURNORDER.ACTION_TYPES.GET_DETAIL_PAGING, async (params, thunkAPI) => {
  try {
    const response: any = await api.returnOrderApi.getDetailPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(RETURNORDER.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.returnOrderApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any, {$status: number}>(RETURNORDER.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataReturnOrder = await api.returnOrderApi.getlistApi(id)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getAllApi = createAsyncThunk<any, any>(RETURNORDER.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataReturnOrder = await api.returnOrderApi.getAllApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataReturnOrder>(RETURNORDER.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.returnOrderApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataReturnOrder>(RETURNORDER.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.returnOrderApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const duplicateApi = createAsyncThunk<any, IFDataReturnOrder>(RETURNORDER.ACTION_TYPES.DUPLICATE, async (params, thunkAPI) => {
  try { 
    return await api.returnOrderApi.duplicateApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const processApi = createAsyncThunk<any, IProcessRequest>(RETURNORDER.ACTION_TYPES.PROCESS, async (params, thunkAPI) => {
  try { 
    return await api.returnOrderApi.processApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(RETURNORDER.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.returnOrderApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const progressPurchaseExportExcelApi = createAsyncThunk<any, IProgressReturnOrderExportRequest>(RETURNORDER.ACTION_TYPES.EXPORT_EXCEL, async (params, thunkAPI) => {
  try {
    const response: any = await api.returnOrderApi.progressReturnOrderExportExcelApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const exportExcelApi = createAsyncThunk<any, string>(RETURNORDER.ACTION_TYPES.EXPORT_EXCEL, async (id, thunkAPI) => {
  try { 
    return await api.returnOrderApi.exportExcelApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const returnOrderSlice = createSlice({
  name: 'returnOrder',
  initialState,
  reducers: {
    updateReturnOrder: (state, action: PayloadAction<IFDataReturnOrder>) => {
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
    builder.addCase(duplicateApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(duplicateApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(duplicateApi.rejected, (state) => {
      state.checkInit = true
    })
  }
})

export const { updateReturnOrder } = returnOrderSlice.actions
