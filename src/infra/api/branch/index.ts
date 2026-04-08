import requester from '../requester'
import { BRANCHS } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataBranch, IFPagingApi } from '@src/domain/models/IBranch'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const branchApi = {
  getPagingApi: (params: IFPagingApi) => requester.get(BRANCHS.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${BRANCHS.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getlistApi: () => requester.get(BRANCHS.URL_API.GET_LIST_API, {}, config),
  addApi: (params: IFDataBranch) => requester.post(BRANCHS.URL_API.ADD_API, params, config),
  editApi: (params: IFDataBranch) => requester.put(BRANCHS.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${BRANCHS.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { branchApi }
