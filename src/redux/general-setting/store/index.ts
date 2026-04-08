import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import generalSettingApi from "../api"
import { GENERAL_SETTING } from "../constants"

interface IFState {
  checkInit: boolean
}

const initialState: IFState = {
  checkInit: true
}

export const getListBoxApi = createAsyncThunk<any, any>(GENERAL_SETTING.ACTION_TYPES.GET_LIST, async (params, thunkAPI) => {
  try {
    return await generalSettingApi.getListBoxApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const updateApi = createAsyncThunk<any, any>(GENERAL_SETTING.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try {
    return await generalSettingApi.updateApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(GENERAL_SETTING.ACTION_TYPES.DELETE, async (params, thunkAPI) => {
  try {
    return await generalSettingApi.deleteApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const printDocumentApi = createAsyncThunk<any, any>(GENERAL_SETTING.ACTION_TYPES.PRINT_DOCUMENT, async (params, thunkAPI) => {
  try {
    return await generalSettingApi.printDocumentApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const generalSettingSlice = createSlice({
  name: 'GeneralSetting',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(updateApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(updateApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(updateApi.rejected, (state) => {
      state.checkInit = true
    })
    builder.addCase(deleteApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(deleteApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(deleteApi.rejected, (state) => {
      state.checkInit = true
    })
  }
})