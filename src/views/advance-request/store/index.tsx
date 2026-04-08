// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

// ** Imports constants
import { ADVANCE_REQUEST} from '@src/domain/constants'
import { IFPagingApi, IFAdvanceRequest, IFResponseAdvanceRequestApi, IProcessRequest } from '@src/domain/models/IAdvanceRequest'
import { IFopPagingRequest, IFStatus, IUpdateAmountPaymentRequest, IUpdateStatusRequest } from '@src/domain/models/IModel'
import { IFResponseAdvanceRequestDetailApi } from '@src/domain/models/IAdvanceRequestDetail'

interface IFState {
  items: IFAdvanceRequest[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFAdvanceRequest | null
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

export const getPagingApi = createAsyncThunk<any, IFPagingApi>(ADVANCE_REQUEST.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseAdvanceRequestApi = await api.advanceRequestApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getDetailPagingApi = createAsyncThunk<any, IFopPagingRequest>(ADVANCE_REQUEST.ACTION_TYPES.GET_DETAIL_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseAdvanceRequestDetailApi = await api.advanceRequestApi.getDetailPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(ADVANCE_REQUEST.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.advanceRequestApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any, IFStatus>(ADVANCE_REQUEST.ACTION_TYPES.GET_LISTBOX, async (status, thunkAPI) => {
  try {
    const response: IFAdvanceRequest = await api.advanceRequestApi.getlistApi(status)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const exportExcelApi = createAsyncThunk<any, string>(ADVANCE_REQUEST.ACTION_TYPES.EXPORT_EXCEL, async (id, thunkAPI) => {
  try { 
    return await api.advanceRequestApi.exportExcelApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const addApi = createAsyncThunk<any, IFAdvanceRequest>(ADVANCE_REQUEST.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.advanceRequestApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFAdvanceRequest>(ADVANCE_REQUEST.ACTION_TYPES.EDIT, async (params, thunkAPI) => {
  try { 
    return await api.advanceRequestApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const approvalApi = createAsyncThunk<any, IProcessRequest>(ADVANCE_REQUEST.ACTION_TYPES.APPROVAL, async (params, thunkAPI) => {
  try { 
    return await api.advanceRequestApi.approvalApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const updatestatusApi = createAsyncThunk<any, IUpdateStatusRequest>(ADVANCE_REQUEST.ACTION_TYPES.UPDATESTATUS, async (params, thunkAPI) => {
  try { 
    return await api.advanceRequestApi.updatestatusApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const updateAmountPaymentApi = createAsyncThunk<any, IUpdateAmountPaymentRequest>(ADVANCE_REQUEST.ACTION_TYPES.UPDATE_AMOUNT_PAYMENT, async (params, thunkAPI) => {
  try {
    return await api.advanceRequestApi.updateAmountPaymentApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const deleteApi = createAsyncThunk<any, string>(ADVANCE_REQUEST.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.advanceRequestApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const advanceRequestSlice = createSlice({
  name: 'advanceRequest',
  initialState,
  reducers: {
    updateAdvanceRequest: (state, action: PayloadAction<IFAdvanceRequest>) => {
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
    builder.addCase(editApi.fulfilled, (state) => {
      state.checkInit = true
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
    builder.addCase(approvalApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(approvalApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(approvalApi.rejected, (state) => {
      state.checkInit = true
    })
    builder.addCase(updatestatusApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(updatestatusApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(updatestatusApi.rejected, (state) => {
      state.checkInit = true
    })
  }
})

export const { updateAdvanceRequest } = advanceRequestSlice.actions
