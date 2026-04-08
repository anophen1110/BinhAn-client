// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataPurchaseContract,
  IFResponseListPurchaseContractApi,
  IProcessRequest
} from '@src/domain/models/IPurchaseContract'
import { IFPagingApiParams } from '@src/domain/models/IPaging'

// ** Imports constants
import { PURCHASECONTRACT, PURCHASECONTRACTMEDIA} from '@src/domain/constants'
import { IFDataMedia, IFMediaApi, IFPagingMediaApi, IFResponseListMediaApi } from '@src/domain/models/IMedia'
import { IPurchaseContractDetailImportExcel } from '@src/domain/models/IPurchaseContractDetail'
import { IGetItemRq } from '@src/domain/models/IPurchaseOrder'

interface IFIncotermState {
  items: IFDataPurchaseContract[]
  checkInit: boolean
  mediaInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataPurchaseContract | null
}

const initialState: IFIncotermState = {
  items: [],
  checkInit: false,
  mediaInit: false,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IFPagingApiParams>(PURCHASECONTRACT.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListPurchaseContractApi = await api.purchaseContractApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByIdApi = createAsyncThunk<any, IGetItemRq>(PURCHASECONTRACT.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.purchaseContractApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getPOByContractDetailIdApi = createAsyncThunk<any, string>(PURCHASECONTRACT.ACTION_TYPES.GET_PURCHASEORDERREFERENCE, async (id, thunkAPI) => {
  try {
    return await api.purchaseContractApi.getPOByContractDetailIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any, any>(PURCHASECONTRACT.ACTION_TYPES.GET_LIST, async (status, thunkAPI) => {
  try {
    const response: IFDataPurchaseContract = await api.purchaseContractApi.getlistApi(status)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getAllApi = createAsyncThunk<any, any>(PURCHASECONTRACT.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataPurchaseContract = await api.purchaseContractApi.getAllApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataPurchaseContract>(PURCHASECONTRACT.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.purchaseContractApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataPurchaseContract>(PURCHASECONTRACT.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.purchaseContractApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editAPartApi = createAsyncThunk<any, IFDataPurchaseContract>(PURCHASECONTRACT.ACTION_TYPES.UPDATE_A_PART, async (params, thunkAPI) => {
  try { 
    return await api.purchaseContractApi.editAPartApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const liquidationApi = createAsyncThunk<any, any>(PURCHASECONTRACT.ACTION_TYPES.LIQUIDATION, async (params, thunkAPI) => {
  try { 
    return await api.purchaseContractApi.liquidationApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(PURCHASECONTRACT.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.purchaseContractApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const processApi = createAsyncThunk<any, IProcessRequest>(PURCHASECONTRACT.ACTION_TYPES.PROCESS, async (params, thunkAPI) => {
  try { 
    return await api.purchaseContractApi.processApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const validateExcelApi = createAsyncThunk<any, IPurchaseContractDetailImportExcel>(PURCHASECONTRACT.ACTION_TYPES.VALIDATE_EXCEL, async (params, thunkAPI) => {
  try { 
    return await api.purchaseContractApi.validateExcelApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const getPagingProductMediaApi = createAsyncThunk<any, IFPagingMediaApi>(PURCHASECONTRACTMEDIA.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListMediaApi = await api.purchaseContractMediaApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const addPurchaseContractMediaApi = createAsyncThunk<any, IFMediaApi>(PURCHASECONTRACTMEDIA.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try {
    const rs: any = await api.fileApi.uploadImage(params.data, params.onUploadProcess)
    if ((!rs?.errors || rs?.errors?.length === 0) && (!rs?.detailErrors || rs?.detailErrors?.length === 0)) {
      const data: IFDataMedia = {
        id: "",
        name: rs.name,
        path: rs.path,
        mediaType: rs.type,
        recordId: params.recordId,
        displayOrder: 0
      }
      return await api.purchaseContractMediaApi.addApi(data)
    } else {
      return thunkAPI.rejectWithValue({ error: rs?.detailErrors ? rs?.detailErrors : rs?.errors })
    }
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ errors: error })
  }
})
export const editPurchaseContractMediaApi = createAsyncThunk<any, IFDataMedia>(PURCHASECONTRACTMEDIA.ACTION_TYPES.EDIT_API, async (params, thunkAPI) => {
  try {
    return await api.purchaseContractMediaApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const deletePurchaseContractMediaApi = createAsyncThunk<any, string>(PURCHASECONTRACTMEDIA.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try {
    return await api.purchaseContractMediaApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const purchaseContractSlice = createSlice({
  name: 'purchaseContract',
  initialState,
  reducers: {
    updatePurchaseContract: (state, action: PayloadAction<IFDataPurchaseContract>) => {
      state.selected = action.payload
    }
  },
  extraReducers: builder => {
    builder.addCase(addApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(liquidationApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(deleteApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(editApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(processApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(addPurchaseContractMediaApi.fulfilled, (state) => {
      state.mediaInit = !state.mediaInit
    })
    builder.addCase(editPurchaseContractMediaApi.fulfilled, (state) => {
      state.mediaInit = !state.mediaInit
    })
    builder.addCase(deletePurchaseContractMediaApi.fulfilled, (state) => {
      state.mediaInit = !state.mediaInit
    })
  }
})

export const { updatePurchaseContract } = purchaseContractSlice.actions
