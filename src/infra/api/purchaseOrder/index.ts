import requester from '../requester'
import { PURCHASEORDER, PURCHASEORDERDETAIL } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { 
  IFDataPurchaseOrder, 
  IFHistoryRequest, 
  IGetItemRq, 
  IProgressPurchaseExportRequest, 
  IProgressPurchasePaging,
  IPurchaseProductPaging,
  IPurchaseOrderPaging,
  IPurchaseOptionRq,
  IFUpdateCancelOrder,
  IFGetPrice
} from '@src/domain/models/IPurchaseOrder'
import { IProcessRequest, IUpdateReceiptStatusRequest } from '@src/domain/models/IPurchaseRequest'
import { configExport } from '@src/domain/models/IModel'
import { IPurchaseOrderDetailImportExcel } from '@src/domain/models/IPurchaseOrderDetail'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const purchaseOrderApi = {
  getPagingApi: (params: IPurchaseOrderPaging) => requester.get(PURCHASEORDER.URL_API.GET_PAGING_API, params, config),
  approvalApi: (params: IProcessRequest) => requester.put(PURCHASEORDER.URL_API.APPROVAL_API, params, config),
  cancelApi: (params: IFUpdateCancelOrder) => requester.put(PURCHASEORDER.URL_API.CANCEL_API, params, config),
  updateReceiptStatusApi: (params: IUpdateReceiptStatusRequest) => requester.put(PURCHASEORDER.URL_API.UPDATE_RECEIPT_STATUS_API, params, config),
  getByIdApi: (id: string) => requester.get(`${PURCHASEORDER.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getItemApi: (params: IGetItemRq) => requester.get(PURCHASEORDER.URL_API.GET_ITEM_API, params, config),
  getRelatedApi: (id: string) => requester.get(`${PURCHASEORDER.URL_API.GET_RELATED_API}/${id}`, {}, config),
  getlistApi: (param: IPurchaseOptionRq) => requester.get(PURCHASEORDER.URL_API.GET_LIST_CBX_API, param, config),
  getHistoryPurchaseProduct: (param: IFHistoryRequest) => requester.get(PURCHASEORDERDETAIL.URL_API.GET_BY_ITEMID_API, param, config),
  getProgressPurchaseApi: (param: IProgressPurchasePaging) => requester.get(PURCHASEORDERDETAIL.URL_API.ProgressPurchase_API, param, config),
  progressPurchaseExportExcelApi: (param: IProgressPurchaseExportRequest) => requester.post(PURCHASEORDERDETAIL.URL_API.EXPORT_EXCEL_API, param, configExport),
  getAllApi: () => requester.get(PURCHASEORDER.URL_API.GET_ALL_API, {}, config),
  addApi: (params: IFDataPurchaseOrder) => requester.post(PURCHASEORDER.URL_API.ADD_API, params, config),
  editApi: (params: IFDataPurchaseOrder) => requester.put(PURCHASEORDER.URL_API.UPDATE_API, params, config),
  editRangeInvoiceApi: (params: any) => requester.put(PURCHASEORDER.URL_API.EDIT_RANGE_INVOICE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${PURCHASEORDER.URL_API.DELETE_API}/${id}`, {}, config),
  exportExcelApi: (id: string) => requester.get(`${PURCHASEORDER.URL_API.EXPORT_EXCEL_API}/${id}`, {}, configExport),
  getPurchaseProductPagingApi: (params: IPurchaseProductPaging) => requester.get(PURCHASEORDERDETAIL.URL_API.GET_PAGING_API, params, config),
  postPurchaseProductPagingApi: (params: IPurchaseProductPaging) => requester.post(PURCHASEORDERDETAIL.URL_API.POST_PAGING_API, params, config),
  getPriceApi: (params: IFGetPrice) => requester.get(PURCHASEORDERDETAIL.URL_API.GET_PRICE_API, params, config),
  validateExcelApi: (params: IPurchaseOrderDetailImportExcel) => requester.postForm(`${PURCHASEORDERDETAIL.URL_API.VALIDATE_EXCEL_API}`, params, config)

}

export default { purchaseOrderApi }