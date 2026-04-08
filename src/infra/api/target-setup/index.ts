import requester from '../requester'
import { TARGETSETUP } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFPagingApiParams } from '@src/domain/models/IPaging'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const targetSetupApi = {
  getPagingApi: (params: IFPagingApiParams) => requester.get(TARGETSETUP.URL_API.GET_PAGING_API, params, config),
  getListBoxApi: () => requester.get(TARGETSETUP.URL_API.GETLISTBOX_API, {}, config),
  getByIdBoxApi: (params: any) => requester.post(TARGETSETUP.URL_API.GET_BY_ID_API, params, config),
  addApi: (params: any) => requester.post(TARGETSETUP.URL_API.ADD_API, params, config),
  editApi: (params: any) => requester.put(TARGETSETUP.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.post(`${TARGETSETUP.URL_API.DELETE_API}`, id, config),
  getByParentIdApi: (id: string) => requester.get(`${TARGETSETUP.URL_API.GET_BY_PARENT_ID_API}`, id, config),
  sortApi: (id: string) => requester.put(`${TARGETSETUP.URL_API.SORT_API}`, id, config),
  getAllApi: () => requester.get(`${TARGETSETUP.URL_API.GET_ALL_API}`, {}, config)
  
}

export default { targetSetupApi }