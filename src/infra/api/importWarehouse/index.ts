import requester from '../requester'
import { IMPORTWAREHOUSE } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataImportWarehouse, IImportDetailImportExcel } from '@src/domain/models/IImportWarehouse'
import { IFPagingApiParams } from '@src/domain/models/IPaging'
import { IProcessRequest } from '@src/domain/models/IPurchaseRequest'
import { configExport } from '@src/domain/models/IModel'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const importWarehouseApi = {
  getPagingApi: (params: IFPagingApiParams) => requester.get(IMPORTWAREHOUSE.URL_API.GET_PAGING_API, params, config),
  getDetailPagingApi: (params: IFPagingApiParams) => requester.get(IMPORTWAREHOUSE.URL_API.GET_DETAIL_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${IMPORTWAREHOUSE.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getlistApi: (status: number | null) => requester.get(IMPORTWAREHOUSE.URL_API.GET_LIST_CBX_API, {status}, config),
  getAllApi: () => requester.get(IMPORTWAREHOUSE.URL_API.GET_ALL_API, {}, config),
  addApi: (params: IFDataImportWarehouse) => requester.post(IMPORTWAREHOUSE.URL_API.ADD_API, params, config),
  editApi: (params: IFDataImportWarehouse) => requester.put(IMPORTWAREHOUSE.URL_API.UPDATE_API, params, config),
  processApi: (params: IProcessRequest) => requester.put(IMPORTWAREHOUSE.URL_API.PROCESS_API, params, config),
  deleteApi: (id: string) => requester.delete(`${IMPORTWAREHOUSE.URL_API.DELETE_API}/${id}`, {}, config),
  exportExcelApi: (id: string) => requester.get(`${IMPORTWAREHOUSE.URL_API.EXPORT_EXCEL_API}/${id}`, {}, configExport),
  validateExcelApi: (params: IImportDetailImportExcel) => requester.postForm(IMPORTWAREHOUSE.URL_API.VALIDATE_EXCEL_API, params, config)

}


export default { importWarehouseApi }