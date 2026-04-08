// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataCategory,
  IFListboxCategoryApi
} from '@src/domain/models/ICategory'

// ** Imports constants
import { CATEGORY} from '@src/domain/constants'

interface IFEmployeeState {
  items: IFDataCategory[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataCategory | null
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

export const getOptionApi = createAsyncThunk<any, IFListboxCategoryApi>(CATEGORY.ACTION_TYPES.GET_CBX, async (params, thunkAPI) => {
  try {
    return await api.categoryApi.getOptionApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const categorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: {
    updateCategory: (state, action: PayloadAction<IFDataCategory>) => {
      state.selected = action.payload
    }
  },
  extraReducers: () => {
  }
})

export const { updateCategory } = categorySlice.actions
