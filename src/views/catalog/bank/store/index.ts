import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { BANK } from "@src/domain/constants"
import { IFDataBanks, IFListBoxBanksApi } from "@src/domain/models/IBank"
import { IFPagingApiParams } from "@src/domain/models/IPaging"
import api from "@src/infra/api"

interface IFState {
  checkInit: boolean
}

const initialState: IFState = {
  checkInit: true
}

export const getPagingApi = createAsyncThunk<any, IFPagingApiParams>(BANK.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    return await api.bankApi.getPagingApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const getListBoxApi = createAsyncThunk<any, IFListBoxBanksApi>(BANK.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    return await api.bankApi.getListBoxApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataBanks>(BANK.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try {
    return await api.bankApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const updateApi = createAsyncThunk<any, IFDataBanks>(BANK.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try {
    return await api.bankApi.updateApi(params.id, params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(BANK.ACTION_TYPES.DELETE, async (params, thunkAPI) => {
  try {
    return await api.bankApi.deleteApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const bankSlice = createSlice({
  name: 'Bank',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(addApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(addApi.pending, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(addApi.rejected, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(deleteApi.pending, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(deleteApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(deleteApi.rejected, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(updateApi.pending, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(updateApi.fulfilled, (state) => {
      state.checkInit = !state.checkInit
    })
    builder.addCase(updateApi.rejected, (state) => {
      state.checkInit = !state.checkInit
    })
  }
})