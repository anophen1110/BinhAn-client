// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'
import { IFDataPaymentRequest, IFResponseListPaymentRequestApi, IProcessRequest, IFPagingApi } from '@src/domain/models/IPaymentRequest'

// ** Imports constants
import { PAYMENTREQUEST} from '@src/domain/constants'
import { IIdRequest } from '@src/domain/models/IModel'

interface IFState {
  items: IFDataPaymentRequest[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataPaymentRequest | null
}

const initialState: IFState = {
  items: [],
  checkInit: true,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFPagingApi>(PAYMENTREQUEST.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListPaymentRequestApi = await api.paymentRequestApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getDetailPagingApi = createAsyncThunk<any, IFPagingApi>(PAYMENTREQUEST.ACTION_TYPES.GET_DETAIL_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListPaymentRequestApi = await api.paymentRequestApi.getDetailPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(PAYMENTREQUEST.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.paymentRequestApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any, any>(PAYMENTREQUEST.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataPaymentRequest = await api.paymentRequestApi.getlistApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getAllApi = createAsyncThunk<any, any>(PAYMENTREQUEST.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataPaymentRequest = await api.paymentRequestApi.getlistApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataPaymentRequest>(PAYMENTREQUEST.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.paymentRequestApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataPaymentRequest>(PAYMENTREQUEST.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.paymentRequestApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const confirmPaymentApi = createAsyncThunk<any, IIdRequest>(PAYMENTREQUEST.ACTION_TYPES.CONFIRM_PAYMENT, async (params, thunkAPI) => {
  try { 
    return await api.paymentRequestApi.confirmPaymentApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const processApi = createAsyncThunk<any, IProcessRequest>(PAYMENTREQUEST.ACTION_TYPES.PROCESS, async (params, thunkAPI) => {
  try { 
    return await api.paymentRequestApi.processApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(PAYMENTREQUEST.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.paymentRequestApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const exportExcelApi = createAsyncThunk<any, string>(PAYMENTREQUEST.ACTION_TYPES.EXPORT_EXCEL, async (id, thunkAPI) => {
  try { 
    return await api.paymentRequestApi.exportExcelApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const paymentRequestSlice = createSlice({
  name: 'paymentRequest',
  initialState,
  reducers: {
    updatePaymentRequest: (state, action: PayloadAction<IFDataPaymentRequest>) => {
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
  }
})

export const { updatePaymentRequest } = paymentRequestSlice.actions
