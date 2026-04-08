import requester from '../requester'
import { VENDORBANK } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataVendorBank, IProgressReturnOrrderExportRequest} from '@src/domain/models/IVendorBank'
import { configExport } from '@src/domain/models/IModel'
const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const vendorBankApi = {
  addApi: (params: IFDataVendorBank) => requester.post(VENDORBANK.URL_API.ADD_API, params, config),
  editApi: (params: IFDataVendorBank) => requester.put(VENDORBANK.URL_API.EDIT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${VENDORBANK.URL_API.DELETE_API}/${id}`, {}, config),
  getByVendorIdApi: (id: string) => requester.get(`${VENDORBANK.URL_API.GET_BY_VENDOR_ID_API}/${id}`, {}, config),
  progressReturnOrrderExportExcelApi: (param: IProgressReturnOrrderExportRequest) => requester.post(VENDORBANK.URL_API.EXPORT_EXCEL_API, param, configExport)
}

export default { vendorBankApi }