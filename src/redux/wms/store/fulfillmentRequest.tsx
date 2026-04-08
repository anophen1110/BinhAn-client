// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataFulfillmentRequest,
  IFResponseListFulfillmentRequestApi,
  IFPagingApi,
  IFCbxApi,
  IFFulfillmentRequestStatus
} from '@src/domain/models/IFulfillmentRequest'


// ** Imports constants
import { FULFILLMENTREQUEST } from '@src/domain/constants'

interface IFFulfillmentRequestState {
  items: IFDataFulfillmentRequest[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataFulfillmentRequest | null
  loading: boolean
}

const initialState: IFFulfillmentRequestState = {
  items: [],
  checkInit: true,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null,
  loading: true
}

export const getPagingApi = createAsyncThunk<any, IFPagingApi>(FULFILLMENTREQUEST.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListFulfillmentRequestApi = await api.fulfillmentRequestApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any, IFCbxApi>(FULFILLMENTREQUEST.ACTION_TYPES.GET_LIST, async (params, thunkAPI) => {
  try {
    const response: IFDataFulfillmentRequest = await api.fulfillmentRequestApi.getListApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(FULFILLMENTREQUEST.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.fulfillmentRequestApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const getById_ItemFulfillmentApi = createAsyncThunk<any, string>(FULFILLMENTREQUEST.ACTION_TYPES.GET_BY_ID_ITEMFULFILLMENT, async (id, thunkAPI) => {
  try {
    return await api.fulfillmentRequestApi.getByIdItemFulfillmentApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataFulfillmentRequest>(FULFILLMENTREQUEST.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try {
    return await api.fulfillmentRequestApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataFulfillmentRequest>(FULFILLMENTREQUEST.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try {
    return await api.fulfillmentRequestApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(FULFILLMENTREQUEST.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try {
    return await api.fulfillmentRequestApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const updateStatusApi = createAsyncThunk<any, IFFulfillmentRequestStatus>(FULFILLMENTREQUEST.ACTION_TYPES.UPDATE_STATUS, async (params, thunkAPI) => {
  try {
    return await api.fulfillmentRequestApi.updateStatusApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const inspectionRequestApi = createAsyncThunk<any, {id: string}>(
  FULFILLMENTREQUEST.ACTION_TYPES.INSPECTION_REQUEST,
  async (params, thunkAPI) => {
    try {
      return await api.fulfillmentRequestApi.inspectionRequestApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const fulfillmentRequestSlice = createSlice({
  name: 'fulfillmentRequest',
  initialState,
  reducers: {
    updatefulfillmentRequestPlans: (state, action: PayloadAction<IFDataFulfillmentRequest>) => {
      state.selected = action.payload
    }
  },
  extraReducers: builder => {
    // paging
    builder.addCase(getPagingApi.fulfilled, (state) => {
      state.loading = false
    })
    builder.addCase(getPagingApi.pending, (state) => {
      state.loading = true
    })
    builder.addCase(getPagingApi.rejected, (state) => {
      state.loading = false
    })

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
      state.checkInit = !state.checkInit
    })
    builder.addCase(editApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(editApi.rejected, (state) => {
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
    builder.addCase(inspectionRequestApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(inspectionRequestApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(inspectionRequestApi.rejected, (state) => {
      state.checkInit = true
    })

    builder.addCase(updateStatusApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
  }
})

export const { updatefulfillmentRequestPlans } = fulfillmentRequestSlice.actions