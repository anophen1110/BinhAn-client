import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as Store from '../store'


export const useCriteriaGroup = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.criteriaGroup)

  const getEmployeeGroupPagingApi = (params: any) => {
    return dispatch(Store.getPagingApi(params))
  }
  
  const getEmployeeGroupByIdApi = (id: string) => {
    return dispatch(Store.getByIdApi(id))
  }
  const addEmployeeGroupApi = (params: any) => {
    return dispatch(Store.addApi(params))
  }
  const editEmployeeGroupApi = (params: any) => {
    return dispatch(Store.editApi(params))
  }
  const deleteEmployeeGroupApi = (id: string) => {
    return dispatch(Store.deleteApi(id))
  }
  const getComboBoxApi = () => {
    return dispatch(Store.getComboBoxApi())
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
    getEmployeeGroupByIdApi,
    addEmployeeGroupApi,
    editEmployeeGroupApi,
    deleteEmployeeGroupApi,
    getComboBoxApi
  }
}
