import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as bankStore from '../store'

import {
  IFOptionApi,
  IFDataEmployeeGroup
} from '@src/domain/models/IEmployeeGroup'
import { IFopPagingRequest } from '@src/domain/models/IModel'

export const useEmployeeGroup = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.employeeGroup)
  const getEmployeeGroupPagingApi = (params: IFopPagingRequest) => {
    return dispatch(bankStore.getPagingApi(params))
  }
  const getListEmployeeGroupApi = (params: IFOptionApi) => {
    return dispatch(bankStore.getlistApi(params))
  }
  const getEmployeeGroupByIdApi = (id: string) => {
    return dispatch(bankStore.getByIdApi(id))
  }
  const addEmployeeGroupApi = (params: IFDataEmployeeGroup) => {
    return dispatch(bankStore.addApi(params))
  }
  const editEmployeeGroupApi = (params: IFDataEmployeeGroup) => {
    return dispatch(bankStore.editApi(params))
  }
  const deleteEmployeeGroupApi = (id: string) => {
    return dispatch(bankStore.deleteApi(id))
  }
  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getEmployeeGroupPagingApi,
    getListEmployeeGroupApi,
    getEmployeeGroupByIdApi,
    addEmployeeGroupApi,
    editEmployeeGroupApi,
    deleteEmployeeGroupApi
  }
}
