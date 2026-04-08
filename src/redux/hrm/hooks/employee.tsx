import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as employeeStore from '../store/employee'
import { IFopPagingRequest } from '@src/domain/models/IModel'
import { IEmployee, IEmployeeListBoxApi, IFPagingPostEmployeeApi, IListBoxIdApi } from '@src/domain/models/IEmployee'

export const useEmployeeHrm = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.employeeHrm)

  const exportDataApi = (params: any) => {
    return dispatch(employeeStore.export_download(params))
  }

  const getEmployeePagingByTimekeepingIdApi = (params: IFopPagingRequest) => { return dispatch(employeeStore.getPagingByTimekeepingIdApi(params)) }

  const getEmployeePagingApi = (params: IFopPagingRequest) => { return dispatch(employeeStore.getPagingApi(params)) }

  const relatedInformationEmployeeApi = (params: any) => { return dispatch(employeeStore.relatedInformationEmployeeApi(params)) }
  
  const postEmployeePagingApi = (params: IFPagingPostEmployeeApi) => { return dispatch(employeeStore.postPagingApi(params)) }
  
  const getEmployeeByIdApi = (id: string) => { return dispatch(employeeStore.getByIdApi(id)) }

  const getEmployeeByUserIdApi = (id: string) => { return dispatch(employeeStore.getByUserIdApi(id)) }

  const getListEmployeeApi = (params: IEmployeeListBoxApi) => { return dispatch(employeeStore.getlistApi(params)) }

  const addEmployeeApi = (params: IEmployee) => { return dispatch(employeeStore.addApi(params)) }

  const editEmployeeApi = (params: IEmployee) => { return dispatch(employeeStore.editApi(params)) }

  const deleteEmployeeApi = (id: string) => { return dispatch(employeeStore.deleteApi(id)) }

  const importExcelApi = (params: any) => { return dispatch(employeeStore.importExcelApi(params)) }
  
  const validateExcelApi = (param: any) => {
    return dispatch(employeeStore.validateExcelApi(param))
  }

  const employeeBankApi = (id: string, params: any) => { 
    const item : any = {id, data: params}
    return dispatch(employeeStore.employeeBankApi(item)) 
  
  }

  const listListBoxIdApi = (params: IListBoxIdApi) => {
    return  dispatch(employeeStore.getListBoxApi(params))
  }
  
  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    validateExcelApi,
    exportDataApi,
    importExcelApi,
    relatedInformationEmployeeApi,
    getEmployeePagingByTimekeepingIdApi,
    getEmployeePagingApi,
    postEmployeePagingApi,
    getEmployeeByIdApi,
    getEmployeeByUserIdApi,
    getListEmployeeApi,
    addEmployeeApi,
    editEmployeeApi,
    deleteEmployeeApi,
    listListBoxIdApi,
    employeeBankApi
  }
}
