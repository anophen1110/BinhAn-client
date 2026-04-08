import requester from '../requester'
import { REQUESTPURCHASE } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataRequestPurchase, IFPurchaseApi } from '@src/domain/models/IRequestPurchase'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const requestPurchaseApi = {
  editApi: (params: IFDataRequestPurchase) => requester.put(REQUESTPURCHASE.URL_API.UPDATE_API, params, config),
  processApi: (params: IFDataRequestPurchase) => requester.put(REQUESTPURCHASE.URL_API.PROCESS_API, params, config),
  approvalApi: (params: IFDataRequestPurchase) => requester.put(REQUESTPURCHASE.URL_API.APPROVAL_API, params, config),
  deleteApi: (id: string) => requester.delete(`${REQUESTPURCHASE.URL_API.DELETE_API}/${id}`, {}, config),
  purchaseApi: (params: IFPurchaseApi) => requester.post(REQUESTPURCHASE.URL_API.PURCHASE_API, params, config)
}

export default { requestPurchaseApi }