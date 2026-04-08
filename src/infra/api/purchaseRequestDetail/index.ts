import requester from '../requester'
import { PURCHASEREQUESTDETAIL } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataPurchaseItem, IFEditMultiPRD } from '@src/domain/models/IPurchaseRequestDetail'
import { IFopPagingRequest } from '@src/domain/models/IModel'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const purchaseRequestDetailApi = {
  getPagingApi: (params: IFopPagingRequest) => requester.get(PURCHASEREQUESTDETAIL.URL_API.GET_PAGING_API, params, config),
  postPagingApi: (params: IFopPagingRequest) => requester.post(PURCHASEREQUESTDETAIL.URL_API.POST_PAGING_API, params, config),
  getPurchaseOrderReferenceApi: (id: string) => requester.get(`${PURCHASEREQUESTDETAIL.URL_API.GET_PURCHASEORDERREFERENCE_API}/${id}`, {}, config),
  editApi: (params: IFEditMultiPRD) => requester.put(PURCHASEREQUESTDETAIL.URL_API.EDIT_MULTI_API, params, config),
  approvalApi: (params: IFDataPurchaseItem) => requester.put(PURCHASEREQUESTDETAIL.URL_API.APPROVAL_API, params, config)
}

export default { purchaseRequestDetailApi }