import requester from '../requester'
import { ORDERINVOICE } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataPOInvoice } from '@src/domain/models/IPOInvoice'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const orderInvoiceApi = {
  addApi: (params: IFDataPOInvoice) => requester.post(ORDERINVOICE.URL_API.ADD_API, params, config),
  editApi: (params: IFDataPOInvoice) => requester.put(ORDERINVOICE.URL_API.EDIT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${ORDERINVOICE.URL_API.DELETE_API}/${id}`, {}, config),
  getByOderApi: (id: string) => requester.get(`${ORDERINVOICE.URL_API.GET_BY_ORDER_API}/${id}`, {}, config)
}

export default { orderInvoiceApi }