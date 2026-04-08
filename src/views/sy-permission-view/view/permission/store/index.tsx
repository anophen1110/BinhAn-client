// ** Redux Imports
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'
import { PERMISSION } from '@src/views/sy-permission-view/domain/constants'


// ** Imports constants
import { IFDataGetPagingIdentityToAddApi, IFDataGetPermissionGroupUserApi, IFDataGetPermissionInfoApi, IFDataGetPermissionUserApi, IFDataPermissionGroupUserApi, IFDataPermissionUserApi, IFGetViewPermissionApi } from '@src/views/system/domain/models/IPermissions'

interface IFProductState {
  checkInit: boolean
}

const initialState: IFProductState = {
  checkInit: true
}

export const getTreePermission = createAsyncThunk<any, IFGetViewPermissionApi>(PERMISSION.ACTION_TYPES.GET_TREE_PERMISSION, async (params, thunkAPI) => {
  try {
    return await api.genericPermissionApi.getTreePermissionApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getTreeResourcePermissionApi = createAsyncThunk<any, IFDataGetPermissionInfoApi>(PERMISSION.ACTION_TYPES.GET_TREE_RESOURCE_PERMISSION, async (params, thunkAPI) => {
  try {
    return await api.genericPermissionApi.getTreeResourcePermissionApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getPermissionGroupUserApi = createAsyncThunk<any, IFDataGetPermissionGroupUserApi>(PERMISSION.ACTION_TYPES.GET_PERMISSION_GROUP_USER, async (params, thunkAPI) => {
  try {
    return await api.genericPermissionApi.getPermissionGroupUserApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getPermissionFunctionApi = createAsyncThunk<any, string>(PERMISSION.ACTION_TYPES.GET_PERMISSION_GROUP_USER, async (resourceId, thunkAPI) => {
  try {
    return await api.genericPermissionApi.getPermissionFunctionApi(resourceId)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getPagingGroupUserByResourceApi = createAsyncThunk<any, IFDataGetPagingIdentityToAddApi>(PERMISSION.ACTION_TYPES.GET_PERMISSION_GROUP_USER, async (params, thunkAPI) => {
  try {
    return await api.genericPermissionApi.getPagingGroupUserByResourceApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getPagingUserByResourceApi = createAsyncThunk<any, IFDataGetPagingIdentityToAddApi>(PERMISSION.ACTION_TYPES.GET_PERMISSION_GROUP_USER, async (params, thunkAPI) => {
  try {
    return await api.genericPermissionApi.getPagingUserByResourceApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getPermissionUserApi = createAsyncThunk<any, IFDataGetPermissionUserApi>(PERMISSION.ACTION_TYPES.GET_PERMISSION_USER, async (params, thunkAPI) => {
  try {
    return await api.genericPermissionApi.getPermissionUserApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addPermissionGroupUserApi = createAsyncThunk<any, IFDataPermissionGroupUserApi>(PERMISSION.ACTION_TYPES.ADD_PERMISSION_GROUP_USER, async (params, thunkAPI) => {
  try {
    return await api.genericPermissionApi.addPermissionGroupUserApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deletePermissionGroupUserApi = createAsyncThunk<any, string>(PERMISSION.ACTION_TYPES.DELETE_PERMISSION_GROUP_USER, async (id, thunkAPI) => {
  try {
    return await api.genericPermissionApi.deletePermissionGroupUserApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addPermissionUserApi = createAsyncThunk<any, IFDataPermissionUserApi>(PERMISSION.ACTION_TYPES.ADD_PERMISSION_USER, async (params, thunkAPI) => {
  try {
    return await api.genericPermissionApi.addPermissionUserApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deletePermissionUserApi = createAsyncThunk<any, string>(PERMISSION.ACTION_TYPES.DELETE_PERMISSION_USER, async (id, thunkAPI) => {
  try {
    return await api.genericPermissionApi.deletePermissionUserApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const permissionViewSlice = createSlice({
  name: 'permissionView',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(addPermissionGroupUserApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(addPermissionGroupUserApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(addPermissionGroupUserApi.rejected, (state) => {
      state.checkInit = true
    })
    builder.addCase(addPermissionUserApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(addPermissionUserApi.pending, (state) => {
      state.checkInit = false
    })
    builder.addCase(addPermissionUserApi.rejected, (state) => {
      state.checkInit = true
    })
  }
})
