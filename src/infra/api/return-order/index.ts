import requester from '../requester'
import { RETURNORDER } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataReturnOrder, IProcessRequest, IProgressReturnOrderExportRequest } from '@src/domain/models/IReturnOrder'
import { IFopPagingRequest, configExport } from '@src/domain/models/IModel'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const returnOrderApi = {
  getPagingApi: (params: IFopPagingRequest) => requester.get(RETURNORDER.URL_API.GET_PAGING_API, params, config),
  getDetailPagingApi: (params: IFopPagingRequest) => requester.get(RETURNORDER.URL_API.GET_DETAIL_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${RETURNORDER.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getlistApi: (param: {$status: number}) => requester.get(RETURNORDER.URL_API.GET_LIST_CBX_API, {param}, config),
  getAllApi: () => requester.get(RETURNORDER.URL_API.GET_ALL_API, {}, config),
  duplicateApi: (params: IFDataReturnOrder) => requester.post(RETURNORDER.URL_API.DUPLICATE_API, params, config),
  addApi: (params: IFDataReturnOrder) => requester.post(RETURNORDER.URL_API.ADD_API, params, config),
  editApi: (params: IFDataReturnOrder) => requester.put(RETURNORDER.URL_API.UPDATE_API, params, config),
  processApi: (params: IProcessRequest) => requester.put(RETURNORDER.URL_API.PROCESS_API, params, config),
  deleteApi: (id: string) => requester.delete(`${RETURNORDER.URL_API.DELETE_API}/${id}`, {}, config),
  progressReturnOrderExportExcelApi: (param: IProgressReturnOrderExportRequest) => requester.post(RETURNORDER.URL_API.EXPORT_EXCEL_API, param, configExport),
  exportExcelApi: (id: string) => requester.get(`${RETURNORDER.URL_API.EXPORT_EXCEL_API}/${id}`, {}, configExport)
}

export default { returnOrderApi }