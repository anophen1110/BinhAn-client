// ** Redux Imports
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

// Api Imports

// ** Imports constants
import {  USER_CORE, WORKFLOW_COMMENT, WORKFLOW_DEFINITION, WORKFLOW_PROCESS  } from '@src/views/workflow/domain/constants'
import { IWorkflowProcess, IGetWorkflowProcess, IApproveWorkflowProcess } from '@src/views/workflow/domain/models/IWorkflow'
import { workflowApi } from '../api'

interface IWorkflowState {
  checkInitProcess: boolean
  checkInitComment: boolean
  dataWorkflow: any
}

const initialState: IWorkflowState = {
  checkInitProcess: true,
  checkInitComment: true,
  dataWorkflow: {}
}

export const getWorkflowPagingApi = createAsyncThunk<any, any>(WORKFLOW_DEFINITION.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response = await workflowApi.getWorkflowPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const initProcessApi = createAsyncThunk<any, IWorkflowProcess>(WORKFLOW_PROCESS.ACTION_TYPES.INIT_PROCESS, async (params, thunkAPI) => {
  try { 
    return await workflowApi.initProcessApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getProcessApi = createAsyncThunk<any, IGetWorkflowProcess>(WORKFLOW_PROCESS.ACTION_TYPES.GET_PROCESS, async (params, thunkAPI) => {
  try {
    const response = await workflowApi.getProcessApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteProcessApi = createAsyncThunk<any, string>(WORKFLOW_PROCESS.ACTION_TYPES.DELETE_PROCESS, async (id, thunkAPI) => {
  try {
    return await workflowApi.deleteProcessApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const approveProcessApi = createAsyncThunk<any, IWorkflowProcess>(WORKFLOW_PROCESS.ACTION_TYPES.APPROVE_PROCESS, async (params, thunkAPI) => {
  try { 
    return await workflowApi.approveProcessApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const approveMultiProcessApi = createAsyncThunk<any, IApproveWorkflowProcess>(WORKFLOW_PROCESS.ACTION_TYPES.APPROVE_MULTI_PROCESS, async (params, thunkAPI) => {
  try { 
    return await workflowApi.approveMultiProcessApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getCommentPagingApi = createAsyncThunk<any, any>(WORKFLOW_COMMENT.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response = await workflowApi.getCommentPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteCommentApi = createAsyncThunk<any, string>(WORKFLOW_COMMENT.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try {
    return await workflowApi.deleteCommentApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addCommentApi = createAsyncThunk<any, any>(WORKFLOW_COMMENT.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await workflowApi.addCommentApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editCommentApi = createAsyncThunk<any, any>(WORKFLOW_COMMENT.ACTION_TYPES.EDIT, async (params, thunkAPI) => {
  try { 
    return await workflowApi.editCommentApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getUserCorePagingApi = createAsyncThunk<any, any>(USER_CORE.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    return await workflowApi.getUserCorePagingApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const workflowSlice = createSlice({
  name: 'workflow',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(getWorkflowPagingApi.fulfilled, (state, action) => {
      state.dataWorkflow = action.payload
    })
    builder.addCase(initProcessApi.fulfilled, (state) => {
      state.checkInitProcess = true
    })
    builder.addCase(initProcessApi.pending, (state) => {
      state.checkInitProcess = false
    })
    builder.addCase(initProcessApi.rejected, (state) => {
      state.checkInitProcess = true
    })
    builder.addCase(approveProcessApi.fulfilled, (state) => {
      state.checkInitProcess = true
    })
    builder.addCase(approveProcessApi.pending, (state) => {
      state.checkInitProcess = false
    })
    builder.addCase(approveProcessApi.rejected, (state) => {
      state.checkInitProcess = true
    })
    builder.addCase(approveMultiProcessApi.fulfilled, (state) => {
      state.checkInitProcess = true
    })
    builder.addCase(approveMultiProcessApi.pending, (state) => {
      state.checkInitProcess = false
    })
    builder.addCase(approveMultiProcessApi.rejected, (state) => {
      state.checkInitProcess = true
    })
    builder.addCase(addCommentApi.fulfilled, (state) => {
      state.checkInitComment = true
    })
    builder.addCase(addCommentApi.pending, (state) => {
      state.checkInitComment = false
    })
    builder.addCase(addCommentApi.rejected, (state) => {
      state.checkInitComment = true
    })
    builder.addCase(editCommentApi.fulfilled, (state) => {
      state.checkInitComment = true
    })
    builder.addCase(editCommentApi.pending, (state) => {
      state.checkInitComment = false
    })
    builder.addCase(editCommentApi.rejected, (state) => {
      state.checkInitComment = true
    })
    builder.addCase(deleteCommentApi.fulfilled, (state) => {
      state.checkInitComment = true
    })
    builder.addCase(deleteCommentApi.pending, (state) => {
      state.checkInitComment = false
    })
    builder.addCase(deleteCommentApi.rejected, (state) => {
      state.checkInitComment = true
    })
  }
})
