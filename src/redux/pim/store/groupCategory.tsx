// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataGroupCategory,
  IFListboxGroupCategoryApi
} from '@src/domain/models/IGroupCategory'

// ** Imports constants
import { GROUPCATEGORY } from '@src/domain/constants'

interface IFEmployeeState {
  items: IFDataGroupCategory[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataGroupCategory | null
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

export const getListBoxApi = createAsyncThunk<any, IFListboxGroupCategoryApi>(GROUPCATEGORY.ACTION_TYPES.GET_LISTBOX, async (params, thunkAPI) => {
  try {
    return await api.groupCategoryApi.getListBoxApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const groupCategorySlice = createSlice({
  name: 'groupCategory',
  initialState,
  reducers: {
    updateGroupCategory: (state, action: PayloadAction<IFDataGroupCategory>) => {
      state.selected = action.payload
    }
  },
  extraReducers: () => {
  }
})

export const { updateGroupCategory } = groupCategorySlice.actions
