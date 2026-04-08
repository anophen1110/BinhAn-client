// ** Redux Imports
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

// Api Imports
import api from '@src/infra/api'

import {
  IFDataPurchaseOrder,
  IFHistoryRequest,
  IFResponseListPurchaseOrderApi,
  IGetItemRq,
  IProgressPurchaseExportRequest,
  IProgressPurchasePaging,
  IPurchaseProductPaging,
  IPurchaseOrderPaging,
  IPurchaseOptionRq,
  IFUpdateCancelOrder
} from '@src/domain/models/IPurchaseOrder'

// ** Imports constants
import { 
  EXPECTEDDELIVERY, 
  ORDERINVOICE, 
  PAYMENT_INFOMATION, 
  PURCHASEORDER, 
  PURCHASEORDERDETAIL
} from '@src/domain/constants'
import { IProcessRequest, IUpdateReceiptStatusRequest } from '@src/domain/models/IPurchaseRequest'
import { IFDataPOInvoice } from '@src/domain/models/IPOInvoice'
import { IFListBoxApi, IFopPagingRequest } from '@src/domain/models/IModel'
import { 
  IExpectedDelivery, 
  IFResponseListExpectedDeliveryApi
} from '@src/domain/models/IExpectedDelivery'
import { IFDataPaymentInfomation, IFPaymentInvoiceChangeLocked, IPayInfoPagingRequest, IRequestAttackFile, IRequestEditPaymentIf } from '@src/domain/models/IPaymentInfomation'
import { IPurchaseOrderDetailImportExcel } from '@src/domain/models/IPurchaseOrderDetail'

interface IFIncotermState {
  items: IFDataPurchaseOrder[]
  checkInit: number
  checkInitInvoice: number
  checkInitExpDeli: number
  checkInitOrdPayment: number
  total: number
  pageIndex: number
  pageSize: number
  successfully: boolean
  selected: IFDataPurchaseOrder | null
}

const initialState: IFIncotermState = {
  items: [],
  checkInit: 0,
  checkInitInvoice: 0,
  checkInitExpDeli: 0,
  checkInitOrdPayment: 0,
  total: 1,
  pageIndex: 1,
  pageSize: 10,
  successfully: false,
  selected: null
}

