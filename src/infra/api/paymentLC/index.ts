import requester from '../requester'
import { PAYMENTLC } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataPaymentLC, IFPagingApi } from '@src/domain/models/IPaymentLC'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const paymentLCApi = {
  getPagingApi: (params: IFPagingApi) => requester.get(PAYMENTLC.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${PAYMENTLC.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getlistApi: () => requester.get(PAYMENTLC.URL_API.GET_LIST_CBX_API, {}, config),
  addApi: (params: IFDataPaymentLC) => requester.post(PAYMENTLC.URL_API.ADD_API, params, config),
  editApi: (params: IFDataPaymentLC) => requester.put(PAYMENTLC.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${PAYMENTLC.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { paymentLCApi }