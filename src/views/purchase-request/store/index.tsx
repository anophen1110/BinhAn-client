// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataPurchaseRequest,
  IFResponseListPurchaseRequestApi,
  IFUpdateCancelRequest,
  IProcessRequest
} from '@src/domain/models/IPurchaseRequest'
import { IFPagingApiParams } from '@src/domain/models/IPaging'

// ** Imports constants
import { PURCHASEREQUEST, PURCHASEREQUESTDETAIL} from '@src/domain/constants'
import { IPurchaseRequestDetailImportExcel } from '@src/domain/models/IPurchaseRequestDetail'

interface IFPurchaseRequestState {
  items: IFDataPurchaseRequest[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataPurchaseRequest | null
}

const initialState: IFPurchaseRequestState = {
  items: [],
  checkInit: true,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const postPagingDetailApi = createAsyncThunk<any, IFPagingApiParams>(PURCHASEREQUESTDETAIL.ACTION_TYPES.POST_PAGING, async (params, thunkAPI) => {
  try {
    const response: any = await api.purchaseRequestDetailApi.postPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getPagingApi = createAsyncThunk<any, IFPagingApiParams>(PURCHASEREQUEST.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListPurchaseRequestApi = await api.purchaseRequestApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(PURCHASEREQUEST.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.purchaseRequestApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any, any>(PURCHASEREQUEST.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataPurchaseRequest = await api.purchaseRequestApi.getlistApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getAllApi = createAsyncThunk<any, any>(PURCHASEREQUEST.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataPurchaseRequest = await api.purchaseRequestApi.getlistApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const exportExcelApi = createAsyncThunk<any, string>(PURCHASEREQUEST.ACTION_TYPES.EXCEL, async (params, thunkAPI) => {
  try { 
    return await api.purchaseRequestApi.exportExcelApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const validateExcelApi = createAsyncThunk<any, IPurchaseRequestDetailImportExcel>(PURCHASEREQUEST.ACTION_TYPES.VALIDATE_EXCEL, async (params, thunkAPI) => {
  try { 
    return await api.purchaseRequestApi.validateExcelApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const addApi = createAsyncThunk<any, IFDataPurchaseRequest>(PURCHASEREQUEST.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.purchaseRequestApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const duplicateApi = createAsyncThunk<any, IFDataPurchaseRequest>(PURCHASEREQUEST.ACTION_TYPES.DUPLICATE, async (params, thunkAPI) => {
  try { 
    return await api.purchaseRequestApi.duplicateApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataPurchaseRequest>(PURCHASEREQUEST.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.purchaseRequestApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const processApi = createAsyncThunk<any, IProcessRequest>(PURCHASEREQUEST.ACTION_TYPES.PROCESS, async (params, thunkAPI) => {
  try { 
    return await api.purchaseRequestApi.processApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const cancelApi = createAsyncThunk<any, IFUpdateCancelRequest>(PURCHASEREQUEST.ACTION_TYPES.CANCEL, async (params, thunkAPI) => {
  try { 
    return await api.purchaseRequestApi.cancelApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const approvalApi = createAsyncThunk<any, IFDataPurchaseRequest>(PURCHASEREQUEST.ACTION_TYPES.APPROVAL, async (params, thunkAPI) => {
  try { 
    return await api.purchaseRequestApi.approvalApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const deleteApi = createAsyncThunk<any, string>(PURCHASEREQUEST.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.purchaseRequestApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const purchaseRequestSlice = createSlice({
  name: 'purchaseRequest',
  initialState,
  reducers: {
    updatePurchaseRequest: (state, action: PayloadAction<IFDataPurchaseRequest>) => {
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
    builder.addCase(duplicateApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(duplicateApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(duplicateApi.rejected, (state) => {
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
    builder.addCase(cancelApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(cancelApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(cancelApi.rejected, (state) => {
      state.checkInit = true
    })
    builder.addCase(approvalApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(approvalApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(approvalApi.rejected, (state) => {
      state.checkInit = true
    })
  }
})

export const { updatePurchaseRequest } = purchaseRequestSlice.actions
