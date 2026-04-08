import { FULFILLMENTREQUEST } from '@src/domain/constants'
import { IFCbxApi, IFDataFulfillmentRequest, IFFulfillmentRequestApprove, IFFulfillmentRequestStatus, IFPagingApi } from '@src/domain/models/IFulfillmentRequest'
import { AxiosRequestConfig } from 'axios'
import requester from '../requester'
import { getToken } from '../auth'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const fulfillmentRequestApi = {
  getPagingApi: (params: IFPagingApi) => requester.get(FULFILLMENTREQUEST.URL_API.GET_PAGING_API, params, config),
  getListApi: (params: IFCbxApi) => requester.get(FULFILLMENTREQUEST.URL_API.GET_LIST_API, params, config),
  getByIdApi: (id: string) => requester.post(`${FULFILLMENTREQUEST.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getByIdItemFulfillmentApi: (id: string) => requester.get(`${FULFILLMENTREQUEST.URL_API.GET_BY_ID_ITEMFULFILLMENT_API}/${id}`, {}, config),
  addApi: (params: IFDataFulfillmentRequest) => requester.post(FULFILLMENTREQUEST.URL_API.ADD_API, params, config),
  editApi: (params: IFDataFulfillmentRequest) => requester.put(FULFILLMENTREQUEST.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${FULFILLMENTREQUEST.URL_API.DELETE_API}/${id}`, {}, config),
  updateStatusApi: (params: IFFulfillmentRequestStatus) => requester.post(FULFILLMENTREQUEST.URL_API.UPDATE_STATUS_API, params, config),
  inspectionRequestApi: (params: { id: string }) => requester.put(FULFILLMENTREQUEST.URL_API.INSPECTION_REQUEST_API, params, config),
  approveApi: (params: IFFulfillmentRequestApprove) => requester.put(`${FULFILLMENTREQUEST.URL_API.APPROVE_API}`, params, config)
}

export default { fulfillmentRequestApi }
