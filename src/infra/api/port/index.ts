import requester from '../requester'
import { PORT } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataPort, IFPagingApi } from '@src/domain/models/IPort'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const portApi = {
  getPagingApi: (params: IFPagingApi) => requester.get(PORT.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${PORT.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getlistApi: () => requester.get(PORT.URL_API.GET_LIST_CBX_API, {}, config),
  addApi: (params: IFDataPort) => requester.post(PORT.URL_API.ADD_API, params, config),
  editApi: (params: IFDataPort) => requester.put(PORT.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${PORT.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { portApi }