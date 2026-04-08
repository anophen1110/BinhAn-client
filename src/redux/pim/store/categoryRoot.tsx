// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

// ** Imports constants
import { CATEGORYROOT} from '@src/domain/constants'
import { IFDataCategoryRoot, IFPagingProductCategoryApi, IFResponseListProductCategoryApi } from '@src/domain/models/ICategoryRoot'
import { IFApiParamsOld } from '@src/domain/models/IModel'

interface IFEmployeeState {
  items: IFDataCategoryRoot[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataCategoryRoot | null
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

export const getPagingApi = createAsyncThunk<any, IFApiParamsOld>(CATEGORYROOT.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    return await api.categoryRootApi.getPagingApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getPagingByTreeApi = createAsyncThunk<any, IFPagingProductCategoryApi>(CATEGORYROOT.ACTION_TYPES.GET_DATA_TREE, async (params, thunkAPI) => {
  try {
    const response: IFResponseListProductCategoryApi = await api.categoryRootApi.getPagingByTreeApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const categoryRootSlice = createSlice({
  name: 'categoryRoot',
  initialState,
  reducers: {
    updateCategoryRoot: (state, action: PayloadAction<IFDataCategoryRoot>) => {
      state.selected = action.payload
    }
  },
  extraReducers: () => {
  }
})

export const { updateCategoryRoot } = categoryRootSlice.actions
