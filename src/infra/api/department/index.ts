import requester from '../requester'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { DEPARTMENT } from '@src/domain/constants'
import { DepartmentSort, IDepartment, IFPagingApi, IHrPaging } from '@src/domain/models/IDepartment'

const { URL_API } = DEPARTMENT

const config:AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const departmentApi = {
  getDepartmentApi: (id: string) => requester.get(`${URL_API.GET_DEPARTMENT}/${id}`, {}, config),
  getDepartmentPagingApi: (params: IFPagingApi) => requester.get(URL_API.GET_PAGING_DEPARTMENT_API, params, config),
  getDepartmentOptionTreeApi: (id: string) => requester.get(`${URL_API.GET_DATA_LIST_DEPARTMENT_COMBOBOX_TREE}${id}`, {}, config),
  getDepartmentOptionApi: () => requester.get(`${URL_API.GET_DATA_LIST_DEPARTMENT}`, {}, config),
  addDepartmentApi: (params: IDepartment) => requester.post(URL_API.ADD_DEPARTMENT, params, config),
  editDepartmentSortApi: (params: DepartmentSort) => requester.put(`${URL_API.UPDATE_DEPARTMENT_SORT}`, params, config),
  editDepartmentApi: (id: string, params: IDepartment) => requester.put(`${URL_API.UPDATE_DEPARTMENT}/${id}`, params, config),
  deleteDepartmentApi: (id: string) => requester.delete(`${URL_API.DELETE_DEPARTMENT}/${id}`, {}, config),
  getDepartmentListCombobox: (params: {}) => requester.get(`${URL_API.GET_LIST_COMBOBOX_API}`, params, config),
  getHRDepartmentPagingApi: (params: IHrPaging) => requester.get(URL_API.GET_PAGING_DEPARTMENT_API, params, config)
}

export default {
  departmentApi
}
