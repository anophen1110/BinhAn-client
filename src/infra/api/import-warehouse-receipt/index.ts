import requester from '../requester'
import { IMPORTWAREHOUSERECEIPT } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataImportWarehouseReceipt, IFPagingApi } from '@src/domain/models/IImportWarehouseReceipt'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const importWarehouseReceiptApi = {
  getPagingApi: (params: IFPagingApi) => requester.get(IMPORTWAREHOUSERECEIPT.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${IMPORTWAREHOUSERECEIPT.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  addApi: (params: IFDataImportWarehouseReceipt) => requester.post(IMPORTWAREHOUSERECEIPT.URL_API.ADD_API, params, config),
  editApi: (params: IFDataImportWarehouseReceipt) => requester.put(IMPORTWAREHOUSERECEIPT.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${IMPORTWAREHOUSERECEIPT.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { importWarehouseReceiptApi }