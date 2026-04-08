// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataContractType, IFPagingContractTypeApi, IFResponseListContractTypeApi
} from '@src/domain/models/IContractType'

// ** Imports constants
import { CONTRACTTYPE} from '@src/domain/constants'
import { IFStatus } from '@src/domain/models/IModel'

interface IFState {
  items: IFDataContractType[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataContractType | null
}

const initialState: IFState = {
  items: [],
  checkInit: false,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}
export const getlistApi = createAsyncThunk<any, IFStatus>(CONTRACTTYPE.ACTION_TYPES.GET_LIST_CBX, async (params, thunkAPI) => {
  try {
    const response: IFDataContractType = await api.contractTypeApi.getlistApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getPagingApi = createAsyncThunk<any, IFPagingContractTypeApi>(CONTRACTTYPE.ACTION_TYPES.GET_DATA, async (params, thunkAPI) => {
  try {
    const response: IFResponseListContractTypeApi = await api.contractTypeApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataContractType>(CONTRACTTYPE.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try {
    return await api.contractTypeApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataContractType>(CONTRACTTYPE.ACTION_TYPES.EDIT, async (params, thunkAPI) => {
  try {
    return await api.contractTypeApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(CONTRACTTYPE.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try {
    return await api.contractTypeApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const contractTypeSlice = createSlice({
  name: 'contractType',
  initialState,
  reducers: {
    updateContractType: (state, action: PayloadAction<IFDataContractType>) => {
      state.selected = action.payload
    }
  },
  extraReducers: (builder) => {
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

export const { updateContractType } = contractTypeSlice.actions
