// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataCurrency,
  IFOptionCurrencyApi
} from '@src/domain/models/ICurrency'

// ** Imports constants
import { CURRENCY} from '@src/domain/constants'

interface IFEmployeeState {
  items: IFDataCurrency[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataCurrency | null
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

export const getlistApi = createAsyncThunk<any, IFOptionCurrencyApi>(CURRENCY.ACTION_TYPES.GET_LIST_CBX, async (params, thunkAPI) => {
  try {
    const response: IFDataCurrency = await api.currencyApi.getlistApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const currencySlice = createSlice({
  name: 'currencyCode',
  initialState,
  reducers: {
    updateCurrency: (state, action: PayloadAction<IFDataCurrency>) => {
      state.selected = action.payload
    }
  },
  extraReducers: () => {
  }
})

export const { updateCurrency } = currencySlice.actions
