// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataObject,
  IFObjectPagingApi,
  IFResponseListObjectApi
} from '@src/domain/models/IObject'


// ** Imports constants
import { RETURNORDER, OBJECT, OBJECTADDRESS, OBJECTBANK, OBJECTCONTACT} from '@src/domain/constants'
import { IFDataObjectContact } from '@src/domain/models/IObjectContact'
import { IFDataObjectAddress } from '@src/domain/models/IObjectAddress'
import { IFDataObjectBank, IFUpdateObjectAddressRequest, IFUpdateObjectBankRequest, IFUpdateObjectContactRequest } from '@src/domain/models/IObjectBank'
import { IProgressReturnOrderExportRequest } from '@src/domain/models/IReturnOrder'
import { IFStatus } from '@src/domain/models/IModel'

interface IFState {
  items: IFDataObject[]
  checkInit: number
  checkInitAddress: boolean
  checkInitBank: boolean
  checkInitContact: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataObject | null
}

const initialState: IFState = {
  items: [],
  checkInit: 0,
  checkInitAddress: true,
  checkInitContact: true,
  checkInitBank: true,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFObjectPagingApi>(OBJECT.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListObjectApi = await api.objectApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, string>(OBJECT.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.objectApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getByCodeApi = createAsyncThunk<any, string>(OBJECT.ACTION_TYPES.GET_BY_CODE, async (id, thunkAPI) => {
  try {
    return await api.objectApi.getByCodeApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any, any>(OBJECT.ACTION_TYPES.GET_LIST, async (params, thunkAPI) => {
  try {
    const response: IFDataObject = await api.objectApi.getlistApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByAccountIdApi = createAsyncThunk<any, string>(OBJECT.ACTION_TYPES.GET_BY_ACCOUNT_ID, async (id, thunkAPI) => {
  try {
    return await api.objectApi.getByAccountIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataObject>(OBJECT.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.objectApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const importExcelApi = createAsyncThunk<any, IFDataObject>(OBJECT.ACTION_TYPES.IMPORT_EXCEL, async (params, thunkAPI) => {
  try { 
    return await api.objectApi.importExcelApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataObject>(OBJECT.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.objectApi.editApi(params.id ?? '', params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(OBJECT.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.objectApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const addContactApi = createAsyncThunk<any, IFDataObjectContact>(OBJECTCONTACT.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.objectContactApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
 
export const editContactApi = createAsyncThunk<any, IFDataObjectContact>(OBJECTCONTACT.ACTION_TYPES.EDIT, async (params, thunkAPI) => {
  try { 
    return await api.objectContactApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteContactApi = createAsyncThunk<any, string>(OBJECTCONTACT.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.objectContactApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getAddressByObjectIdApi = createAsyncThunk<any, string>(OBJECTADDRESS.ACTION_TYPES.GET_BY_OBJECT_ID, async (id, thunkAPI) => {
  try {
    return await api.objectAddressApi.getByObjectIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addAddressApi = createAsyncThunk<any, IFDataObjectAddress>(OBJECTADDRESS.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.objectAddressApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editAddressApi = createAsyncThunk<any, IFDataObjectAddress>(OBJECTADDRESS.ACTION_TYPES.EDIT, async (params, thunkAPI) => {
  try { 
    return await api.objectAddressApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteAddressApi = createAsyncThunk<any, string>(OBJECTADDRESS.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.objectAddressApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getBankByObjectIdApi = createAsyncThunk<any, string>(OBJECTBANK.ACTION_TYPES.GET_BY_OBJECT_ID, async (id, thunkAPI) => {
  try {
    return await api.objectBankApi.getByObjectIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const addBankApi = createAsyncThunk<any, IFDataObjectBank>(OBJECTBANK.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.objectBankApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editBankApi = createAsyncThunk<any, IFDataObjectBank>(OBJECTBANK.ACTION_TYPES.EDIT, async (params, thunkAPI) => {
  try { 
    return await api.objectBankApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteBankApi = createAsyncThunk<any, string>(OBJECTBANK.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.objectBankApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getlist_fromAccApi = createAsyncThunk<any, IFStatus>(OBJECT.ACTION_TYPES.GET_ACC_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataObject = await api.objectApi.getlistcbx_fromAccApi(id)
    return response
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

export const exportExcelApi = createAsyncThunk<any, IFObjectPagingApi>(OBJECT.ACTION_TYPES.EXPORT_EXCEL, async (params, thunkAPI) => {
  try {
    const response: any = await api.objectApi.exportExcelApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const updateObjectBankApi = createAsyncThunk<any, IFUpdateObjectBankRequest>(OBJECTBANK.ACTION_TYPES.EDIT_BY_OBJECT, async (params, thunkAPI) => {
  try {
    return await api.objectBankApi.editByObjectApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const updateObjectAddressApi = createAsyncThunk<any, IFUpdateObjectAddressRequest>(OBJECTADDRESS.ACTION_TYPES.EDIT_BY_OBJECT, async (params, thunkAPI) => {
  try {
    return await api.objectAddressApi.editByObjectApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const updateObjectContactApi = createAsyncThunk<any, IFUpdateObjectContactRequest>(OBJECTCONTACT.ACTION_TYPES.EDIT_BY_OBJECT, async (params, thunkAPI) => {
  try {
    return await api.objectContactApi.editByObjectApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const objectSlice = createSlice({
  name: 'object',
  initialState,
  reducers: {
    updateObject: (state, action: PayloadAction<IFDataObject>) => {
      state.selected = action.payload
    }
  },
  extraReducers: builder => { 
    builder.addCase(addApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(addApi.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(addApi.rejected, (state) => {
      state.checkInit = 2
    })
    builder.addCase(editApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(editApi.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(editApi.rejected, (state) => {
      state.checkInit = 2
    })
    builder.addCase(deleteApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(deleteApi.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(deleteApi.rejected, (state) => {
      state.checkInit = 2
    })
    builder.addCase(addContactApi.fulfilled, (state) => {
      state.checkInitContact = true
    })
    builder.addCase(addContactApi.pending, (state) => {
      state.checkInitContact = false
    })    
    builder.addCase(addContactApi.rejected, (state) => {
      state.checkInitContact = true
    })
    builder.addCase(importExcelApi.fulfilled, (state) => {
      state.checkInitContact = true
    })
    builder.addCase(importExcelApi.pending, (state) => {
      state.checkInitContact = false
    })    
    builder.addCase(importExcelApi.rejected, (state) => {
      state.checkInitContact = true
    })
    builder.addCase(deleteContactApi.fulfilled, (state) => {
      state.checkInitContact = true
    })
    builder.addCase(deleteContactApi.pending, (state) => {
      state.checkInitContact = false
    })
    builder.addCase(deleteContactApi.rejected, (state) => {
      state.checkInitContact = true
    })
    builder.addCase(editContactApi.fulfilled, (state) => {
      state.checkInitContact = true
    })
    builder.addCase(editContactApi.pending, (state) => {
      state.checkInitContact = false
    })   
    builder.addCase(editContactApi.rejected, (state) => {
      state.checkInitContact = true
    })
    builder.addCase(addAddressApi.fulfilled, (state) => {
      state.checkInitAddress = true
    })
    builder.addCase(addAddressApi.pending, (state) => {
      state.checkInitAddress = false
    })
    builder.addCase(addAddressApi.rejected, (state) => {
      state.checkInitAddress = true
    })
    builder.addCase(deleteAddressApi.fulfilled, (state) => {
      state.checkInitAddress = true
    })
    builder.addCase(deleteAddressApi.pending, (state) => {
      state.checkInitAddress = false
    })
    builder.addCase(deleteAddressApi.rejected, (state) => {
      state.checkInitAddress = true
    })
    builder.addCase(editAddressApi.fulfilled, (state) => {
      state.checkInitAddress = true
    })
    builder.addCase(editAddressApi.pending, (state) => {
      state.checkInitAddress = false
    })
    builder.addCase(editAddressApi.rejected, (state) => {
      state.checkInitAddress = true
    })
    builder.addCase(addBankApi.fulfilled, (state) => {
      state.checkInitBank = true
    })
    builder.addCase(addBankApi.pending, (state) => {
      state.checkInitBank = false
    })
    builder.addCase(addBankApi.rejected, (state) => {
      state.checkInitBank = true
    })
    builder.addCase(deleteBankApi.fulfilled, (state) => {
      state.checkInitBank = true
    })
    builder.addCase(deleteBankApi.pending, (state) => {
      state.checkInitBank = false
    })
    builder.addCase(deleteBankApi.rejected, (state) => {
      state.checkInitBank = true
    })
    builder.addCase(editBankApi.fulfilled, (state) => {
      state.checkInitBank = true
    })
    builder.addCase(editBankApi.pending, (state) => {
      state.checkInitBank = false
    })
    builder.addCase(editBankApi.rejected, (state) => {
      state.checkInitBank = true
    })
  }
})

export const { updateObject } = objectSlice.actions
