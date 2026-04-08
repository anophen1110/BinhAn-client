import { DEFECTREPORT } from '@src/domain/constants'
import { IDefectReport, IListBox, IPagingParams } from '@src/domain/models/IDefectReport'
import { getToken } from '@src/infra/api/auth'
import { AxiosRequestConfig } from 'axios'
import requester from '../../requester'

const { URL_API } = DEFECTREPORT

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
// const configExport:AxiosRequestConfig = {
//   headers: {
//     Authorization: `Bearer ${getToken()}`
//   },
//   responseType: 'blob'
// }
const defectReportApi = {
  getDefectReportPagingApi: (params: IPagingParams) => requester.get(URL_API.GET_PAGING_DEFECTREPORT_API, params, config),
  getListDefectReporApi: (params: IListBox) => requester.get(URL_API.GET_DATA_LIST_API, params, config),
  getDefectReportByIdApi: (id: string) => requester.get(`${URL_API.GET_DEFECTREPORT_API}/${id}`, {}, config),
  addDefectReportApi: (params: IDefectReport) => requester.post(URL_API.ADD_DEFECTREPORT_API, params, config),
  editDefectReportApi: (params: IDefectReport) => requester.put(`${URL_API.UPDATE_DEFECTREPORT_API}/${params.id}`, params, config),
  deleteDefectReportApi: (id: string) => requester.delete(`${URL_API.DELETE_DEFECTREPORT_API}/${id}`, {}, config)
}

export default defectReportApi
