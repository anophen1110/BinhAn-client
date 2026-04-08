// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

// ** Imports constants
import { REPORT } from '@src/domain/constants'
import { IFopPagingRequest } from '@src/domain/models/IModel'
import { IFopReportDetailRequest, IReport, IReportDetailExportRequest, IReportLoadNow, IUpdateDetailRequest } from '@src/domain/models/IReport'

interface IFIncotermState {
  items: IReport[]
  checkInit: number
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IReport | null
}

const initialState: IFIncotermState = {
  items: [],
  checkInit: 1,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFopPagingRequest>(REPORT.ACTION_TYPES.PAGING, async (params, thunkAPI) => {
  try {
    const response: any = await api.reportApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getDetailPagingApi = createAsyncThunk<any, IFopReportDetailRequest>(REPORT.ACTION_TYPES.PAGING_DETAIL, async (params, thunkAPI) => {
  try {
    const response: any = await api.reportApi.getDetailPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(REPORT.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.reportApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IReport>(REPORT.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.reportApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IReport>(REPORT.ACTION_TYPES.EDIT, async (params, thunkAPI) => {
  try { 
    return await api.reportApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const updateDetailApi = createAsyncThunk<any, IUpdateDetailRequest>(REPORT.ACTION_TYPES.UPDATE_DETAIL, async (params, thunkAPI) => {
  try { 
    return await api.reportApi.updateDetailApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(REPORT.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.reportApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

//SCTMH

export const rp_ExportExcelApi = createAsyncThunk<any, IReportDetailExportRequest>(REPORT.ACTION_TYPES.RP_EXPORT, async (params, thunkAPI) => {
  try {
    return await api.reportApi.rp_ExportExcelApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const loadReportNowApi = createAsyncThunk<any, IReportLoadNow>(REPORT.ACTION_TYPES.LOAD_NOW, async (params, thunkAPI) => {
  try { 
    return await api.reportApi.loadReportNowApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const reportSlice = createSlice({
  name: 'report',
  initialState,
  reducers: {
    updateReport: (state, action: PayloadAction<IReport>) => {
      state.selected = action.payload
    }
  },
  extraReducers: builder => {
    builder.addCase(addApi.fulfilled, (state) => {
      state.checkInit = 1
    })
    builder.addCase(addApi.pending, (state) => {
      state.checkInit = 2
    })
    builder.addCase(addApi.rejected, (state) => {
      state.checkInit = 3
    })
    builder.addCase(deleteApi.fulfilled, (state) => {
      state.checkInit = 1
    })
    builder.addCase(deleteApi.pending, (state) => {
      state.checkInit = 2
    })
    builder.addCase(deleteApi.rejected, (state) => {
      state.checkInit = 3
    })
    builder.addCase(editApi.fulfilled, (state) => {
      state.checkInit = 1
    })
    builder.addCase(editApi.pending, (state) => {
      state.checkInit = 2
    })
    builder.addCase(editApi.rejected, (state) => {
      state.checkInit = 3
    })
    builder.addCase(loadReportNowApi.fulfilled, (state) => {
      state.checkInit = 1
    })
    builder.addCase(loadReportNowApi.pending, (state) => {
      state.checkInit = 2
    })
    builder.addCase(loadReportNowApi.rejected, (state) => {
      state.checkInit = 3
    })
  }
})

export const { updateReport } = reportSlice.actions