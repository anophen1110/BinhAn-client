// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { EMPLOYEES_HRM } from '@src/domain/constants'
import { IEmployee, IEmployeeListBoxApi, IFDataEmployee, IFPagingPostEmployeeApi, IFResponseListEmployeeApi, IListBoxIdApi } from '@src/domain/models/IEmployee'
import { IFopPagingRequest } from '@src/domain/models/IModel'

// Api Imports
import api from '@src/infra/api'

interface IFEmployeeState {
  items: IFDataEmployee[]
  checkInit: boolean
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataEmployee | null
}

const initialState: IFEmployeeState = {
  items: [],
  checkInit: true,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const export_download = createAsyncThunk<any, any>(EMPLOYEES_HRM.ACTION_TYPES.EXPORT, async (params, thunkAPI) => {
  try {
    return await api.employeeHrmApi.exportEmployeeApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const getPagingByTimekeepingIdApi = createAsyncThunk<any, IFopPagingRequest>(EMPLOYEES_HRM.ACTION_TYPES.GET_PAGING_BY_TIMEKEEPINGID, async (params, thunkAPI) => {
  try {
    const response: IFResponseListEmployeeApi = await api.employeeHrmApi.getPagingByTimekeepingIdApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const relatedInformationEmployeeApi = createAsyncThunk<any, any>(EMPLOYEES_HRM.ACTION_TYPES.RELATEDINFORMATION, async (params, thunkAPI) => {
  try {
    const response: IFResponseListEmployeeApi = await api.employeeHrmApi.relatedInformationEmployeeApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getPagingApi = createAsyncThunk<any, IFopPagingRequest>(EMPLOYEES_HRM.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListEmployeeApi = await api.employeeHrmApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const postPagingApi = createAsyncThunk<any, IFPagingPostEmployeeApi>(EMPLOYEES_HRM.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListEmployeeApi = await api.employeeHrmApi.postPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const employeeBankApi = createAsyncThunk<any, any>(EMPLOYEES_HRM.ACTION_TYPES.EMPLOYEES_BANK, async (params, thunkAPI) => {
  try {
    const response = await api.employeeHrmApi.employeeBankApi(params.id, params.data)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const validateExcelApi = createAsyncThunk<any, any>(EMPLOYEES_HRM.ACTION_TYPES.VALIDATE_EXCEL_EMPLOYEES, async (param, thunkAPI) => {
  try {
    return await api.employeeHrmApi.validateExcelEmployeeApi(param)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const getByIdApi = createAsyncThunk<any, string>(EMPLOYEES_HRM.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.employeeHrmApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getByUserIdApi = createAsyncThunk<any, string>(EMPLOYEES_HRM.ACTION_TYPES.GET_BY_USERID, async (id, thunkAPI) => {
  try {
    return await api.employeeHrmApi.getByUserIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any, IEmployeeListBoxApi>(EMPLOYEES_HRM.ACTION_TYPES.GET_LIST, async (param, thunkAPI) => {
  try {
    const response: IFDataEmployee = await api.employeeHrmApi.getListApi(param)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getListBoxApi = createAsyncThunk<any, IListBoxIdApi>(EMPLOYEES_HRM.ACTION_TYPES.GET_LIST_COMBOBOX_EMPLOYEE_ID_API, async (name, thunkAPI) => {
  try {
    const response: IFDataEmployee = await api.employeeHrmApi.getListBoxIdApi(name)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IEmployee>(EMPLOYEES_HRM.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try {
    return await api.employeeHrmApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IEmployee>(EMPLOYEES_HRM.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try {
    return await api.employeeHrmApi.editApi(params.id, params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(EMPLOYEES_HRM.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try {
    return await api.employeeHrmApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const importExcelApi = createAsyncThunk<any, any>(EMPLOYEES_HRM.ACTION_TYPES.IMPORT_EXCEL_EMPLOYEES, async (params, thunkAPI) => {
  try {
    return await api.employeeHrmApi.importExcelEmployeeApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const employeeHrmSlice = createSlice({
  name: 'employee',
  initialState,
  reducers: {
    updateemployeePlans: (state, action: PayloadAction<IFDataEmployee>) => {
      state.selected = action.payload
    }
  },
  extraReducers: builder => {
    //  ADD
    builder.addCase(addApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(addApi.rejected, (state) => {
      state.checkInit = true
    })
    builder.addCase(addApi.pending, (state) => {
      state.checkInit = false
    })
    //  DELETE
    builder.addCase(deleteApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(deleteApi.rejected, (state) => {
      state.checkInit = true
    })
    builder.addCase(deleteApi.pending, (state) => {
      state.checkInit = false
    })
    // EDIT
    builder.addCase(editApi.fulfilled, (state) => {
      state.checkInit = true
    })
    builder.addCase(editApi.rejected, (state) => {
      state.checkInit = true
    })
    builder.addCase(editApi.pending, (state) => {
      state.checkInit = false
    })
  }
})

export const { updateemployeePlans } = employeeHrmSlice.actions
