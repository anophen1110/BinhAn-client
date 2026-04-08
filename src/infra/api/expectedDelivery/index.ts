import requester from '../requester'
import { EXPECTEDDELIVERY } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFopPagingRequest } from '@src/domain/models/IModel'
import { IExpectedDelivery } from '@src/domain/models/IExpectedDelivery'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const expectedDeliveryApi = {
  getByOrderApi: (param: {listGuid: string}) => requester.get(EXPECTEDDELIVERY.URL_API.GET_BY_ORDER_API, param, config),
  getPagingApi: (params: IFopPagingRequest) => requester.get(EXPECTEDDELIVERY.URL_API.GET_PAGING_API, params, config),
  addApi: (params: IExpectedDelivery) => requester.post(EXPECTEDDELIVERY.URL_API.ADD_API, params, config),
  addRangeApi: (params: {listGuidPurchaseProduct:string[], list: IExpectedDelivery[]}) => requester.post(EXPECTEDDELIVERY.URL_API.ADD_RANGE_API, params, config),
  editApi: (params: IExpectedDelivery) => requester.put(EXPECTEDDELIVERY.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${EXPECTEDDELIVERY.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { expectedDeliveryApi }