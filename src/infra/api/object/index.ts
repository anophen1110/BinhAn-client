import requester from '../requester'
import { OBJECT } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataObject, IFListBoxObjectApi, IFObjectPagingApi } from '@src/domain/models/IObject'
import { configExport, IFStatus } from '@src/domain/models/IModel'

const { URL_API } = OBJECT
const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const objectApi = {
  getPagingApi: (params: IFObjectPagingApi) => requester.get(OBJECT.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getlistcbx_fromAccApi: (id: IFStatus) => requester.get(OBJECT.URL_API.GET_LIST_CBX_ACC_API, id, config),
  getByCodeApi: (id: string) => requester.get(`${OBJECT.URL_API.GET_BY_CODE_API}/${id}`, {}, config),
  getByAccountIdApi: (id: string) => requester.get(`${OBJECT.URL_API.GET_BY_ACCOUNT_ID_API}/${id}`, {}, config),
  getlistApi: (params: IFListBoxObjectApi) => requester.get(OBJECT.URL_API.GET_LIST_CBX_API, params, config),
  addApi: (params: IFDataObject) => requester.post(OBJECT.URL_API.ADD_API, params, config),
  importExcelApi: (params: IFDataObject) => requester.post(OBJECT.URL_API.IMPORT_EXCEL_API, params, config),
  editApi: (id: string, params: IFDataObject) => requester.put(`${OBJECT.URL_API.UPDATE_API}/${id}`, params, config),
  deleteApi: (id: string) => requester.delete(`${OBJECT.URL_API.DELETE_API}/${id}`, {}, config),
  exportExcelApi: (params: IFObjectPagingApi) => requester.get(`${OBJECT.URL_API.EXPORT_EXCEL_API}`, params, configExport)
}

export default { objectApi }