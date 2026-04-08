import requester from '../requester'
import { SHIPPINGMETHOD } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IPaymentTerm } from '@src/domain/models/IShippingMethod'
import { IFPagingApiParams } from '@src/domain/models/IPaging'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const shippingMethodApi = {
  getlistApi: (param: { $status: number }) => requester.get(SHIPPINGMETHOD.URL_API.GET_LIST_CBX_API, param, config),
  getPagingApi: (params: IFPagingApiParams) => requester.get(SHIPPINGMETHOD.URL_API.GET_DATA_API, params, config),
  addApi: (params: IPaymentTerm) => requester.post(SHIPPINGMETHOD.URL_API.ADD_API, params, config),
  editApi: (params: IPaymentTerm) => requester.put(SHIPPINGMETHOD.URL_API.EDIT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${SHIPPINGMETHOD.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { shippingMethodApi }