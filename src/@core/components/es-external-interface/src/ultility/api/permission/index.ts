import { AxiosRequestConfig } from "axios"
import { getToken } from "../../request"
import requester from "../requester"
import { PERMISSION } from "../constant"

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

export type IParamsConfigByCode = {
  code: string
  group?: string
}
const {URL_API} = PERMISSION

const genericPermissionApi = {
  getTreePermissionApi: (params: any) => requester.get(URL_API.GET_TREE_PERMISSION_API, params, config),
  getTreeResourcePermissionApi: (params: any) => requester.get(`${URL_API.GET_TREE_RESOURCE_PERMISSION_API}/${params.productCode}/${params.type}`, { }, config),
  getPermissionGroupUserApi: (params: any) => requester.get(`${URL_API.GET_PERMISSION_GROUP_USER_API}`, params, config),
  getPagingGroupUserByResourceApi: (params: any) => requester.get(`${URL_API.GET_PAGING_GROUP_USERS_FOR_ADD_API}`, params, config),
  getPagingUserByResourceApi: (params: any) => requester.get(`${URL_API.GET_PAGING_USERS_FOR_ADD_API}`, params, config),
  getPermissionFunctionApi: (functionId: string) => requester.get(`${URL_API.GET_PERMISSION_FUNCTION_API}/${functionId}`, {}, config),
  getPermissionUserApi: (params: any) => requester.get(`${URL_API.GET_PERMISSION_USER_API}`, params, config),
  addPermissionGroupUserApi: (params: any) => requester.post(URL_API.ADD_PERMISSION_GROUP_USER_API, params, config),
  deletePermissionGroupUserApi: (id: string) => requester.delete(`${URL_API.DELETE_PERMISSION_GROUP_USER_API}/${id}`, {}, config),
  addPermissionUserApi: (params: any) => requester.post(URL_API.ADD_PERMISSION_USER_API, params, config),
  deletePermissionUserApi: (id: string) => requester.delete(`${URL_API.DELETE_PERMISSION_USER_API}/${id}`, {}, config)
  // addResourceApi: (params: any) => requester.post(URL_API.ADD_PERMISSION_USER_API, params, config),
  // editResourceApi: (params: any) => requester.put(URL_API.ADD_PERMISSION_USER_API, params, config),
  // deleteResourceApi: (id: string) => requester.delete(`${URL_API.DELETE_PERMISSION_USER_API}/${id}`, {}, config)
}
export default { genericPermissionApi }
