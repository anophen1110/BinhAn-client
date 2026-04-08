import requester from "@src/infra/api/requester"
import { AxiosRequestConfig } from 'axios'
import {getToken} from "@src/infra/api/menu"
import {IFDataGetPagingIdentityToAddApi, 
  IFDataGetPermissionGroupUserApi,
  IFDataGetPermissionInfoApi, 
  IFDataGetPermissionUserApi,
  IFDataPermissionGroupUserApi,
  IFDataPermissionUserApi, 
  IFGetViewPermissionApi
} from "@src/views/system/domain/models/IPermissions"
import { PERMISSION } from "../../domain/constants"

const { URL_API } = PERMISSION

const config:AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const genericPermissionApi = {
  getTreePermissionApi: (params: IFGetViewPermissionApi) => requester.get(URL_API.GET_TREE_PERMISSION_API, params, config),
  getTreeResourcePermissionApi: (params: IFDataGetPermissionInfoApi) => requester.get(`${URL_API.GET_TREE_RESOURCE_PERMISSION_API}/${params.productCode}/${params.type}`, { }, config),
  getPermissionGroupUserApi: (params: IFDataGetPermissionGroupUserApi) => requester.get(`${URL_API.GET_PERMISSION_GROUP_USER_API}`, params, config),
  getPagingGroupUserByResourceApi: (params: IFDataGetPagingIdentityToAddApi) => requester.get(`${URL_API.GET_PAGING_GROUP_USERS_FOR_ADD_API}`, params, config),
  getPagingUserByResourceApi: (params: IFDataGetPagingIdentityToAddApi) => requester.get(`${URL_API.GET_PAGING_USERS_FOR_ADD_API}`, params, config),
  getPermissionFunctionApi: (functionId: string) => requester.get(`${URL_API.GET_PERMISSION_FUNCTION_API}/${functionId}`, {}, config),
  getPermissionUserApi: (params: IFDataGetPermissionUserApi) => requester.get(`${URL_API.GET_PERMISSION_USER_API}`, params, config),
  addPermissionGroupUserApi: (params: IFDataPermissionGroupUserApi) => requester.post(URL_API.ADD_PERMISSION_GROUP_USER_API, params, config),
  deletePermissionGroupUserApi: (id: string) => requester.delete(`${URL_API.DELETE_PERMISSION_GROUP_USER_API}/${id}`, {}, config),
  addPermissionUserApi: (params: IFDataPermissionUserApi) => requester.post(URL_API.ADD_PERMISSION_USER_API, params, config),
  deletePermissionUserApi: (id: string) => requester.delete(`${URL_API.DELETE_PERMISSION_USER_API}/${id}`, {}, config)
  // addResourceApi: (params: any) => requester.post(URL_API.ADD_PERMISSION_USER_API, params, config),
  // editResourceApi: (params: any) => requester.put(URL_API.ADD_PERMISSION_USER_API, params, config),
  // deleteResourceApi: (id: string) => requester.delete(`${URL_API.DELETE_PERMISSION_USER_API}/${id}`, {}, config)
}
export default { genericPermissionApi }
