import requester from '../requester'
import { PAYMENTMETHOD } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFListboxPaymentMethodApi, IFDataPaymentMethod, IFPagingPaymentMethodApi, PaymentMethodSort } from '@src/domain/models/IPaymentMethod'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const paymentMethodApi = {
  getPagingApi: (params: IFPagingPaymentMethodApi) => requester.get(PAYMENTMETHOD.URL_API.GET_DATA_API, params, config),
  getListBoxApi: (params: IFListboxPaymentMethodApi) => requester.get(PAYMENTMETHOD.URL_API.GET_LISTBOX_API, params, config),
  getPaymentMethodAllApi: () => requester.get(`${PAYMENTMETHOD.URL_API.GET_ALL_PAYMENTMETHOD}`, {}, config),
  addApi: (params: IFDataPaymentMethod) => requester.post(PAYMENTMETHOD.URL_API.ADD_API, params, config),
  editApi: (params: IFDataPaymentMethod) => requester.put(PAYMENTMETHOD.URL_API.EDIT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${PAYMENTMETHOD.URL_API.DELETE_API}/${id}`, {}, config),
  editPaymentMethodSortApi: (params: PaymentMethodSort) => requester.put(`${PAYMENTMETHOD.URL_API.UPDATE_PAYMENTMETHOD_SORT}`, params, config)
}

export default { paymentMethodApi }
