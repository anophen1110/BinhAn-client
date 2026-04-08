// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import { REQUESTQUOTE } from '@src/domain/constants'

// ** Imports constants
import { IFCbxApi, IFDataRequestQuote, IFDataRequestQuoteUpdateDetail, IFListRequestQuote, IFPagingApi, IFPagingDetailApi, IFResponseListRequestQuoteApi, IFUpdateStatus } from '@src/domain/models/IRequestAQuote'

interface IFRequestQuoteState {
  items: IFDataRequestQuote[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataRequestQuote | null
}

const initialState: IFRequestQuoteState = {
  items: [],
  checkInit: true,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFPagingApi>(REQUESTQUOTE.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListRequestQuoteApi = await api.requestQuoteApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any, IFCbxApi>(REQUESTQUOTE.ACTION_TYPES.GET_LIST, async (params, thunkAPI) => {
  try {
    const response: IFListRequestQuote = await api.requestQuoteApi.getlistApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(REQUESTQUOTE.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.requestQuoteApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataRequestQuote>(REQUESTQUOTE.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try {
    return await api.requestQuoteApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataRequestQuote>(REQUESTQUOTE.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try {
    return await api.requestQuoteApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(REQUESTQUOTE.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try {
    return await api.requestQuoteApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const updateStatusApi = createAsyncThunk<any, IFUpdateStatus>(REQUESTQUOTE.ACTION_TYPES.UPDATE_STATUS, async (params, thunkAPI) => {
  try {
    return await api.requestQuoteApi.updateStatus(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getPagingDetailApi = createAsyncThunk<any, IFPagingDetailApi>(REQUESTQUOTE.ACTION_TYPES.GET_PAGING_DETAIL, async (params, thunkAPI) => {
  try {
    const response: any = await api.requestQuoteApi.getPagingDetailApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editDetailApi = createAsyncThunk<any, IFDataRequestQuoteUpdateDetail>(REQUESTQUOTE.ACTION_TYPES.UPDATE_DETAIL, async (params, thunkAPI) => {
  try {
    return await api.requestQuoteApi.editDetailApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const requestQuoteSlice = createSlice({
  name: 'requestQuote',
  initialState,
  reducers: {
    updateRequestQuote: (state, action: PayloadAction<IFDataRequestQuote>) => {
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

    builder.addCase(updateStatusApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(updateStatusApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(updateStatusApi.rejected, (state) => {
      state.checkInit = true
    })

    builder.addCase(editDetailApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(editDetailApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(editDetailApi.rejected, (state) => {
      state.checkInit = true
    })
  }
})

export const { updateRequestQuote } = requestQuoteSlice.actions
