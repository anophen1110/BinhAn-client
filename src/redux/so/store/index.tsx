// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataRequestPurchase, IFPurchaseApi
} from '@src/domain/models/IRequestPurchase'

// ** Imports constants
import { REQUESTPURCHASE} from '@src/domain/constants'

interface IFIncotermState {
  items: IFDataRequestPurchase[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataRequestPurchase | null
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

export const editRequestPurchaseApi = createAsyncThunk<any, IFDataRequestPurchase>(REQUESTPURCHASE.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.requestPurchaseApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const processRequestPurchaseApi = createAsyncThunk<any, IFDataRequestPurchase>(REQUESTPURCHASE.ACTION_TYPES.PROCESS, async (params, thunkAPI) => {
  try { 
    return await api.requestPurchaseApi.processApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const approvalRequestPurchaseApi = createAsyncThunk<any, IFDataRequestPurchase>(REQUESTPURCHASE.ACTION_TYPES.APPROVAL, async (params, thunkAPI) => {
  try { 
    return await api.requestPurchaseApi.approvalApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const deleteRequestPurchaseApi = createAsyncThunk<any, string>(REQUESTPURCHASE.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.requestPurchaseApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const puchaseRequestPurchaseApi = createAsyncThunk<any, IFPurchaseApi>(REQUESTPURCHASE.ACTION_TYPES.PURCHASE, async (params, thunkAPI) => {
  try { 
    return await api.requestPurchaseApi.purchaseApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const soSlice = createSlice({
  name: 'so',
  initialState,
  reducers: {
    updateSO: (state, action: PayloadAction<any>) => {
      state.selected = action.payload
    }
  },
  extraReducers: () => {
  }
})

export const { updateSO } = soSlice.actions
