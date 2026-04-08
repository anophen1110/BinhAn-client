// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataWarehouse,
  IFResponseListWarehouseApi,
  IFListboxWarehouseApi
} from '@src/domain/models/IWarehouse'


// ** Imports constants
import { WAREHOUSE} from '@src/domain/constants'
import { IFopPagingRequest } from '@src/domain/models/IModel'
import { getCurrentOrganizationId } from '@src/utility/Utils'

interface IFWarehouseState {
  items: IFDataWarehouse[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataWarehouse | null
}

const initialState: IFWarehouseState = {
  items: [],
  checkInit: false,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}
export const get_list_Combobox = createAsyncThunk(
  WAREHOUSE.ACTION_TYPES.GET_DATA_LIST_WAREHOUSE_COMBOBOX,
  async (_: void, thunkAPI) => {
    try {
      return await api.warehouseApi.getWarehouseComboboxApi({ $status: 1, $organizationId: getCurrentOrganizationId() })
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)
export const getPagingApi = createAsyncThunk<any, IFopPagingRequest>(WAREHOUSE.ACTION_TYPES.GET_DATA, async (params, thunkAPI) => {
  try {
    const response: IFResponseListWarehouseApi = await api.warehouseApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

// export const getByIdApi = createAsyncThunk<any, string>(WAREHOUSE.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
//   try {
//     return await api.warehouseApi.getByIdApi(id)
//   } catch (error: any) {
//     return thunkAPI.rejectWithValue({ error: error.data })
//   }
// })

export const getListBoxApi = createAsyncThunk<any, IFListboxWarehouseApi>(WAREHOUSE.ACTION_TYPES.GET_LISTBOX, async (params, thunkAPI) => {
  try {
    return await api.warehouseApi.getListBoxApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const warehouseSlice = createSlice({
  name: 'warehouse',
  initialState,
  reducers: {
    updatewarehousePlans: (state, action: PayloadAction<IFDataWarehouse>) => {
      state.selected = action.payload
    }
  }
})

export const { updatewarehousePlans } = warehouseSlice.actions
