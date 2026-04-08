import requester from '../requester'
import { PURCHASERECOMMEND } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataPurchaserecommend } from '@src/domain/models/IPurchaseRecommends'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const purchaserecommendApi = {
  getByIdApi: (id: string) => requester.get(`${PURCHASERECOMMEND.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  addApi: (params: IFDataPurchaserecommend) => requester.post(PURCHASERECOMMEND.URL_API.ADD_API, params, config),
  editApi: (params: IFDataPurchaserecommend) => requester.put(PURCHASERECOMMEND.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${PURCHASERECOMMEND.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { purchaserecommendApi }