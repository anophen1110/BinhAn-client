import requester from '../requester'
import { PURCHASEREQUEST } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataPurchaseRequest, IFUpdateCancelRequest, IProcessRequest } from '@src/domain/models/IPurchaseRequest'
import { IFPagingApiParams } from '@src/domain/models/IPaging'
import { configExport } from '@src/domain/models/IModel'
import { IPurchaseRequestDetailImportExcel } from '@src/domain/models/IPurchaseRequestDetail'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const purchaseRequestApi = {
  getPagingApi: (params: IFPagingApiParams) => requester.get(PURCHASEREQUEST.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${PURCHASEREQUEST.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getlistApi: () => requester.get(PURCHASEREQUEST.URL_API.GET_LIST_CBX_API, {}, config),
  getAllApi: () => requester.get(PURCHASEREQUEST.URL_API.GET_ALL_API, {}, config),
  addApi: (params: IFDataPurchaseRequest) => requester.post(PURCHASEREQUEST.URL_API.ADD_API, params, config),
  duplicateApi: (params: IFDataPurchaseRequest) => requester.post(PURCHASEREQUEST.URL_API.DUPLICATE_API, params, config),
  editApi: (params: IFDataPurchaseRequest) => requester.put(PURCHASEREQUEST.URL_API.UPDATE_API, params, config),
  processApi: (params: IProcessRequest) => requester.put(PURCHASEREQUEST.URL_API.PROCESS_API, params, config),
  cancelApi: (params: IFUpdateCancelRequest) => requester.put(PURCHASEREQUEST.URL_API.CANCEL_API, params, config),
  approvalApi: (params: IFDataPurchaseRequest) => requester.put(PURCHASEREQUEST.URL_API.APPROVAL_API, params, config),
  deleteApi: (id: string) => requester.delete(`${PURCHASEREQUEST.URL_API.DELETE_API}/${id}`, {}, config),
  exportExcelApi: (params: string) => requester.get(`${PURCHASEREQUEST.URL_API.EXCEL_API}/${params}`, {}, configExport),
  validateExcelApi: (params: IPurchaseRequestDetailImportExcel) => requester.postForm(PURCHASEREQUEST.URL_API.VALIDATE_EXCEL_API, params, config)

}

export default { purchaseRequestApi }