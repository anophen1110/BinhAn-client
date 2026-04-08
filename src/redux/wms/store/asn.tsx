import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { ASN } from "@src/domain/constants"
import {
  IAsn,
  AsnSort,
  ICancelRequest
} from "@src/domain/models/IAsn"
import { IAsnDetailValidateExcel } from "@src/domain/models/IAsnDetail"
import { IFopPagingRequest } from "@src/domain/models/IModel"
import api from "@src/infra/api"

interface IFState {
  checkInit: number
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
}
const initialState: IFState = {
  checkInit: 0,
  total: 0,
  pageIndex: 0,
  pageSize: 20,
  successfully: false
}
export const get = createAsyncThunk<any, string>(
  ASN.ACTION_TYPES.GET_ASN,
  async (params, thunkAPI) => {
    try {
      return await api.getAsnApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const getAsn_ItemReceiptApi = createAsyncThunk<any, string>(
  ASN.ACTION_TYPES.GET_ASN_ITEMRECEIPT,
  async (params, thunkAPI) => {
    try {
      return await api.getAsn_ItemReceiptApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const confirm = createAsyncThunk<any, string>(
  ASN.ACTION_TYPES.CONFIRM_ASN,
  async (params, thunkAPI) => {
    try {
      return await api.confirmAsnApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const get_list = createAsyncThunk<any, IFopPagingRequest>(
  ASN.ACTION_TYPES.GET_DATA_LIST_ASN,
  async (params, thunkAPI) => {
    try {
      return await api.getAsnPagingApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const get_list_Combobox = createAsyncThunk(
  ASN.ACTION_TYPES.GET_DATA_LIST_ASN_COMBOBOX,
  async (_: void, thunkAPI) => {
    try {
      return await api.getAsnComboboxApi()
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const add = createAsyncThunk<any, IAsn>(
  ASN.ACTION_TYPES.ADD_ASN,
  async (params, thunkAPI) => {
    try {
      return await api.addAsnApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const update_sort = createAsyncThunk<any, AsnSort>(
  ASN.ACTION_TYPES.EDIT_ASN_Sort,
  async (params, thunkAPI) => {
    try {
      return await api.editAsnSortApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const update = createAsyncThunk<any, IAsn>(
  ASN.ACTION_TYPES.EDIT_ASN,
  async (params, thunkAPI) => {
    try {
      return await api.editAsnApi(params.id ?? '', params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const cancel = createAsyncThunk<any, ICancelRequest>(
  ASN.ACTION_TYPES.CANCEL_ASN,
  async (params, thunkAPI) => {
    try {
      return await api.cancelAsnApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const deletes = createAsyncThunk<any, string>(
  ASN.ACTION_TYPES.DELETE_ASN,
  async (params, thunkAPI) => {
    try {
      return await api.deleteAsnApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const asnDetailValidateExcelApi = createAsyncThunk<any, IAsnDetailValidateExcel>(
  ASN.ACTION_TYPES.VALIDATE_EXCEL,
  async (params, thunkAPI) => {
    try {
      return await api.asnDetailValidateExcelApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const inspectionRequestAsnApi = createAsyncThunk<any, { id: string }>(
  ASN.ACTION_TYPES.INSPECTION_REQUEST,
  async (params, thunkAPI) => {
    try {
      return await api.inspectionRequestAsnApi(params)
    } catch (error: any) {
      return thunkAPI.rejectWithValue({ error: error.response.data })
    }
  }
)

export const AsnSlice = createSlice({
  name: "Asn",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(add.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(add.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(add.rejected, (state) => {
      state.checkInit = 2
    })
    builder.addCase(deletes.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(deletes.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(deletes.rejected, (state) => {
      state.checkInit = 2
    })
    builder.addCase(update.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(update.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(update.rejected, (state) => {
      state.checkInit = 2
    })
    builder.addCase(confirm.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(confirm.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(confirm.rejected, (state) => {
      state.checkInit = 2
    })
    builder.addCase(cancel.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(cancel.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(cancel.rejected, (state) => {
      state.checkInit = 2
    })
    builder.addCase(inspectionRequestAsnApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(inspectionRequestAsnApi.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(inspectionRequestAsnApi.rejected, (state) => {
      state.checkInit = 2
    })
  }
})
