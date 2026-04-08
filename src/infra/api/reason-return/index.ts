import requester from '../requester'
import { REASONRETURN } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataReasonReturn } from '@src/domain/models/IReasonReturn'
import { IFPagingApiParams } from '@src/domain/models/IPaging'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const reasonReturnApi = {
  getPagingApi: (params: IFPagingApiParams) => requester.get(REASONRETURN.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${REASONRETURN.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getlistApi: () => requester.get(REASONRETURN.URL_API.GET_LIST_CBX_API, {}, config),
  addApi: (params: IFDataReasonReturn) => requester.post(REASONRETURN.URL_API.ADD_API, params, config),
  editApi: (params: IFDataReasonReturn) => requester.put(REASONRETURN.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${REASONRETURN.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { reasonReturnApi }