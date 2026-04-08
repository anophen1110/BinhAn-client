// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IDepartment,
  IFResponseListDepartmentApi,
  IFPagingApi
} from '@src/domain/models/IDepartment'

// ** Imports constants
import { DEPARTMENT} from '@src/domain/constants'

interface IFEmployeeState {
  items: IDepartment[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IDepartment | null
}

const initialState: IFEmployeeState = {
  items: [],
  checkInit: false,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFPagingApi>(DEPARTMENT.ACTION_TYPES.GET_DATA_LIST_DEPARTMENT, async (params, thunkAPI) => {
  try {
    const response: IFResponseListDepartmentApi = await api.departmentApi.getDepartmentPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(DEPARTMENT.ACTION_TYPES.GET_DEPARTMENT, async (id, thunkAPI) => {
  try {
    return await api.departmentApi.getDepartmentApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any, any>(DEPARTMENT.ACTION_TYPES.GET_DATA_LIST_DEPARTMENT_COMBOBOX_TREE, async (id, thunkAPI) => {
  try {
    const response: IDepartment = await api.departmentApi.getDepartmentOptionTreeApi(id)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const get_department_list_combobox = createAsyncThunk<any, {$organizationId: string}>(DEPARTMENT.ACTION_TYPES.GET_LIST_COMBOBOX_API, async (params, thunkAPI) => {
  try {
    return await api.departmentApi.getDepartmentListCombobox(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const departmentSlice = createSlice({
  name: 'department',
  initialState,
  reducers: {
    updateDepartment: (state, action: PayloadAction<IDepartment>) => {
      state.selected = action.payload
    }
  },
  extraReducers: () => {
  }
})

export const { updateDepartment } = departmentSlice.actions
