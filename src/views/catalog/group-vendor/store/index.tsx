// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataGroupVendor,
  IFResponseListGroupVendorApi,
  IFPagingApi,
  IGroupVendorImportExcel,
  IGroupVendorValidateExcel
} from '@src/domain/models/IGroupVendor'


// ** Imports constants
import { GROUPVENDOR} from '@src/domain/constants'

interface IFGroupVendorState {
  items: IFDataGroupVendor[]
  checkInit: any
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataGroupVendor | null
}

const initialState: IFGroupVendorState = {
  items: [],
  checkInit: false,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFPagingApi>(GROUPVENDOR.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListGroupVendorApi = await api.groupVendorApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(GROUPVENDOR.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.groupVendorApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getAllApi = createAsyncThunk<any>(GROUPVENDOR.ACTION_TYPES.GET_ALL, async (id, thunkAPI) => {
  try {
    const response: IFDataGroupVendor = await api.groupVendorApi.getAllApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any>(GROUPVENDOR.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataGroupVendor = await api.groupVendorApi.getlistApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataGroupVendor>(GROUPVENDOR.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.groupVendorApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataGroupVendor>(GROUPVENDOR.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.groupVendorApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(GROUPVENDOR.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.groupVendorApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const groupVendorImportExcelApi = createAsyncThunk<any, IGroupVendorImportExcel>(
  GROUPVENDOR.ACTION_TYPES.IMPORT_EXCEL,
  async (params, thunkAPI) => {
    try {
      return await api.groupVendorApi.groupVendorImportExcelApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)
export const groupVendorValidateExcelApi = createAsyncThunk<any, IGroupVendorValidateExcel>(
  GROUPVENDOR.ACTION_TYPES.VALIDATE_EXCEL,
  async (params, thunkAPI) => {
    try {
      return await api.groupVendorApi.groupVendorValidateExcelApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)


export const groupVendorSlice = createSlice({
  name: 'groupVendor',
  initialState,
  reducers: {
    updateGroupVendor: (state, action: PayloadAction<IFDataGroupVendor>) => {
      state.selected = action.payload
    }
  },
  extraReducers: builder => {
    builder.addCase(addApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(deleteApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(editApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
  }
})

export const { updateGroupVendor } = groupVendorSlice.actions
