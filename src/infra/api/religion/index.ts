import requester from '../requester'
import { RELIGIONS } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataReligion, IFPagingApi } from '@src/domain/models/IReligion'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const religionApi = {
  getPagingApi: (params: IFPagingApi) => requester.get(RELIGIONS.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${RELIGIONS.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getlistApi: () => requester.get(RELIGIONS.URL_API.GET_LIST_API, {}, config),
  addApi: (params: IFDataReligion) => requester.post(RELIGIONS.URL_API.ADD_API, params, config),
  editApi: (params: IFDataReligion) => requester.put(RELIGIONS.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${RELIGIONS.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { religionApi }
