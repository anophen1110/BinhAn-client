import requester from '../requester'
import { EMPLOYEE_WMS, EMPLOYEEGROUP_WMS } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFopPagingRequest } from '@src/domain/models/IModel'
import { GroupEmployeeSort, IFDataDepartmentEmployees, IAllParams, IFDataGroupEmployee, IFCbxApi } from '@src/domain/models/IGroupEmployee'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const wms_Api = {
  getGroupEmployeePagingApi: (params: IFopPagingRequest) => requester.get(EMPLOYEEGROUP_WMS.URL_API.GET_PAGING_API, params, config),
  getEmployeePagingApi: (params: IFopPagingRequest) => requester.get(EMPLOYEE_WMS.URL_API.GET_PAGING_API, params, config),
  getGroupEmployeeApi: (id: string) => requester.get(`${EMPLOYEEGROUP_WMS.URL_API.GET_GROUPEMPLOYEE}/${id}`, {}, config),
  getGroupEmployeeByProcessApi: (id: string) => requester.get(`${EMPLOYEEGROUP_WMS.URL_API.GET_GROUPEMPLOYEE_BYPROCESS}/${id}`, {}, config),
  getlistApi: (params: IFCbxApi) => requester.get(EMPLOYEEGROUP_WMS.URL_API.GET_LIST_API, params, config),
  getGroupEmployeeByEmpApi: (id: string) => requester.get(`${EMPLOYEEGROUP_WMS.URL_API.GET_GROUPEMPLOYEE_BY_EMP}/${id}`, {}, config),
  getGroupEmployeeByAccApi: (id: string) => requester.get(`${EMPLOYEEGROUP_WMS.URL_API.GET_GROUPEMPLOYEE_BY_ACC}/${id}`, {}, config),
  getGroupEmployeeAllApi: (params: IAllParams) => requester.get(EMPLOYEEGROUP_WMS.URL_API.GET_All_GROUPEMPLOYEE, params, config),
  getGroupEmployeeComboBoxApi: () => requester.get(`${EMPLOYEEGROUP_WMS.URL_API.GET_DATA_LIST_GROUPEMPLOYEE_COMBOBOX}`, {}, config),
  getListGroupEmployeeComboBoxApi: () => requester.get(`${EMPLOYEEGROUP_WMS.URL_API.GET_DATA_LIST_GROUPEMPLOYEE}`, {}, config),
  addGroupEmployeeApi: (params: IFDataGroupEmployee) => requester.post(EMPLOYEEGROUP_WMS.URL_API.ADD_GROUPEMPLOYEE, params, config),
  editGroupEmployeeSortApi: (params: GroupEmployeeSort) => requester.put(`${EMPLOYEEGROUP_WMS.URL_API.UPDATE_GROUPEMPLOYEE_SORT}`, params, config),
  editGroupEmployeeApi: (params: IFDataGroupEmployee) => requester.put(`${EMPLOYEEGROUP_WMS.URL_API.UPDATE_GROUPEMPLOYEE}`, params, config),
  editDepartmentEmployeeApi: (params: IFDataDepartmentEmployees) => requester.put(`${EMPLOYEEGROUP_WMS.URL_API.UPDATE_GROUPEMPLOYEE_EMPLOYEE}`, params, config),
  deleteGroupEmployeeApi: (id: string) => requester.delete(`${EMPLOYEEGROUP_WMS.URL_API.DELETE_GROUPEMPLOYEE}/${id}`, {}, config)
}

export default { wms_Api }