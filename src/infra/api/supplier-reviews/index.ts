import requester from '../requester'
import { SUPPLIERREVIEWS } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFPagingApiParams } from '@src/domain/models/IPaging'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
export const configExport:AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }, 
  responseType: 'blob'
}
const supplierReviewsApi = {
  getApi: (params: string) => requester.get(`${SUPPLIERREVIEWS.URL_API.GET_BY_ID_API}/${params}`, {}, config),
  getPagingApi: (params: IFPagingApiParams) => requester.get(SUPPLIERREVIEWS.URL_API.GET_PAGING_API, params, config),
  addApi: (params: any) => requester.post(SUPPLIERREVIEWS.URL_API.ADD_API, params, config),
  editApi: (id: string, params: any) => requester.put(`${SUPPLIERREVIEWS.URL_API.UPDATE_API}/${id}`, params, config),
  deleteApi: (id: string) => requester.delete(`${SUPPLIERREVIEWS.URL_API.DELETE_API}/${id}`, {}, config),
  exportApi: (id: string) => requester.get(`${SUPPLIERREVIEWS.URL_API.EXPORT_API}/${id}`, {}, configExport)
}

export default { supplierReviewsApi }