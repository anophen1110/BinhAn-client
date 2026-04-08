import requester from '../requester'
import { REQUEST_INSPECTION } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFPagingApiParams } from '@src/domain/models/IPaging'
import { IRequestInspection } from '@src/domain/models/IRequestInspection'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const requestInspectionApi = {
  getPagingApi: (params: IFPagingApiParams) => requester.get(REQUEST_INSPECTION.URL_API.GET_DATA_API, params, config),
  getByIdApi: (id: string) => requester.get(`${REQUEST_INSPECTION.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  addApi: (params: IRequestInspection) => requester.post(REQUEST_INSPECTION.URL_API.ADD_API, params, config),
  editApi: (params: IRequestInspection) => requester.put(REQUEST_INSPECTION.URL_API.EDIT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${REQUEST_INSPECTION.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { requestInspectionApi }