export const getPagingApi = createAsyncThunk<any, IPurchaseOrderPaging>(PURCHASEORDER.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListPurchaseOrderApi = await api.purchaseOrderApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const approvalApi = createAsyncThunk<any, IProcessRequest>(PURCHASEORDER.ACTION_TYPES.APPROVAL, async (id, thunkAPI) => {
  try {
    return await api.purchaseOrderApi.approvalApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const cancelApi = createAsyncThunk<any, IFUpdateCancelOrder>(PURCHASEORDER.ACTION_TYPES.CANCEL, async (id, thunkAPI) => {
  try {
    return await api.purchaseOrderApi.cancelApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const updateReceiptStatusApi = createAsyncThunk<any, IUpdateReceiptStatusRequest>(PURCHASEORDER.ACTION_TYPES.UPDATE_RECEIPT_STATUS, async (id, thunkAPI) => {
  try {
    return await api.purchaseOrderApi.updateReceiptStatusApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const getByIdApi = createAsyncThunk<any, string>(PURCHASEORDER.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.purchaseOrderApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getItemApi = createAsyncThunk<any, IGetItemRq>(PURCHASEORDER.ACTION_TYPES.GET_ITEM, async (id, thunkAPI) => {
  try {
    return await api.purchaseOrderApi.getItemApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const validateExcelApi = createAsyncThunk<any, IPurchaseOrderDetailImportExcel>(PURCHASEORDERDETAIL.ACTION_TYPES.VALIDATE_EXCEL, async (params, thunkAPI) => {
  try { 
    return await api.purchaseOrderApi.validateExcelApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const getRelatedApi = createAsyncThunk<any, string>(PURCHASEORDER.ACTION_TYPES.GET_RELATED, async (id, thunkAPI) => {
  try {
    return await api.purchaseOrderApi.getRelatedApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistApi = createAsyncThunk<any, IPurchaseOptionRq>(PURCHASEORDER.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataPurchaseOrder = await api.purchaseOrderApi.getlistApi(id)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getHistoryPurchaseProductApi = createAsyncThunk<any, IFHistoryRequest>(PURCHASEORDERDETAIL.ACTION_TYPES.GET_BY_ITEMID, async (params, thunkAPI) => {
  try {
    const response: any = await api.purchaseOrderApi.getHistoryPurchaseProduct(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getProgressPurchaseApi = createAsyncThunk<any, IProgressPurchasePaging>(PURCHASEORDERDETAIL.ACTION_TYPES.ProgressPurchase, async (params, thunkAPI) => {
  try {
    const response: any = await api.purchaseOrderApi.getProgressPurchaseApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const progressPurchaseExportExcelApi = createAsyncThunk<any, IProgressPurchaseExportRequest>(PURCHASEORDERDETAIL.ACTION_TYPES.EXPORT_EXCEL, async (params, thunkAPI) => {
  try {
    const response: any = await api.purchaseOrderApi.progressPurchaseExportExcelApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getAllApi = createAsyncThunk<any, any>(PURCHASEORDER.ACTION_TYPES.GET_LIST, async (id, thunkAPI) => {
  try {
    const response: IFDataPurchaseOrder = await api.purchaseOrderApi.getAllApi()
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addApi = createAsyncThunk<any, IFDataPurchaseOrder>(PURCHASEORDER.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.purchaseOrderApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editApi = createAsyncThunk<any, IFDataPurchaseOrder>(PURCHASEORDER.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.purchaseOrderApi.editApi(params)
  } catch (error: any) {
    console.log(error)
    
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const editRangeInvoiceApi = createAsyncThunk<any, any>(PURCHASEORDER.ACTION_TYPES.EDIT_RANGE_INVOICE, async (params, thunkAPI) => {
  try { 
    return await api.purchaseOrderApi.editRangeInvoiceApi(params)
  } catch (error: any) {
    console.log(error)
    
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const exportExcelApi = createAsyncThunk<any, string>(PURCHASEORDER.ACTION_TYPES.EXPORT_EXCEL, async (id, thunkAPI) => {
  try { 
    return await api.purchaseOrderApi.exportExcelApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteApi = createAsyncThunk<any, string>(PURCHASEORDER.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.purchaseOrderApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addOrderInvoiceApi = createAsyncThunk<any, IFDataPOInvoice>(ORDERINVOICE.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.orderInvoiceApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editOrderInvoiceApi = createAsyncThunk<any, IFDataPOInvoice>(ORDERINVOICE.ACTION_TYPES.EDIT, async (params, thunkAPI) => {
  try { 
    return await api.orderInvoiceApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteOrderInvoiceApi = createAsyncThunk<any, string>(ORDERINVOICE.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.orderInvoiceApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getOrderInvoiceByOrderApi = createAsyncThunk<any, string>(ORDERINVOICE.ACTION_TYPES.GET_BY_ORDER, async (id, thunkAPI) => {
  try {
    return await api.orderInvoiceApi.getByOderApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addPaymentInfomationApi = createAsyncThunk<any, IFDataPaymentInfomation>(PAYMENT_INFOMATION.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.paymentInfomationApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editPaymentInfomationApi = createAsyncThunk<any, IFDataPaymentInfomation>(PAYMENT_INFOMATION.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.paymentInfomationApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editAttachFileApi = createAsyncThunk<any, IRequestAttackFile>(PAYMENT_INFOMATION.ACTION_TYPES.ATTACH_FILE, async (params, thunkAPI) => {
  try { 
    return await api.paymentInfomationApi.editAttachFileApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addRangePaymentInfomationApi = createAsyncThunk<any, IRequestEditPaymentIf>(PAYMENT_INFOMATION.ACTION_TYPES.ADD_RANGE, async (params, thunkAPI) => {
  try { 
    return await api.paymentInfomationApi.addRangeApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editRangePaymentInfomationApi = createAsyncThunk<any, IRequestEditPaymentIf>(PAYMENT_INFOMATION.ACTION_TYPES.UPDATE_RANGE, async (params, thunkAPI) => {
  try { 
    return await api.paymentInfomationApi.editRangeApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deletePaymentInfomationApi = createAsyncThunk<any, string>(PAYMENT_INFOMATION.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.paymentInfomationApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getPaymentInfomationByOrderApi = createAsyncThunk<any, string>(PAYMENT_INFOMATION.ACTION_TYPES.GET_BY_ORDER, async (id, thunkAPI) => {
  try {
    return await api.paymentInfomationApi.getByOderApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})


export const getPaymentInfomationPagingApi = createAsyncThunk<any, IPayInfoPagingRequest>(PAYMENT_INFOMATION.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: any = await api.paymentInfomationApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getlistPaymentInfomationApi = createAsyncThunk<any, IFListBoxApi>(PAYMENT_INFOMATION.ACTION_TYPES.GET_LIST, async (params, thunkAPI) => {
  try {
    return await api.paymentInfomationApi.getlistApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getPaymentInfomationByIdApi = createAsyncThunk<any, string>(PAYMENT_INFOMATION.ACTION_TYPES.GET_BY_ID, async (id, thunkAPI) => {
  try {
    return await api.paymentInfomationApi.getByIdApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.response.data })
  }
})

export const changeLockedApi = createAsyncThunk<any, IFPaymentInvoiceChangeLocked>(PAYMENT_INFOMATION.ACTION_TYPES.CHANGE_LOCKED, async (params, thunkAPI) => {
  try {
    return await api.paymentInfomationApi.changeLockedApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getPurchaseProductPagingApi = createAsyncThunk<any, IPurchaseProductPaging>(PURCHASEORDERDETAIL.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListPurchaseOrderApi = await api.purchaseOrderApi.getPurchaseProductPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const postPurchaseProductPagingApi = createAsyncThunk<any, IPurchaseProductPaging>(PURCHASEORDERDETAIL.ACTION_TYPES.POST_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListPurchaseOrderApi = await api.purchaseOrderApi.postPurchaseProductPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getExpectedDeliveryByOrderApi = createAsyncThunk<any, {listGuid: string}>(EXPECTEDDELIVERY.ACTION_TYPES.GET_BY_ORDER, async (params, thunkAPI) => {
  try {
    const response: IFResponseListExpectedDeliveryApi = await api.expectedDeliveryApi.getByOrderApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const getPagingExpectedDeliveryApi = createAsyncThunk<any, IFopPagingRequest>(EXPECTEDDELIVERY.ACTION_TYPES.GET_PAGING, async (params, thunkAPI) => {
  try {
    const response: IFResponseListExpectedDeliveryApi = await api.expectedDeliveryApi.getPagingApi(params)
    return response
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addExpectedDeliveryApi = createAsyncThunk<any, IExpectedDelivery>(EXPECTEDDELIVERY.ACTION_TYPES.ADD, async (params, thunkAPI) => {
  try { 
    return await api.expectedDeliveryApi.addApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const addRangeExpectedDeliveryApi = createAsyncThunk<any, {listGuidPurchaseProduct:string[], list: IExpectedDelivery[]}>(EXPECTEDDELIVERY.ACTION_TYPES.ADD_RANGE, async (params, thunkAPI) => {
  try { 
    return await api.expectedDeliveryApi.addRangeApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const editExpectedDeliveryApi = createAsyncThunk<any, IExpectedDelivery>(EXPECTEDDELIVERY.ACTION_TYPES.UPDATE, async (params, thunkAPI) => {
  try { 
    return await api.expectedDeliveryApi.editApi(params)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})

export const deleteExpectedDeliveryApi = createAsyncThunk<any, string>(EXPECTEDDELIVERY.ACTION_TYPES.DELETE, async (id, thunkAPI) => {
  try { 
    return await api.expectedDeliveryApi.deleteApi(id)
  } catch (error: any) {
    return thunkAPI.rejectWithValue({ error: error.data })
  }
})
export const purchaseOrderSlice = createSlice({
  name: 'purchaseOrder',
  initialState,
  reducers: {
    updatePurchaseOrder: (state, action: PayloadAction<IFDataPurchaseOrder>) => {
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
    builder.addCase(approvalApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(approvalApi.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(approvalApi.rejected, (state) => {
      state.checkInit = 2
    })
    builder.addCase(cancelApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(cancelApi.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(cancelApi.rejected, (state) => {
      state.checkInit = 2
    })
    builder.addCase(updateReceiptStatusApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(updateReceiptStatusApi.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(updateReceiptStatusApi.rejected, (state) => {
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
    builder.addCase(editApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(editApi.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(editApi.rejected, (state) => {
      state.checkInit = 2
    })
    builder.addCase(editRangeInvoiceApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(editRangeInvoiceApi.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(editRangeInvoiceApi.rejected, (state) => {
      state.checkInit = 2
    })
    //
    builder.addCase(addOrderInvoiceApi.fulfilled, (state) => {
      state.checkInitInvoice = 0
    })
    builder.addCase(addOrderInvoiceApi.pending, (state) => {
      state.checkInitInvoice = 1
    })
    builder.addCase(addOrderInvoiceApi.rejected, (state) => {
      state.checkInitInvoice = 2
    })
    builder.addCase(deleteOrderInvoiceApi.fulfilled, (state) => {
      state.checkInitInvoice = 0
    })
    builder.addCase(deleteOrderInvoiceApi.pending, (state) => {
      state.checkInitInvoice = 1
    })
    builder.addCase(deleteOrderInvoiceApi.rejected, (state) => {
      state.checkInitInvoice = 2
    })
    builder.addCase(editOrderInvoiceApi.fulfilled, (state) => {
      state.checkInitInvoice = 0
    })
    builder.addCase(editOrderInvoiceApi.pending, (state) => {
      state.checkInitInvoice = 1
    })
    builder.addCase(editOrderInvoiceApi.rejected, (state) => {
      state.checkInitInvoice = 2
    })
    //
    builder.addCase(addRangePaymentInfomationApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(addRangePaymentInfomationApi.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(addRangePaymentInfomationApi.rejected, (state) => {
      state.checkInit = 2
    })
    builder.addCase(deletePaymentInfomationApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(deletePaymentInfomationApi.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(deletePaymentInfomationApi.rejected, (state) => {
      state.checkInit = 2
    })
    builder.addCase(editRangePaymentInfomationApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(editRangePaymentInfomationApi.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(editRangePaymentInfomationApi.rejected, (state) => {
      state.checkInit = 2
    })
    builder.addCase(changeLockedApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(changeLockedApi.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(changeLockedApi.rejected, (state) => {
      state.checkInit = 2
    })
    builder.addCase(addPaymentInfomationApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(addPaymentInfomationApi.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(addPaymentInfomationApi.rejected, (state) => {
      state.checkInit = 2
    })
    builder.addCase(editPaymentInfomationApi.fulfilled, (state) => {
      state.checkInit = 0
    })
    builder.addCase(editPaymentInfomationApi.pending, (state) => {
      state.checkInit = 1
    })
    builder.addCase(editPaymentInfomationApi.rejected, (state) => {
      state.checkInit = 2
    })
    //
    builder.addCase(addExpectedDeliveryApi.fulfilled, (state) => {
      state.checkInitExpDeli = 0
    })
    builder.addCase(addExpectedDeliveryApi.pending, (state) => {
      state.checkInitExpDeli = 1
    })
    builder.addCase(addExpectedDeliveryApi.rejected, (state) => {
      state.checkInitExpDeli = 2
    })
    builder.addCase(addRangeExpectedDeliveryApi.fulfilled, (state) => {
      state.checkInitExpDeli = 0
    })
    builder.addCase(addRangeExpectedDeliveryApi.pending, (state) => {
      state.checkInitExpDeli = 1
    })
    builder.addCase(addRangeExpectedDeliveryApi.rejected, (state) => {
      state.checkInitExpDeli = 2
    })
    builder.addCase(editExpectedDeliveryApi.fulfilled, (state) => {
      state.checkInitExpDeli = 0
    })
    builder.addCase(editExpectedDeliveryApi.pending, (state) => {
      state.checkInitExpDeli = 1
    })
    builder.addCase(editExpectedDeliveryApi.rejected, (state) => {
      state.checkInitExpDeli = 2
    })
    builder.addCase(deleteExpectedDeliveryApi.fulfilled, (state) => {
      state.checkInitExpDeli = 0
    })
    builder.addCase(deleteExpectedDeliveryApi.pending, (state) => {
      state.checkInitExpDeli = 1
    })
    builder.addCase(deleteExpectedDeliveryApi.rejected, (state) => {
      state.checkInitExpDeli = 2
    })
  }
})

export const { updatePurchaseOrder } = purchaseOrderSlice.actions
