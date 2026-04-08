import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as permissionAdminStore from '../store'

import { IFDataGetPagingIdentityToAddApi, IFDataGetPermissionGroupUserApi, IFDataGetPermissionInfoApi, IFDataGetPermissionUserApi, IFDataPermissionGroupUserApi, IFDataPermissionUserApi, IFGetViewPermissionApi } from '@src/views/system/domain/models/IPermissions'

export const usePermissionAdmin = () => {
  const dispatch = useAppDispatch()
  const {
    checkInit
  } = useAppSelector((state: RootState) => state.permissionView)

  const getTreePermissionApi = (params: IFGetViewPermissionApi) => {
    return dispatch(permissionAdminStore.getTreePermission(params))
  }

  const getTreeResourcePermissionApi = (params: IFDataGetPermissionInfoApi) => {
    return dispatch(permissionAdminStore.getTreeResourcePermissionApi(params))
  }

  const getPermissionFunctionApi = (params: string) => {
    return dispatch(permissionAdminStore.getPermissionFunctionApi(params))
  }

  const getPagingGroupUserByResourceApi = (params: IFDataGetPagingIdentityToAddApi) => {
    return dispatch(permissionAdminStore.getPagingGroupUserByResourceApi(params))
  }

  const getPagingUserByResourceApi = (params: IFDataGetPagingIdentityToAddApi) => {
    return dispatch(permissionAdminStore.getPagingUserByResourceApi(params))
  }

  const getPermissionUserApi = (params: IFDataGetPermissionUserApi) => {
    return dispatch(permissionAdminStore.getPermissionUserApi(params))
  }

  const getPermissionGroupUserApi = (params: IFDataGetPermissionGroupUserApi) => {
    return dispatch(permissionAdminStore.getPermissionGroupUserApi(params))
  }
  const addPermissionGroupUserApi = (params: IFDataPermissionGroupUserApi) => {
    return dispatch(permissionAdminStore.addPermissionGroupUserApi(params))
  }
  const deletePermissionGroupUserApi = (params: string) => {
    return dispatch(permissionAdminStore.deletePermissionGroupUserApi(params))
  }
  const addPermissionUserApi = (params: IFDataPermissionUserApi) => {
    return dispatch(permissionAdminStore.addPermissionUserApi(params))
  }
  const deletePermissionUserApi = (params: string) => {
    return dispatch(permissionAdminStore.deletePermissionUserApi(params))
  }


  return {
    checkInit,
    getTreePermissionApi,
    getTreeResourcePermissionApi,
    getPermissionFunctionApi,
    getPagingUserByResourceApi,
    getPagingGroupUserByResourceApi,
    getPermissionUserApi,
    getPermissionGroupUserApi,
    addPermissionGroupUserApi,
    deletePermissionGroupUserApi,
    addPermissionUserApi,
    deletePermissionUserApi
  }
}
