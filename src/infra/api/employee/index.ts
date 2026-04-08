import { AxiosRequestConfig } from 'axios'
import requester from '../requester'
import { getToken } from '../auth'
import { EMPLOYEES_HRM } from '@src/domain/constants'
import { IFopPagingRequest } from '@src/domain/models/IModel'
import { IEmployee, IEmployeeImportExcel, IEmployeeListBoxApi, IFPagingPostEmployeeApi, IListBoxIdApi, IListEmployeeApi } from '@src/domain/models/IEmployee'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
} 

export const configExport:AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }, 
  responseType: 'blob'
}

const employeeHrmApi = {
  getPagingByTimekeepingIdApi: (params: IFopPagingRequest) => requester.get(EMPLOYEES_HRM.URL_API.GET_PAGING_BY_TIMEKEEPINGID, params, config),
  getPagingApi: (params: IFopPagingRequest) => requester.get(EMPLOYEES_HRM.URL_API.GET_PAGING_API, params, config),
  postPagingApi: (params: IFPagingPostEmployeeApi) => requester.post(EMPLOYEES_HRM.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${EMPLOYEES_HRM.URL_API.GET_BY_ID_API}/${id}`, { }, config),
  getByUserIdApi: (id: string) => requester.get(`${EMPLOYEES_HRM.URL_API.GET_BY_USERID_API}/${id}`, { }, config),
  getByApi: (id: string) => requester.get(`${EMPLOYEES_HRM.URL_API.GET_BY_ID_API}/${id}`, { }, config),
  getListEmployeeApi: (params: IListEmployeeApi) => requester.post(`${EMPLOYEES_HRM.URL_API.GET_LIST_EMPLOYEE_API}`, params, config),
  getListApi: (params: IEmployeeListBoxApi)  => requester.get(`${EMPLOYEES_HRM.URL_API.GET_LIST_API}`, params, config),
  getListBoxIdApi: (params: IListBoxIdApi)  => requester.get(`${EMPLOYEES_HRM.URL_API.GET_LIST_COMBOBOX_EMPLOYEE_ID_API}`, params, config),
  addApi: (params: IEmployee) => requester.post(EMPLOYEES_HRM.URL_API.ADD_API, params, config),
  editApi: (id: string, params: IEmployee) => requester.put(`${EMPLOYEES_HRM.URL_API.UPDATE_API}/${id}`, params, config),
  deleteApi: (id: string) => requester.delete(`${EMPLOYEES_HRM.URL_API.DELETE_API}/${id}`, { }, config),
  exportEmployeeApi: (params: any) => requester.post(`${EMPLOYEES_HRM.URL_API.EXPORT_API}`, params, configExport),
  relatedInformationEmployeeApi: (params: any) => requester.get(`${EMPLOYEES_HRM.URL_API.RELATEDINFORMATION_API}`, params, config),
  validateExcelEmployeeApi: (params: IEmployeeImportExcel) => requester.postForm(EMPLOYEES_HRM.URL_API.VALIDATE_EXCEL_EMPLOYEES_API, params, config),
  importExcelEmployeeApi: (params: any) => requester.post(EMPLOYEES_HRM.URL_API.IMPORT_EXCEL_EMPLOYEES_API, params, config),
  templateExcelEmployeeApi: (params: string) => requester.get(`${EMPLOYEES_HRM.URL_API.TEMPLATE_EXCEL_EMPLOYEES_API}/${params}`, {}, configExport),
  employeeBankApi: (id: string, params: any) => requester.put(`${EMPLOYEES_HRM.URL_API.EMPLOYEES_BANK_API}/${id}`, params, config)
}
export default {
  employeeHrmApi
}
