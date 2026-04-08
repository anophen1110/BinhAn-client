// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataEmployeeGroup,
  IFResponseListEmployeeGroupApi,
  IFOptionApi
} from '@src/domain/models/IEmployeeGroup'


// ** Imports constants
import { EMPLOYEEGROUP } from '@src/domain/constants'
import { IFopPagingRequest } from '@src/domain/models/IModel'

interface IFEmployeeGroupState {
  items: IFDataEmployeeGroup[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataEmployeeGroup | null
}

const initialState: IFEmployeeGroupState = {
  items: [],
  checkInit: false,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFopPagingRequest>(EMPLOYEEGROUP.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListEmployeeGroupApi = await api.employeeGroupApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any, IFOptionApi>(EMPLOYEEGROUP.ACTION_TYPES.GET_LIST, async (params, thunkAPI) => {
  try {
    const response: IFDataEmployeeGroup = await api.employeeGroupApi.getlistApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataEmployeeGroup>(EMPLOYEEGROUP.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try {
    return await api.employeeGroupApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(EMPLOYEEGROUP.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.employeeGroupApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataEmployeeGroup>(EMPLOYEEGROUP.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try {
    return await api.employeeGroupApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(EMPLOYEEGROUP.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try {
    return await api.employeeGroupApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const employeeGroupSlice = createSlice({
  name: 'employeeGroup',
  initialState,
  reducers: {
    updateemployeeGroupPlans: (state, action: PayloadAction<IFDataEmployeeGroup>) => {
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

export const { updateemployeeGroupPlans } = employeeGroupSlice.actions
