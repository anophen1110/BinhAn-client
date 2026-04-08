// ** Redux Imports
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataEmployeeGroup,
  IFResponseListEmployeeGroupApi
} from '@src/domain/models/IEmployeeGroup'


// ** Imports constants
import { CRITERIAGROUP } from '@src/domain/constants'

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

export const getPagingApi = createAsyncThunk<any, any>(CRITERIAGROUP.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListEmployeeGroupApi = await api.criteriaGroupApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getComboBoxApi = createAsyncThunk(CRITERIAGROUP.ACTION_TYPES.COMBOBOX, async (_: void, thunkAPI) => {
  try {
    const response =  await api.criteriaGroupApi.getByComboBoxApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataEmployeeGroup>(CRITERIAGROUP.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try {
    return await api.criteriaGroupApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(CRITERIAGROUP.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.criteriaGroupApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataEmployeeGroup>(CRITERIAGROUP.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try {
    return await api.criteriaGroupApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(CRITERIAGROUP.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try {
    return await api.criteriaGroupApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const criteriaGroupSlice = createSlice({
  name: 'CriteriaGroup',
  initialState,
  reducers: {},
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