// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataPurchaserecommend
} from '@src/domain/models/IPurchaseRecommends'

// ** Imports constants
import { PURCHASERECOMMEND} from '@src/domain/constants'

interface IFPurchaserecommendState {
  items: IFDataPurchaserecommend[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataPurchaserecommend | null
}

const initialState: IFPurchaserecommendState = {
  items: [],
  checkInit: true,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getByIdApi = createAsyncThunk<any, string>(PURCHASERECOMMEND.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.purchaserecommendApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataPurchaserecommend>(PURCHASERECOMMEND.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.purchaserecommendApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataPurchaserecommend>(PURCHASERECOMMEND.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.purchaserecommendApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(PURCHASERECOMMEND.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.purchaserecommendApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const PurchaserecommendSlice = createSlice({
  name: 'purchaserecommend',
  initialState,
  reducers: {
    updatePurchaserecommend: (state, action: PayloadAction<IFDataPurchaserecommend>) => {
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

export const { updatePurchaserecommend } = PurchaserecommendSlice.actions
