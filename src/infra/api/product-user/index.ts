import requester from '../requester'
import { PRODUCTUSER } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataProductUser, IFPagingProductUserApi } from '@src/domain/models/IProductUser'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const productUserApi = {
  getPagingApi: (params: IFPagingProductUserApi) => requester.get(PRODUCTUSER.URL_API.GET_PAGING_API, params, config),
  getPagingUserApi: (params: IFPagingProductUserApi) => requester.get(PRODUCTUSER.URL_API.GET_USERS_API, params, config),
  addApi: (params: IFDataProductUser) => requester.post(PRODUCTUSER.URL_API.ADD_API, params, config),
  editApi: (params: IFDataProductUser) => requester.put(PRODUCTUSER.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${PRODUCTUSER.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { productUserApi }
