// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataPurchaseRequestDetail,
  IFResponseListPurchaseRequestDetailApi,
  IFEditMultiPRD,
  IFDataPurchaseItem
} from '@src/domain/models/IPurchaseRequestDetail'

// ** Imports constants
import { PURCHASEREQUESTDETAIL} from '@src/domain/constants'
import { IFopPagingRequest } from '@src/domain/models/IModel'

interface IFIncotermState {
  items: IFDataPurchaseRequestDetail[]
  checkInit: number
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataPurchaseRequestDetail | null
}

const initialState: IFIncotermState = {
  items: [],
  checkInit: 0,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFopPagingRequest>(PURCHASEREQUESTDETAIL.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListPurchaseRequestDetailApi = await api.purchaseRequestDetailApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getPurchaseOrderReferenceApi = createAsyncThunk<any, string>(PURCHASEREQUESTDETAIL.ACTION_TYPES.GET_PURCHASEORDERREFERENCE, async (params, thunkAPI) => {
  try {
    const response: IFResponseListPurchaseRequestDetailApi = await api.purchaseRequestDetailApi.getPurchaseOrderReferenceApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editMultiApi = createAsyncThunk<any, IFEditMultiPRD>(PURCHASEREQUESTDETAIL.ACTION_TYPES.EDIT_MULTI, async (params, thunkAPI) => {
  try { 
    return await api.purchaseRequestDetailApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const approvalApi = createAsyncThunk<any, IFDataPurchaseItem>(PURCHASEREQUESTDETAIL.ACTION_TYPES.APPROVAL, async (params, thunkAPI) => {
  try { 
    return await api.purchaseRequestDetailApi.approvalApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const purchaseRequestDetailsSlice = createSlice({
  name: 'updatePurchaseRequestDetail',
  initialState,
  reducers: {
    updatePurchaseRequestDetail: (state, action: PayloadAction<IFDataPurchaseRequestDetail>) => {
      state.selected = action.payload
    }
  },
  extraReducers: builder => {
    builder.addCase(editMultiApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(editMultiApi.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(editMultiApi.rejected, (state) => {
      state.checkInit = 2
    })
    builder.addCase(approvalApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    
  }
})

export const { updatePurchaseRequestDetail } = purchaseRequestDetailsSlice.actions
