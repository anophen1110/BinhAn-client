import requester from '../requester'
import { DELIVERYMETHOD } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IPaymentTerm } from '@src/domain/models/IDeliveryMethod'
import { IFPagingApiParams } from '@src/domain/models/IPaging'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const deliveryMethodApi = {
  getlistApi: (param: { $status: number }) => requester.get(DELIVERYMETHOD.URL_API.GET_LIST_CBX_API, param, config),
  getPagingApi: (params: IFPagingApiParams) => requester.get(DELIVERYMETHOD.URL_API.GET_DATA_API, params, config),
  addApi: (params: IPaymentTerm) => requester.post(DELIVERYMETHOD.URL_API.ADD_API, params, config),
  editApi: (params: IPaymentTerm) => requester.put(DELIVERYMETHOD.URL_API.EDIT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${DELIVERYMETHOD.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { deliveryMethodApi }