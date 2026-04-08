import requester from '../requester'
import { VENDOR } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataVendor } from '@src/domain/models/IVendor'
import { IFPagingApiParams } from '@src/domain/models/IPaging'
import { configExport } from '@src/domain/models/IModel'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const vendorApi = {
  getPagingApi: (params: IFPagingApiParams) => requester.get(VENDOR.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${VENDOR.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getByCodeApi: (id: string) => requester.get(`${VENDOR.URL_API.GET_BY_CODE_API}/${id}`, {}, config),
  getlistApi: () => requester.get(VENDOR.URL_API.GET_LIST_CBX_API, {}, config),
  addApi: (params: IFDataVendor) => requester.post(VENDOR.URL_API.ADD_API, params, config),
  addManyApi: (params: IFDataVendor) => requester.post(VENDOR.URL_API.ADD_MANY_API, params, config),
  editApi: (params: IFDataVendor) => requester.put(VENDOR.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${VENDOR.URL_API.DELETE_API}/${id}`, {}, config),
  exportExcelApi: (params: IFPagingApiParams) => requester.get(`${VENDOR.URL_API.EXPORT_EXCEL_API}`, params, configExport)
}

export default { vendorApi }