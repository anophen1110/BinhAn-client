import requester from '../requester'
import { GROUPVENDOR } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataGroupVendor, IFPagingApi, IGroupVendorImportExcel, IGroupVendorValidateExcel } from '@src/domain/models/IGroupVendor'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const groupVendorApi = {
  getPagingApi: (params: IFPagingApi) => requester.get(GROUPVENDOR.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${GROUPVENDOR.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getAllApi: () => requester.get(GROUPVENDOR.URL_API.GET_ALL_API, {}, config),
  getlistApi: () => requester.get(GROUPVENDOR.URL_API.GET_LIST_CBX_API, {}, config),
  addApi: (params: IFDataGroupVendor) => requester.post(GROUPVENDOR.URL_API.ADD_API, params, config),
  editApi: (params: IFDataGroupVendor) => requester.put(GROUPVENDOR.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${GROUPVENDOR.URL_API.DELETE_API}/${id}`, {}, config),
  groupVendorValidateExcelApi: (params: IGroupVendorValidateExcel) => requester.postForm(GROUPVENDOR.URL_API.VALIDATE_EXCEL_API, params, config),
  groupVendorImportExcelApi: (params: IGroupVendorImportExcel) => requester.postForm(GROUPVENDOR.URL_API.IMPORT_EXCEL_API, params, config)
}

export default { groupVendorApi }