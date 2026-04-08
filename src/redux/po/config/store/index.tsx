// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { MASTER_CONFIG } from '@src/domain/constants'

// Api Imports
import api from '@src/infra/api'

// ** Imports constants

interface IFConfig {
  items: any[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: any | null
  configOption: any
}

const initialState: IFConfig = {
  items: [],
  checkInit: false,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null,
  configOption: []
}

export const getConfigOptionApi = createAsyncThunk<{stateId: string}, any>(MASTER_CONFIG.ACTION_TYPES.GET_CONFIG_OPTION, async (props) => {
  try { 
    return await api.configApi.getSystemOption(props)
  } catch (error: any) {
    return null
  }
})

export const configSlice = createSlice({
  name: 'config',
  initialState,
  reducers: {
    handleGetSystemOption: (state, action: PayloadAction<IFConfig>) => {
      state.configOption = action.payload
    }
  },
  extraReducers: () => {
  }
})

export const { handleGetSystemOption } = configSlice.actions
