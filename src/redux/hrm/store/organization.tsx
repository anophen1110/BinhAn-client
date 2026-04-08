// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataOrganization
} from '@src/domain/models/IOrganization'


// ** Imports constants
import { ORGANIZATION} from '@src/domain/constants'

interface TFState {
  items: IFDataOrganization[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataOrganization | null
}

const initialState: TFState = {
  items: [],
  checkInit: false,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getlistApi = createAsyncThunk<any>(ORGANIZATION.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataOrganization = await api.organizationApi.getlistOptionApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const organizationSlice = createSlice({
  name: 'organization',
  initialState,
  reducers: {
    updateOrganization: (state, action: PayloadAction<IFDataOrganization>) => {
      state.selected = action.payload
    }
  },
  extraReducers: () => {
  }
})

export const { updateOrganization } = organizationSlice.actions
