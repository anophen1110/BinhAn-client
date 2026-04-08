// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataUnit,
  IFResponseListUnitApi
} from '@src/domain/models/IUnit'

// ** Imports constants
import { UNIT} from '@src/domain/constants'
import { IFopPagingRequest } from '@src/domain/models/IModel'

interface IFEmployeeState {
  items: IFDataUnit[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataUnit | null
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

export const getPagingApi = createAsyncThunk<any, IFopPagingRequest>(UNIT.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListUnitApi = await api.unitApi.getPagingUnitApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const unitSlice = createSlice({
  name: 'unit',
  initialState,
  reducers: {
    updateUnit: (state, action: PayloadAction<IFDataUnit>) => {
      state.selected = action.payload
    }
  },
  extraReducers: () => {
  }
})

export const { updateUnit } = unitSlice.actions
