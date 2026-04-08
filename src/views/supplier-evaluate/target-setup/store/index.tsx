// ** Redux Imports
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

import api from '@src/infra/api'

import { TARGETSETUP } from '@src/domain/constants'

interface IFKpiresultsState {
  checkInit: number
}

const initialState: IFKpiresultsState = {
  checkInit: 0
}

export const getPagingApi = createAsyncThunk<any, any>(TARGETSETUP.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    return await api.targetSetupApi.getPagingApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, any>(TARGETSETUP.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try {
    return await api.targetSetupApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const editApi = createAsyncThunk<any, any>(TARGETSETUP.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try {
    return await api.targetSetupApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getListBoxApi = createAsyncThunk<any>(TARGETSETUP.ACTION_TYPES.GETLISTBOX, async (_: void, thunkAPI) => {
  try {
    return await api.targetSetupApi.getListBoxApi()
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getByIdApi = createAsyncThunk<any, any>(TARGETSETUP.ACTION_TYPES.GET_BY_ID, async (params, thunkAPI) => {
  try {
    return await api.targetSetupApi.getByIdBoxApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getByParentIdApi = createAsyncThunk<any, any>(TARGETSETUP.ACTION_TYPES.GET_BY_PARENT_ID, async (params, thunkAPI) => {
  try {
    return await api.targetSetupApi.getByParentIdApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const sortApi = createAsyncThunk<any, any>(TARGETSETUP.ACTION_TYPES.SORT, async (params, thunkAPI) => {
  try {
    return await api.targetSetupApi.sortApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const deleteDataApi = createAsyncThunk<any, any>(TARGETSETUP.ACTION_TYPES.DELETE, async (params, thunkAPI) => {
  try {
    return await api.targetSetupApi.deleteApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getAllApi = createAsyncThunk(TARGETSETUP.ACTION_TYPES.DELETE, async (_: void, thunkAPI) => {
  try {
    return await api.targetSetupApi.getAllApi()
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const targetSetupSlice = createSlice({
  name: 'TargetSetup',
  initialState,
  reducers: {
  },
  extraReducers: builder => {
    builder.addCase(addApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(addApi.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(editApi.rejected, (state) => {
      state.checkInit = 2
    })
    builder.addCase(editApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(editApi.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(addApi.rejected, (state) => {
      state.checkInit = 2
    })
    builder.addCase(sortApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(sortApi.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(sortApi.rejected, (state) => {
      state.checkInit = 2
    })
    builder.addCase(deleteDataApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(deleteDataApi.pending, (state) => {
      state.checkInit = 7
    })
    builder.addCase(deleteDataApi.rejected, (state) => {
      state.checkInit = 2
    })

  }
})
