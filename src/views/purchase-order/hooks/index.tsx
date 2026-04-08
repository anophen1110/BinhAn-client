import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'

import {
  IFDataPurchaseOrder, 
  IFHistoryRequest, 
  IGetItemRq, 
  IProgressPurchaseExportRequest, 
  IProgressPurchasePaging,
  IPurchaseProductPaging,
  IPurchaseOrderPaging,
  IPurchaseOptionRq,
  IFUpdateCancelOrder
} from '@src/domain/models/IPurchaseOrder'
import { IProcessRequest, IUpdateReceiptStatusRequest } from '@src/domain/models/IPurchaseRequest'
import { IFDataPOInvoice } from '@src/domain/models/IPOInvoice'
import { IFListBoxApi, IFopPagingRequest } from '@src/domain/models/IModel'
import { IExpectedDelivery } from '@src/domain/models/IExpectedDelivery'
import { IFDataPaymentInfomation, IFPaymentInvoiceChangeLocked, IPayInfoPagingRequest, IRequestAttackFile, IRequestEditPaymentIf } from '@src/domain/models/IPaymentInfomation'

export const usePurchaseOrder = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    checkInitInvoice,
    checkInitExpDeli,
    checkInitOrdPayment,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.purchaseOrder)

  const getPurchaseOrderPagingApi = (params: IPurchaseOrderPaging) => {
    return dispatch(store.getPagingApi(params))
  }

  const getPurchaseProductPagingApi = (params: IPurchaseProductPaging) => {
    return dispatch(store.getPurchaseProductPagingApi(params))
  }

  const postPurchaseProductPagingApi = (params: IPurchaseProductPaging) => {
    return dispatch(store.postPurchaseProductPagingApi(params))
  }

  const approvalApi = (params: IProcessRequest) => {
    return dispatch(store.approvalApi(params))
  }

  const cancelApi = (params: IFUpdateCancelOrder) => {
    return dispatch(store.cancelApi(params))
  }

  const updateReceiptStatusApi = (params: IUpdateReceiptStatusRequest) => {
    return dispatch(store.updateReceiptStatusApi(params))
  }

  const getRelatedApi = (id: string) => {
    return dispatch(store.getRelatedApi(id))
  }

  const getPurchaseOrderByIdApi = (id: string) => {
    return dispatch(store.getByIdApi(id))
  }

  const getPurchaseOrderItemApi = (id: IGetItemRq) => {
    return dispatch(store.getItemApi(id))
  }

  const getListPurchaseOrderApi = (param: IPurchaseOptionRq) => {
    return dispatch(store.getlistApi(param))
  }

  const getHistoryPurchaseProductApi = (param: IFHistoryRequest) => {
    return dispatch(store.getHistoryPurchaseProductApi(param))
  }

  const getProgressPurchaseApi = (param: IProgressPurchasePaging) => {
    return dispatch(store.getProgressPurchaseApi(param))
  }

  const progressPurchaseExportExcelApi = (param: IProgressPurchaseExportRequest) => {
    return dispatch(store.progressPurchaseExportExcelApi(param))
  }

  const getAllPurchaseOrderApi = (id: string) => {
    return dispatch(store.getAllApi(id))
  }

  const addPurchaseOrderApi = (params: IFDataPurchaseOrder) => {
    return dispatch(store.addApi(params))
  }

  const editPurchaseOrderApi = (params: IFDataPurchaseOrder) => {
    return dispatch(store.editApi(params))
  }
  const editRangeInvoiceApi = (params: any) => {
    return dispatch(store.editRangeInvoiceApi(params))
  }

  const exportExcelApi = (id: string) => {
    return dispatch(store.exportExcelApi(id))
  }

  const deletePurchaseOrderApi = (id: string) => {
    return dispatch(store.deleteApi(id))
  }

  const addInvoiceApi = (params: IFDataPOInvoice) => {
    return dispatch(store.addOrderInvoiceApi(params))
  }

  const editInvoiceApi = (params: IFDataPOInvoice) => {
    return dispatch(store.editOrderInvoiceApi(params))
  }

  const deleteInvoiceApi = (id: string) => {
    return dispatch(store.deleteOrderInvoiceApi(id))
  }
  const getOrderInvoiceByOrderApi = (id: string) => {
    return dispatch(store.getOrderInvoiceByOrderApi(id))
  }

  const addPaymentInfomationApi = (params: IFDataPaymentInfomation) => {
    return dispatch(store.addPaymentInfomationApi(params))
  }

  const editPaymentInfomationApi = (params: IFDataPaymentInfomation) => {
    return dispatch(store.editPaymentInfomationApi(params))
  }

  const editPaymentInfomationAttachFileApi = (params: IRequestAttackFile) => {
    return dispatch(store.editAttachFileApi(params))
  }

  const addRangePaymentInfomationApi = (params: IRequestEditPaymentIf) => {
    return dispatch(store.addRangePaymentInfomationApi(params))
  }

  const editRangePaymentInfomationApi = (params: IRequestEditPaymentIf) => {
    return dispatch(store.editRangePaymentInfomationApi(params))
  }

  const deletePaymentInfomationApi = (id: string) => {
    return dispatch(store.deletePaymentInfomationApi(id))
  }

  const getPaymentInfomationPagingApi = (id: IPayInfoPagingRequest) => {
    return dispatch(store.getPaymentInfomationPagingApi(id))
  }

  const getlistPaymentInfomationApi = (id: IFListBoxApi) => {
    return dispatch(store.getlistPaymentInfomationApi(id))
  }

  const getPaymentInfomationByIdApi = (id: string) => {
    return dispatch(store.getPaymentInfomationByIdApi(id))
  }

  const changeLockedApi = (id: IFPaymentInvoiceChangeLocked) => {
    return dispatch(store.changeLockedApi(id))
  }
  const getPaymentInfomationByOrderApi = (id: string) => {
    return dispatch(store.getPaymentInfomationByOrderApi(id))
  }

  const getPagingExpectedDeliveryApi = (id: IFopPagingRequest) => {
    return dispatch(store.getPagingExpectedDeliveryApi(id))
  }
  const getExpectedDeliveryByOrderApi = (id: {listGuid: string}) => {
    return dispatch(store.getExpectedDeliveryByOrderApi(id))
  }
  const addExpectedDeliveryApi = (id: IExpectedDelivery) => {
    return dispatch(store.addExpectedDeliveryApi(id))
  }
  const addRangeExpectedDeliveryApi = (params: {listGuidPurchaseProduct:string[], list: IExpectedDelivery[]}) => {
    return dispatch(store.addRangeExpectedDeliveryApi(params))
  }
  const editExpectedDeliveryApi = (id: IExpectedDelivery) => {
    return dispatch(store.editExpectedDeliveryApi(id))
  }
  const deleteExpectedDeliveryApi = (id: string) => {
    return dispatch(store.deleteExpectedDeliveryApi(id))
  }


  return {
    successfully,
    checkInit,
    checkInitInvoice,
    checkInitExpDeli,
    checkInitOrdPayment,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getExpectedDeliveryByOrderApi,
    getPagingExpectedDeliveryApi,
    addExpectedDeliveryApi,
    addRangeExpectedDeliveryApi,
    editExpectedDeliveryApi,
    deleteExpectedDeliveryApi,
    getPurchaseOrderItemApi,
    getPurchaseOrderPagingApi,
    getRelatedApi,
    approvalApi,
    cancelApi,
    updateReceiptStatusApi,
    getPurchaseOrderByIdApi,
    getListPurchaseOrderApi,
    addPurchaseOrderApi,
    editPurchaseOrderApi,
    getAllPurchaseOrderApi,
    getHistoryPurchaseProductApi,
    getProgressPurchaseApi,
    progressPurchaseExportExcelApi,
    deletePurchaseOrderApi,
    deleteInvoiceApi,
    addInvoiceApi,
    getOrderInvoiceByOrderApi,
    exportExcelApi,
    editInvoiceApi,
    getPurchaseProductPagingApi,
    postPurchaseProductPagingApi,
    addRangePaymentInfomationApi,
    editRangePaymentInfomationApi,
    addPaymentInfomationApi,
    editPaymentInfomationApi,
    deletePaymentInfomationApi,
    getPaymentInfomationByOrderApi,
    changeLockedApi,
    getPaymentInfomationByIdApi,
    getlistPaymentInfomationApi,
    getPaymentInfomationPagingApi,
    editRangeInvoiceApi,
    editPaymentInfomationAttachFileApi
  }
}
