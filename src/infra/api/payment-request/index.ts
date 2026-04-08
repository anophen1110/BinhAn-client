import requester from '../requester'
import { PAYMENTREQUEST } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataPaymentRequest, IFPagingApi, IProcessRequest } from '@src/domain/models/IPaymentRequest'
import { IIdRequest, configExport } from '@src/domain/models/IModel'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const paymentRequestApi = {
  getPagingApi: (params: IFPagingApi) => requester.get(PAYMENTREQUEST.URL_API.GET_PAGING_API, params, config),
  getDetailPagingApi: (params: IFPagingApi) => requester.get(PAYMENTREQUEST.URL_API.GET_DETAIL_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${PAYMENTREQUEST.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getlistApi: () => requester.get(PAYMENTREQUEST.URL_API.GET_LIST_CBX_API, {}, config),
  getAllApi: () => requester.get(PAYMENTREQUEST.URL_API.GET_ALL_API, {}, config),
  addApi: (params: IFDataPaymentRequest) => requester.post(PAYMENTREQUEST.URL_API.ADD_API, params, config),
  editApi: (params: IFDataPaymentRequest) => requester.put(PAYMENTREQUEST.URL_API.UPDATE_API, params, config),
  processApi: (params: IProcessRequest) => requester.put(PAYMENTREQUEST.URL_API.PROCESS_API, params, config),
  confirmPaymentApi: (params: IIdRequest) => requester.put(PAYMENTREQUEST.URL_API.CONFIRM_PAYMENT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${PAYMENTREQUEST.URL_API.DELETE_API}/${id}`, {}, config),
  exportExcelApi: (id: string) => requester.get(`${PAYMENTREQUEST.URL_API.EXPORT_EXCEL_API}/${id}`, {}, configExport)
}

export default { paymentRequestApi }