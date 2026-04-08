import requester from '../requester'
import { PAYMENTTERM } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataPaymentTerm, IFPagingApi } from '@src/domain/models/IPaymentTerm'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const paymentTermApi = {
  getPagingApi: (params: IFPagingApi) => requester.get(PAYMENTTERM.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${PAYMENTTERM.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  addApi: (params: IFDataPaymentTerm) => requester.post(PAYMENTTERM.URL_API.ADD_API, params, config),
  editApi: (params: IFDataPaymentTerm) => requester.put(PAYMENTTERM.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${PAYMENTTERM.URL_API.DELETE_API}/${id}`, {}, config),
  getlistApi: (param: {$status: number, $organizationId?: string}) => requester.get(PAYMENTTERM.URL_API.GET_LIST_CBX_API, param, config)
}

export default { paymentTermApi }
