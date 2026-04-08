// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

// ** Imports constants
import { REQUEST_INSPECTION} from '@src/domain/constants'
import { IRequestInspection } from '@src/domain/models/IRequestInspection'

interface IFIncotermState {
  items: IRequestInspection[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IRequestInspection | null
}

const initialState: IFIncotermState = {
  items: [],
  checkInit: true,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getByIdApi = createAsyncThunk<any, string>(REQUEST_INSPECTION.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.requestInspectionApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IRequestInspection>(REQUEST_INSPECTION.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.requestInspectionApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IRequestInspection>(REQUEST_INSPECTION.ACTION_TYPES.EDIT, async (params, thunkAPI) => {
  try { 
    return await api.requestInspectionApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(REQUEST_INSPECTION.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.requestInspectionApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const requestInspectionSlice = createSlice({
  name: 'requestInspection',
  initialState,
  reducers: {
    updateRequestInspection: (state, action: PayloadAction<IRequestInspection>) => {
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

export const { updateRequestInspection } = requestInspectionSlice.actions
