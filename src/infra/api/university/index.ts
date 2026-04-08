import requester from '../requester'
import { UNIVERSITYS } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataUniversity, IFPagingApi } from '@src/domain/models/IUniversity'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const universityApi = {
  getPagingApi: (params: IFPagingApi) => requester.get(UNIVERSITYS.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${UNIVERSITYS.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getlistApi: () => requester.get(UNIVERSITYS.URL_API.GET_LIST_API, {}, config),
  addApi: (params: IFDataUniversity) => requester.post(UNIVERSITYS.URL_API.ADD_API, params, config),
  editApi: (params: IFDataUniversity) => requester.put(UNIVERSITYS.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${UNIVERSITYS.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { universityApi }
