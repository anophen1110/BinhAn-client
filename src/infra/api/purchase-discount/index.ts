import requester from '../requester'
import { PURCHASEDISCOUNT } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataPurchaseDiscount, IProcessRequest } from '@src/domain/models/IPurchaseDiscount'
import { IFopPagingRequest, configExport } from '@src/domain/models/IModel'
import { IPurchaseDiscountDetailImportExcel } from '@src/domain/models/IPurchaseDiscountDetail'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const purchaseDiscountApi = {
  getPagingApi: (params: IFopPagingRequest) => requester.get(PURCHASEDISCOUNT.URL_API.GET_PAGING_API, params, config),
  getDetailPagingApi: (params: IFopPagingRequest) => requester.get(PURCHASEDISCOUNT.URL_API.GET_DETAIL_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${PURCHASEDISCOUNT.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getAllApi: () => requester.get(PURCHASEDISCOUNT.URL_API.GET_ALL_API, {}, config),
  duplicateApi: (params: IFDataPurchaseDiscount) => requester.post(PURCHASEDISCOUNT.URL_API.DUPLICATE_API, params, config),
  addApi: (params: IFDataPurchaseDiscount) => requester.post(PURCHASEDISCOUNT.URL_API.ADD_API, params, config),
  editApi: (params: IFDataPurchaseDiscount) => requester.put(PURCHASEDISCOUNT.URL_API.UPDATE_API, params, config),
  processApi: (params: IProcessRequest) => requester.put(PURCHASEDISCOUNT.URL_API.PROCESS_API, params, config),
  deleteApi: (id: string) => requester.delete(`${PURCHASEDISCOUNT.URL_API.DELETE_API}/${id}`, {}, config),
  progressReturnOrderExportExcelApi: (param: IFDataPurchaseDiscount) => requester.post(PURCHASEDISCOUNT.URL_API.EXPORT_EXCEL_API, param, configExport),
  exportExcelApi: (id: string) => requester.get(`${PURCHASEDISCOUNT.URL_API.EXPORT_EXCEL_API}/${id}`, {}, configExport),
  validateExcelApi: (params: IPurchaseDiscountDetailImportExcel) => requester.postForm(`${PURCHASEDISCOUNT.URL_API.VALIDATE_EXCEL_API}`, params, config)

}

export default { purchaseDiscountApi }