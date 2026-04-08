import requester from '../requester'
import { CATALOG } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataBusinessindustry, IFPagingApi } from '@src/domain/models/IBusinessindustry'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const businessindustryApi = {
  getlistApi: (params: {$status: number, $type: number}) => requester.get(CATALOG.URL_API.GET_LIST_CBX_API, params, config),
  getByIdApi:(id: string) => requester.get(`${CATALOG.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getPagingApi: (params: IFPagingApi) => requester.get(CATALOG.URL_API.GET_PAGING_CATALOG_API, params, config),
  addApi: (params: IFDataBusinessindustry) => requester.post(CATALOG.URL_API.ADD_CATALOG, params, config),
  editApi: (params: IFDataBusinessindustry) => requester.put(CATALOG.URL_API.EDIT_CATALOG, params, config),
  deleteApi: (id: string) => requester.delete(`${CATALOG.URL_API.DELETE_CATALOG}/${id}`, {}, config)
}

export default { businessindustryApi }