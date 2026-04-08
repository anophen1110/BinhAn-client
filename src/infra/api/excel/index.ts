import requester from '../requester'
import { AxiosRequestConfig } from 'axios'
import { getToken } from "@src/infra/api/auth"
import { EXCEL } from '@src/domain/constants'
import { IFGetInfoColumnApiParams, IFGetInfoSheetApiParams } from '@src/domain/models/IExcel'

const { URL_API } = EXCEL

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const configExport:AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }, 
  responseType: 'blob'
}
const excelApi = {
  getInfoSheet: (params: IFGetInfoSheetApiParams) => requester.postForm(URL_API.GET_SHEET_API, params, config),
  getInfoColumn: (params: IFGetInfoColumnApiParams) => requester.postForm(URL_API.GET_COLUMN_API, params, config),
  getExcelTemplate: (name: string) => requester.get(`${URL_API.GET_TEMPLATE_API}/${name}`, {}, configExport)
}

export default { excelApi }
