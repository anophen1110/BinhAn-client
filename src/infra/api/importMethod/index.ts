import requester from '../requester'
import { IMPORTMETHOD } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataImportMethod, IFPagingApi } from '@src/domain/models/IImportMethod'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const importMethodApi = {
  getPagingApi: (params: IFPagingApi) => requester.get(IMPORTMETHOD.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${IMPORTMETHOD.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getlistApi: () => requester.get(IMPORTMETHOD.URL_API.GET_LIST_CBX_API, {}, config),
  addApi: (params: IFDataImportMethod) => requester.post(IMPORTMETHOD.URL_API.ADD_API, params, config),
  editApi: (params: IFDataImportMethod) => requester.put(IMPORTMETHOD.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${IMPORTMETHOD.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { importMethodApi }