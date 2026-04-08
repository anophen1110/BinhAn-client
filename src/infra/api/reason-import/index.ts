import requester from '../requester'
import { REASONIMPORT } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataReasonImport } from '@src/domain/models/IReasonImport'
import { IFStatus } from '@src/domain/models/IModel'
import { IFPagingApiParams } from '@src/domain/models/IPaging'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const reasonImportApi = {
  getPagingApi: (params: IFPagingApiParams) => requester.get(REASONIMPORT.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${REASONIMPORT.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getlistApi: (id: IFStatus) => requester.get(REASONIMPORT.URL_API.GET_LIST_CBX_API, id, config),
  addApi: (params: IFDataReasonImport) => requester.post(REASONIMPORT.URL_API.ADD_API, params, config),
  editApi: (params: IFDataReasonImport) => requester.put(REASONIMPORT.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${REASONIMPORT.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { reasonImportApi }