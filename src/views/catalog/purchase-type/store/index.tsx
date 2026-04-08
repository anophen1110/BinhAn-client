// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataPurchaseType,
  IFResponseListPurchaseTypeApi,
  IFPagingPurchaseTypeApi,
  IFListboxPurchaseTypeApi,
  PurchaseTypeSort
} from '@src/domain/models/IPurchaseType'


// ** Imports constants
import { PURCHASETYPE } from '@src/domain/constants'

interface IFPurchaseTypeState {
  items: IFDataPurchaseType[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataPurchaseType | null
}

const initialState: IFPurchaseTypeState = {
  items: [],
  checkInit: false,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFPagingPurchaseTypeApi>(PURCHASETYPE.ACTION_TYPES.GET_DATA, async (params, thunkAPI) => {
  try {
    const response: IFResponseListPurchaseTypeApi = await api.purchaseTypeApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

// export const getByIdApi = createAsyncThunk<any, string>(PURCHASETYPE.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
//   try {
//     return await api.purchaseTypeApi.getByIdApi(id)
//   } catch (error: any) {
//     return thunkAPI.rejectWithValue({ error: error.data })
//   }
// })

export const getListBoxApi = createAsyncThunk<any, IFListboxPurchaseTypeApi>(PURCHASETYPE.ACTION_TYPES.GET_LISTBOX, async (params, thunkAPI) => {
  try {
    return await api.purchaseTypeApi.getListBoxApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const get_all = createAsyncThunk<any>(PURCHASETYPE.ACTION_TYPES.GET_ALL_PURCHASETYPE, async (params, thunkAPI) => {
  try {
    return await api.purchaseTypeApi.getPurchaseTypeAllApi()
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})
export const addApi = createAsyncThunk<any, IFDataPurchaseType>(PURCHASETYPE.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try {
    return await api.purchaseTypeApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataPurchaseType>(PURCHASETYPE.ACTION_TYPES.EDIT, async (params, thunkAPI) => {
  try {
    return await api.purchaseTypeApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(PURCHASETYPE.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try {
    return await api.purchaseTypeApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const update_sort = createAsyncThunk<any, PurchaseTypeSort>(PURCHASETYPE.ACTION_TYPES.EDIT_PURCHASETYPE_SORT, async (params, thunkAPI) => {
  try {
    return await api.purchaseTypeApi.editPurchaseTypeSortApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})
export const purchaseTypeSlice = createSlice({
  name: 'purchaseType',
  initialState,
  reducers: {
    updatepurchaseTypePlans: (state, action: PayloadAction<IFDataPurchaseType>) => {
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

export const { updatepurchaseTypePlans } = purchaseTypeSlice.actions
