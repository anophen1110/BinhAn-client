// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataVendor,
  IFResponseListVendorApi
} from '@src/domain/models/IVendor'


// ** Imports constants
import { RETURNORDER, VENDOR, VENDORADDRESS, VENDORBANK, VENDORCONTACT} from '@src/domain/constants'
import { IFPagingApiParams } from '@src/domain/models/IPaging'
import { IFDataVendorContact } from '@src/domain/models/IVendorContact'
import { IFDataVendorAddress } from '@src/domain/models/IVendorAddress'
import { IFDataVendorBank } from '@src/domain/models/IVendorBank'
import { IProgressReturnOrderExportRequest } from '@src/domain/models/IReturnOrder'

interface IFIncotermState {
  items: IFDataVendor[]
  checkInit: boolean
  checkInitAddress: boolean
  checkInitBank: boolean
  checkInitContact: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataVendor | null
}

const initialState: IFIncotermState = {
  items: [],
  checkInit: false,
  checkInitAddress: false,
  checkInitContact: false,
  checkInitBank: false,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFPagingApiParams>(VENDOR.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListVendorApi = await api.vendorApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(VENDOR.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.vendorApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getByCodeApi = createAsyncThunk<any, string>(VENDOR.ACTION_TYPES.GET_BY_CODE, async (id, thunkAPI) => {
  try {
    return await api.vendorApi.getByCodeApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any, any>(VENDOR.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataVendor = await api.vendorApi.getlistApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataVendor>(VENDOR.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.vendorApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const addManyApi = createAsyncThunk<any, IFDataVendor>(VENDOR.ACTION_TYPES.ADD_MANY, async (params, thunkAPI) => {
  try { 
    return await api.vendorApi.addManyApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataVendor>(VENDOR.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.vendorApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(VENDOR.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.vendorApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const addContactApi = createAsyncThunk<any, IFDataVendorContact>(VENDORCONTACT.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.vendorContactApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
 
export const editContactApi = createAsyncThunk<any, IFDataVendorContact>(VENDORCONTACT.ACTION_TYPES.EDIT, async (params, thunkAPI) => {
  try { 
    return await api.vendorContactApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteContactApi = createAsyncThunk<any, string>(VENDORCONTACT.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.vendorContactApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addAddressApi = createAsyncThunk<any, IFDataVendorAddress>(VENDORADDRESS.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.vendorAddressApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editAddressApi = createAsyncThunk<any, IFDataVendorAddress>(VENDORADDRESS.ACTION_TYPES.EDIT, async (params, thunkAPI) => {
  try { 
    return await api.vendorAddressApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteAddressApi = createAsyncThunk<any, string>(VENDORADDRESS.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.vendorAddressApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addBankApi = createAsyncThunk<any, IFDataVendorBank>(VENDORBANK.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.vendorBankApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editBankApi = createAsyncThunk<any, IFDataVendorBank>(VENDORBANK.ACTION_TYPES.EDIT, async (params, thunkAPI) => {
  try { 
    return await api.vendorBankApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteBankApi = createAsyncThunk<any, string>(VENDORBANK.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.vendorBankApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const progressReturnOrrderExportExcelApi = createAsyncThunk<any, IProgressReturnOrderExportRequest>(RETURNORDER.ACTION_TYPES.EXPORT_EXCEL, async (params, thunkAPI) => {
  try {
    const response: any = await api.returnOrderApi.progressReturnOrderExportExcelApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const vendorSlice = createSlice({
  name: 'vendor',
  initialState,
  reducers: {
    updateVendor: (state, action: PayloadAction<IFDataVendor>) => {
      state.selected = action.payload
    }
  },
  extraReducers: builder => { 
    builder.addCase(addApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(addManyApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(deleteApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(editApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(addContactApi.fulfilled, (state) => {
      state.checkInitContact = !state.checkInitContact
    })
    builder.addCase(deleteContactApi.fulfilled, (state) => {
      state.checkInitContact = !state.checkInitContact
    })
    builder.addCase(editContactApi.fulfilled, (state) => {
      state.checkInitContact = !state.checkInitContact
    })
    builder.addCase(addAddressApi.fulfilled, (state) => {
      state.checkInitAddress = !state.checkInitAddress
    })
    builder.addCase(deleteAddressApi.fulfilled, (state) => {
      state.checkInitAddress = !state.checkInitAddress
    })
    builder.addCase(editAddressApi.fulfilled, (state) => {
      state.checkInitAddress = !state.checkInitAddress
    })
    builder.addCase(addBankApi.fulfilled, (state) => {
      state.checkInitBank = !state.checkInitBank
    })
    builder.addCase(deleteBankApi.fulfilled, (state) => {
      state.checkInitBank = !state.checkInitBank
    })
    builder.addCase(editBankApi.fulfilled, (state) => {
      state.checkInitBank = !state.checkInitBank
    })
  }
})

export const { updateVendor } = vendorSlice.actions
