// ** Redux Imports
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

// ** Imports constants
import { TAX_DECLARERATION_OBJECT} from '@src/domain/constants'
import { IFopPagingRequest } from '@src/domain/models/IModel'
import { IFResponseListDepartmentApi } from '@src/domain/models/IDepartment'

interface IFEmployeeState {
  items: any[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: any | null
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

export const getPagingApi = createAsyncThunk<any, IFopPagingRequest>(TAX_DECLARERATION_OBJECT.ACTION_TYPES.GET_TAX_DECLARERATION_OBJECT, async (params, thunkAPI) => {
  try {
    const response: IFResponseListDepartmentApi = await api.taxdeclarationobjectApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const taxdeclarationobjectSlice = createSlice({
  name: 'taxdeclarationobject',
  initialState,
  reducers: {
  },
  extraReducers: () => {
  }
})

export const { } = taxdeclarationobjectSlice.actions
