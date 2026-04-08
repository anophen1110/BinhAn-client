import requester from '../requester'
import { KEYWORD } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataKeyword, IFPagingApi } from '@src/domain/models/IKeyword'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const keywordApi = {
  getPagingApi: (params: IFPagingApi) => requester.get(KEYWORD.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${KEYWORD.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getListApi: () => requester.get(KEYWORD.URL_API.GET_LIST_CBX_API, {}, config),
  addApi: (params: IFDataKeyword) => requester.post(KEYWORD.URL_API.ADD_API, params, config),
  editApi: (params: IFDataKeyword) => requester.put(KEYWORD.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${KEYWORD.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { keywordApi }