import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { DEFECTREPORT } from "@src/domain/constants"
import { IDefectReport, IListBox, IPagingParams } from "@src/domain/models/IDefectReport"
import api from "@src/infra/api"

interface IFState {
  checkInit: boolean
  initModal: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
}

const initialState: IFState = {
  checkInit: true,
  initModal: false,
  total: 0,
  pageIndex: 0,
  pageSize: 20,
  successfully: false
}

export const paging = createAsyncThunk<any, IPagingParams>(DEFECTREPORT.ACTION_TYPES.GET_PAGING_DEFECTREPORT, async (params, thunkAPI) => {
  try {
    return await api.getDefectReportPagingApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const getById = createAsyncThunk<any, string>(DEFECTREPORT.ACTION_TYPES.GET_DEFECTREPORT, async (params, thunkAPI) => {
  try {
    return await api.getDefectReportByIdApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})
export const get_list = createAsyncThunk<any, IListBox>(DEFECTREPORT.ACTION_TYPES.GET_DATA_LIST_DEFECTREPORT, async (params, thunkAPI) => {
  try {
    return await api.getListDefectReporApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const add = createAsyncThunk<any, IDefectReport>(DEFECTREPORT.ACTION_TYPES.ADD_DEFECTREPORT, async (params, thunkAPI) => {
  try {
    return await api.addDefectReportApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})


export const update = createAsyncThunk<any, IDefectReport>(DEFECTREPORT.ACTION_TYPES.EDIT_DEFECTREPORT, async (params, thunkAPI) => {
  try {
    return await api.editDefectReportApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const deletes = createAsyncThunk<any, string>(DEFECTREPORT.ACTION_TYPES.DELETE_DEFECTREPORT, async (params, thunkAPI) => {
  try {
    return await api.deleteDefectReportApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const defectReportSlice = createSlice({
  name: 'defectReport',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(add.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(add.rejected, (state) => {
      state.checkInit = true
    })
    builder.addCase(add.pending, (state) => {
      state.checkInit = false
    })

    builder.addCase(deletes.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(deletes.rejected, (state) => {
      state.checkInit = true
    })
    builder.addCase(deletes.pending, (state) => {
      state.checkInit = false
    })

    builder.addCase(update.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(update.rejected, (state) => {
      state.checkInit = true
    })
    builder.addCase(update.pending, (state) => {
      state.checkInit = false
    })
  }
})