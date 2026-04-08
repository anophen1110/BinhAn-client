import requester from '../requester'
import { PAYMENT_INFOMATION } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataPaymentInfomation, IFPaymentInvoiceChangeLocked, IPayInfoPagingRequest, IRequestAttackFile, IRequestEditPaymentIf } from '@src/domain/models/IPaymentInfomation'
import { IFListBoxApi } from '@src/domain/models/IModel'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const paymentInfomationApi = {
  addApi: (params: IFDataPaymentInfomation) => requester.post(PAYMENT_INFOMATION.URL_API.ADD_API, params, config),
  editApi: (params: IFDataPaymentInfomation) => requester.put(PAYMENT_INFOMATION.URL_API.UPDATE_API, params, config),
  editAttachFileApi: (params: IRequestAttackFile) => requester.put(PAYMENT_INFOMATION.URL_API.UPDATE_API, params, config),
  addRangeApi: (params: IRequestEditPaymentIf) => requester.post(PAYMENT_INFOMATION.URL_API.ADD_RANGE_API, params, config),
  editRangeApi: (params: IRequestEditPaymentIf) => requester.put(PAYMENT_INFOMATION.URL_API.UPDATE_RANGE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${PAYMENT_INFOMATION.URL_API.DELETE_API}/${id}`, {}, config),
  getByOderApi: (id: string) => requester.get(`${PAYMENT_INFOMATION.URL_API.GET_BY_ORDER_API}/${id}`, {}, config),
  getPagingApi: (params: IPayInfoPagingRequest) => requester.get(PAYMENT_INFOMATION.URL_API.GET_PAGING_API, params, config),
  getlistApi: (params: IFListBoxApi) => requester.get(PAYMENT_INFOMATION.URL_API.GET_LIST_API, params, config),
  getByIdApi: (id: string) => requester.get(`${PAYMENT_INFOMATION.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  changeLockedApi: (params: IFPaymentInvoiceChangeLocked) => requester.post(PAYMENT_INFOMATION.URL_API.CHANGE_LOCKED_API, params, config)
}

export default { paymentInfomationApi }