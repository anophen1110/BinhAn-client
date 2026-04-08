// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'


// ** Imports constants
import { PURCHASEDISCOUNT} from '@src/domain/constants'
import { IFDataPurchaseDiscount, IFResponseListPurchaseDiscountApi, IProcessRequest } from '@src/domain/models/IPurchaseDiscount'
import { IFopPagingRequest } from '@src/domain/models/IModel'

interface IFIncotermState {
  items: IFDataPurchaseDiscount[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataPurchaseDiscount | null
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

export const getPagingApi = createAsyncThunk<any, IFopPagingRequest>(PURCHASEDISCOUNT.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListPurchaseDiscountApi = await api.purchaseDiscountApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getDetailPagingApi = createAsyncThunk<any, IFopPagingRequest>(PURCHASEDISCOUNT.ACTION_TYPES.GET_DETAIL_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListPurchaseDiscountApi = await api.purchaseDiscountApi.getDetailPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(PURCHASEDISCOUNT.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.purchaseDiscountApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getAllApi = createAsyncThunk<any, any>(PURCHASEDISCOUNT.ACTION_TYPES.GET_ALL, async (id, thunkAPI) => {
  try {
    const response: IFDataPurchaseDiscount = await api.purchaseDiscountApi.getAllApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataPurchaseDiscount>(PURCHASEDISCOUNT.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.purchaseDiscountApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataPurchaseDiscount>(PURCHASEDISCOUNT.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.purchaseDiscountApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const duplicateApi = createAsyncThunk<any, IFDataPurchaseDiscount>(PURCHASEDISCOUNT.ACTION_TYPES.DUPLICATE, async (params, thunkAPI) => {
  try { 
    return await api.purchaseDiscountApi.duplicateApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const processApi = createAsyncThunk<any, IProcessRequest>(PURCHASEDISCOUNT.ACTION_TYPES.PROCESS, async (params, thunkAPI) => {
  try { 
    return await api.purchaseDiscountApi.processApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(PURCHASEDISCOUNT.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.purchaseDiscountApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const progressPurchaseExportExcelApi = createAsyncThunk<any, IFDataPurchaseDiscount>(PURCHASEDISCOUNT.ACTION_TYPES.EXPORT_EXCEL, async (params, thunkAPI) => {
  try {
    const response: any = await api.purchaseDiscountApi.progressReturnOrderExportExcelApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const exportExcelApi = createAsyncThunk<any, string>(PURCHASEDISCOUNT.ACTION_TYPES.EXPORT_EXCEL, async (id, thunkAPI) => {
  try { 
    return await api.purchaseDiscountApi.exportExcelApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const purchaseDiscountSlice = createSlice({
  name: 'purchaseDiscount',
  initialState,
  reducers: {
    updatePurchaseDiscount: (state, action: PayloadAction<IFDataPurchaseDiscount>) => {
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

export const { updatePurchaseDiscount } = purchaseDiscountSlice.actions
