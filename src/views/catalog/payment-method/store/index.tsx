// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataPaymentMethod,
  IFResponseListPaymentMethodApi,
  IFPagingPaymentMethodApi,
  IFListboxPaymentMethodApi,
  PaymentMethodSort
} from '@src/domain/models/IPaymentMethod'


// ** Imports constants
import { PAYMENTMETHOD } from '@src/domain/constants'

interface IFPaymentMethodState {
  items: IFDataPaymentMethod[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataPaymentMethod | null
}

const initialState: IFPaymentMethodState = {
  items: [],
  checkInit: false,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFPagingPaymentMethodApi>(PAYMENTMETHOD.ACTION_TYPES.GET_DATA, async (params, thunkAPI) => {
  try {
    const response: IFResponseListPaymentMethodApi = await api.paymentMethodApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

// export const getByIdApi = createAsyncThunk<any, string>(PAYMENTMETHOD.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
//   try {
//     return await api.paymentMethodApi.getByIdApi(id)
//   } catch (error: any) {
//     return thunkAPI.rejectWithValue({ error: error.data })
//   }
// })

export const getListBoxApi = createAsyncThunk<any, IFListboxPaymentMethodApi>(PAYMENTMETHOD.ACTION_TYPES.GET_LISTBOX, async (params, thunkAPI) => {
  try {
    return await api.paymentMethodApi.getListBoxApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const get_all = createAsyncThunk<any>(PAYMENTMETHOD.ACTION_TYPES.GET_ALL_PAYMENTMETHOD, async (params, thunkAPI) => {
  try {
    return await api.paymentMethodApi.getPaymentMethodAllApi()
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})
export const addApi = createAsyncThunk<any, IFDataPaymentMethod>(PAYMENTMETHOD.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try {
    return await api.paymentMethodApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataPaymentMethod>(PAYMENTMETHOD.ACTION_TYPES.EDIT, async (params, thunkAPI) => {
  try {
    return await api.paymentMethodApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(PAYMENTMETHOD.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try {
    return await api.paymentMethodApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const update_sort = createAsyncThunk<any, PaymentMethodSort>(PAYMENTMETHOD.ACTION_TYPES.EDIT_PAYMENTMETHOD_SORT, async (params, thunkAPI) => {
  try {
    return await api.paymentMethodApi.editPaymentMethodSortApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})
export const paymentMethodSlice = createSlice({
  name: 'paymentMethod',
  initialState,
  reducers: {
    updatepaymentMethodPlans: (state, action: PayloadAction<IFDataPaymentMethod>) => {
      state.selected = action.payload
    }
  },
  extraReducers: builder => {
    builder.addCase(addApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(deleteApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(editApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(update_sort.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
  }
})

export const { updatepaymentMethodPlans } = paymentMethodSlice.actions
