// ** Redux Imports
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

import api from '@src/infra/api'

import { SUPPLIERREVIEWS} from '@src/domain/constants'

interface IFKpiresultsState {
  checkInit: boolean
}

const initialState: IFKpiresultsState = {
  checkInit: true
}

export const getPagingApi = createAsyncThunk<any, any>(SUPPLIERREVIEWS.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    return await api.supplierReviewsApi.getPagingApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getApi = createAsyncThunk<any, any>(SUPPLIERREVIEWS.ACTION_TYPES.GET_BY_ID, async (params, thunkAPI) => {
  try {
    return await api.supplierReviewsApi.getApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, any>(SUPPLIERREVIEWS.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.supplierReviewsApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const editApi = createAsyncThunk<any, any>(SUPPLIERREVIEWS.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.supplierReviewsApi.editApi(params.id, params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const deleteDataApi = createAsyncThunk<any, any>(SUPPLIERREVIEWS.ACTION_TYPES.DELETE, async (params, thunkAPI) => {
  try { 
    return await api.supplierReviewsApi.deleteApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const export_download = createAsyncThunk<any, any>(SUPPLIERREVIEWS.ACTION_TYPES.EXPORT, async (params, thunkAPI) => {
  try {
    return await api.supplierReviewsApi.exportApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const supplierReviewsSlice = createSlice({
  name: 'supplierReviews',
  initialState,
  reducers: {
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
    builder.addCase(editApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(editApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(editApi.rejected, (state) => {
      state.checkInit = true
    })
    builder.addCase(deleteDataApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(deleteDataApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(deleteDataApi.rejected, (state) => {
      state.checkInit = true
    })
    
  }
})
