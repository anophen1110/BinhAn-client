import requester from '../requester'
import { OBJECTBANK } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataObjectBank, IFUpdateObjectBankRequest, IProgressReturnOrrderExportRequest} from '@src/domain/models/IObjectBank'
import { configExport } from '@src/domain/models/IModel'
const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const objectBankApi = {
  addApi: (params: IFDataObjectBank) => requester.post(OBJECTBANK.URL_API.ADD_API, params, config),
  editApi: (params: IFDataObjectBank) => requester.put(OBJECTBANK.URL_API.EDIT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${OBJECTBANK.URL_API.DELETE_API}/${id}`, {}, config),
  getByObjectIdApi: (id: string) => requester.get(`${OBJECTBANK.URL_API.GET_BY_OBJECT_ID_API}/${id}`, {}, config),
  editByObjectApi: (params: IFUpdateObjectBankRequest) => requester.put(OBJECTBANK.URL_API.EDIT_BY_OBJECT_API, params, config),
  progressReturnOrrderExportExcelApi: (param: IProgressReturnOrrderExportRequest) => requester.post(OBJECTBANK.URL_API.EXPORT_EXCEL_API, param, configExport)
}

export default { objectBankApi }