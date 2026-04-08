import requester from '../requester'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { REPORT } from '@src/domain/constants'
import { IFopReportDetailRequest, IReport, IReportDetailExportRequest, IReportGetDataStore, IReportLoadNow, IUpdateDetailRequest } from '@src/domain/models/IReport'
import { IFopPagingRequest, configExport } from '@src/domain/models/IModel'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const reportApi = {
  getPagingApi: (params: IFopPagingRequest) => requester.get(REPORT.URL_API.PAGING_API, params, config),
  getDetailPagingApi: (params: IFopReportDetailRequest) => requester.get(REPORT.URL_API.PAGING_DETAIL_API, params, config),
  addApi: (params: IReport) => requester.post(REPORT.URL_API.ADD_API, params, config),
  editApi: (params: IReport) => requester.put(REPORT.URL_API.EDIT_API, params, config),
  updateDetailApi: (params: IUpdateDetailRequest) => requester.put(REPORT.URL_API.UPDATE_DETAIL_API, params, config),
  deleteApi: (id: string) => requester.delete(`${REPORT.URL_API.DELETE_API}/${id}`, {}, config),
  getByIdApi: (id: string) => requester.get(`${REPORT.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  loadReportNowApi: (params: IReportLoadNow) => requester.put(REPORT.URL_API.LOAD_NOW_API, params, config),
  getDataStore: (params: IReportGetDataStore) => requester.post(REPORT.URL_API.RP_GET_DATA_STORE_API, params, config),
  rp_ExportExcelApi: (param: IReportDetailExportRequest) => requester.post(REPORT.URL_API.RP_EXPORT_API, param, configExport)
}

export default {
  reportApi
}
