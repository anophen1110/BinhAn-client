import requester from '../requester'
import { INCOTERM } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataIncoterm, IFPagingApi } from '@src/domain/models/IIncoterm'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const incotermApi = {
  getPagingApi: (params: IFPagingApi) => requester.get(INCOTERM.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${INCOTERM.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getlistApi: () => requester.get(INCOTERM.URL_API.GET_LIST_CBX_API, {}, config),
  addApi: (params: IFDataIncoterm) => requester.post(INCOTERM.URL_API.ADD_API, params, config),
  editApi: (params: IFDataIncoterm) => requester.put(INCOTERM.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${INCOTERM.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { incotermApi }