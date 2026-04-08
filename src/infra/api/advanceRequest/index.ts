import requester from '../requester'
import { ADVANCE_REQUEST } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFStatus, IFopPagingRequest, IUpdateAmountPaymentRequest, IUpdateStatusRequest, configExport } from '@src/domain/models/IModel'
import { IFAdvanceRequest, IProcessRequest, IFPagingApi } from '@src/domain/models/IAdvanceRequest'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const advanceRequestApi = {
  getPagingApi: (params: IFPagingApi) => requester.get(ADVANCE_REQUEST.URL_API.GET_PAGING_API, params, config),
  getDetailPagingApi: (params: IFopPagingRequest) => requester.get(ADVANCE_REQUEST.URL_API.GET_DETAIL_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${ADVANCE_REQUEST.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getlistApi: (params: IFStatus) => requester.get(ADVANCE_REQUEST.URL_API.GET_LISTBOX_API, params, config),
  addApi: (params: IFAdvanceRequest) => requester.post(ADVANCE_REQUEST.URL_API.ADD_API, params, config),
  editApi: (params: IFAdvanceRequest) => requester.put(ADVANCE_REQUEST.URL_API.EDIT_API, params, config),
  approvalApi: (params: IProcessRequest) => requester.put(ADVANCE_REQUEST.URL_API.APPROVAL_API, params, config),
  updatestatusApi: (params: IUpdateStatusRequest) => requester.put(ADVANCE_REQUEST.URL_API.UPDATESTATUS_API, params, config),
  updateAmountPaymentApi: (params: IUpdateAmountPaymentRequest) => requester.put(ADVANCE_REQUEST.URL_API.UPDATES_AMOUNT_PAYMENT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${ADVANCE_REQUEST.URL_API.DELETE_API}/${id}`, {}, config),
  exportExcelApi: (id: string) => requester.get(`${ADVANCE_REQUEST.URL_API.EXPORT_EXCEL_API}/${id}`, {}, configExport)
}

export default { advanceRequestApi }