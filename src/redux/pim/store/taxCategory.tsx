// ** Redux Imports
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

// ** Imports constants
import { TAXCATEGORY} from '@src/domain/constants'
import { IFDataTaxCategory, ITaxCategoryGetOptionRequest } from '@src/domain/models/ITaxCategory'

interface IFEmployeeState {
  items: IFDataTaxCategory[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataTaxCategory | null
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

export const getOptionApi = createAsyncThunk<any, ITaxCategoryGetOptionRequest>(TAXCATEGORY.ACTION_TYPES.GET_CBX, async (params, thunkAPI) => {
  try {
    return await api.taxCategoryApi.getOptionApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const taxCategorySlice = createSlice({
  name: 'taxCategory',
  initialState,
  reducers: {
    updatetaxCategory: () => {
    }
  },
  extraReducers: () => {
  }
})

export const { updatetaxCategory } = taxCategorySlice.actions
