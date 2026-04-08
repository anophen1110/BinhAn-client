/* eslint-disable implicit-arrow-linebreak */
import { AREA } from '@src/domain/constants'

import { IFopPagingRequest } from '@src/domain/models/IModel'
import { AxiosRequestConfig } from 'axios'
import requester from '../requester'
import { getToken } from '../auth'

const { URL_API } = AREA

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const areaApi = {
  getAreaApi: (id: string) =>
    requester.get(`${URL_API.GET_AREA}/${id}`, {}, config),
  getAreaPagingApi: (params: IFopPagingRequest) =>
    requester.get(URL_API.GET_PAGING_AREA_API, params, config),
  getAreaComboboxApi: (params: any) =>
    requester.get(URL_API.GET_DATA_LIST_AREA_COMBOBOX, params, config),
  addAreaApi: (params: any) =>
    requester.post(URL_API.ADD_AREA, params, config),
  addAreaFormApi: (params: FormData) =>
    requester.postForm(URL_API.ADD_AREA, params, config),
  editAreaApi: (id: string, params: any) =>
    requester.put(`${URL_API.UPDATE_AREA}/${id}`, params, config),
  editAreaSortApi: (params: any) =>
    requester.put(`${URL_API.UPDATE_AREA_SORT}`, params, config),
  deleteAreaApi: (id: string) =>
    requester.delete(`${URL_API.DELETE_AREA}/${id}`, {}, config),
  getAreaAllApi: (params: any) =>
    requester.get(`${URL_API.GET_ALL_AREA}`, params, config),
  areaValidateExcelApi: (params: any) =>
    requester.postForm(URL_API.VALIDATE_EXCEL_API, params, config),
  areaImportExcelApi: (params: any) =>
    requester.postForm(URL_API.IMPORT_EXCEL_API, params, config),
  validateExcelApi: (params: any) => requester.post(URL_API.VALIDATE_EXCEL_API, params, config),
  importExcelApi: (params?: any) => requester.post(URL_API.IMPORT_EXCEL_API, params, config)

}

export default { areaApi }
