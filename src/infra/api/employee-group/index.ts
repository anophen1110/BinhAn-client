import requester from '../requester'
import { EMPLOYEEGROUP } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataEmployeeGroup, IFOptionApi } from '@src/domain/models/IEmployeeGroup'
import { IFopPagingRequest, IListIdRequest } from '@src/domain/models/IModel'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const employeeGroupApi = {
  getPagingApi: (params: IFopPagingRequest) => requester.get(EMPLOYEEGROUP.URL_API.GET_PAGING_API, params, config),
  getlistApi: (params: IFOptionApi) => requester.get(EMPLOYEEGROUP.URL_API.GET_LIST_API, params, config),
  getByIdApi: (id: string) => requester.get(`${EMPLOYEEGROUP.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  postByListIdApi: (params: IListIdRequest) => requester.post(EMPLOYEEGROUP.URL_API.GET_BY_LIST_ID_API, params, config),
  addApi: (params: IFDataEmployeeGroup) => requester.post(EMPLOYEEGROUP.URL_API.ADD_API, params, config),
  editApi: (params: IFDataEmployeeGroup) => requester.put(EMPLOYEEGROUP.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${EMPLOYEEGROUP.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { employeeGroupApi }
