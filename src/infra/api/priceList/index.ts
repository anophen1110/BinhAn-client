import requester from '../requester'
import { PRICELIST, PRICELISTDETAIL } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataPriceList, IFListboxPriceListApi, IFPagingApi, IPLDetailImportExcel } from '@src/domain/models/IPriceList'
import { configExport } from '@src/domain/models/IModel'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const priceListApi = {
  getPagingApi: (params: IFPagingApi) => requester.get(PRICELIST.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${PRICELIST.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getDetailByItemIdApi: (id: string) => requester.get(`${PRICELISTDETAIL.URL_API.GET_BY_ITEMID_API}/${id}`, {}, config),
  getlistApi: (params: IFListboxPriceListApi) => requester.get(PRICELIST.URL_API.GET_LIST_CBX_API, params, config),
  addApi: (params: IFDataPriceList) => requester.post(PRICELIST.URL_API.ADD_API, params, config),
  editApi: (params: IFDataPriceList) => requester.put(PRICELIST.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${PRICELIST.URL_API.DELETE_API}/${id}`, {}, config),
  exportExcelApi: (id: string) => requester.get(`${PRICELIST.URL_API.EXPORT_EXCEL_API}/${id}`, {}, configExport),
  validateExcelApi: (params: IPLDetailImportExcel) => requester.postForm(`${PRICELIST.URL_API.VALIDATE_EXCEL_API}`, params, config)
}

export default { priceListApi }