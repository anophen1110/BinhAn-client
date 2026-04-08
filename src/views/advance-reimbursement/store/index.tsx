// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'


// ** Imports constants
import { ADVANCEREIMBURSEMENT } from '@src/domain/constants'
import { IFAdvanceReimbursement, IFListboxAdvanceReimbursementApi, IFUpdateStatusAdvanceReimbursement } from '@src/domain/models/IAdvanceReimbursement'

interface IFAdvanceReimbursementState {
  items: IFAdvanceReimbursement[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFAdvanceReimbursement | null
}

const initialState: IFAdvanceReimbursementState = {
  items: [],
  checkInit: true,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getByIdApi = createAsyncThunk<any, string>(ADVANCEREIMBURSEMENT.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.advancereimbursementApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getListBoxApi = createAsyncThunk<any, IFListboxAdvanceReimbursementApi>(ADVANCEREIMBURSEMENT.ACTION_TYPES.GET_LISTBOX, async (params, thunkAPI) => {
  try {
    return await api.advancereimbursementApi.getListBoxApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const get_all = createAsyncThunk<any>(ADVANCEREIMBURSEMENT.ACTION_TYPES.GET_ALL, async (params, thunkAPI) => {
  try {
    return await api.advancereimbursementApi.getAllApi()
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})
export const addApi = createAsyncThunk<any, IFAdvanceReimbursement>(ADVANCEREIMBURSEMENT.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try {
    return await api.advancereimbursementApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFAdvanceReimbursement>(ADVANCEREIMBURSEMENT.ACTION_TYPES.EDIT, async (params, thunkAPI) => {
  try {
    return await api.advancereimbursementApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(ADVANCEREIMBURSEMENT.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try {
    return await api.advancereimbursementApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const updateStatusApi = createAsyncThunk<any, IFUpdateStatusAdvanceReimbursement>(ADVANCEREIMBURSEMENT.ACTION_TYPES.UPDATE_STATUS, async (params, thunkAPI) => {
  try {
    return await api.advancereimbursementApi.updateStatusApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const advanceReimbursementSlice = createSlice({
  name: 'advanceReimbursement',
  initialState,
  reducers: {
    updateIndustryPlans: (state, action: PayloadAction<IFAdvanceReimbursement>) => {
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
  }
})

export const { updateIndustryPlans } = advanceReimbursementSlice.actions
