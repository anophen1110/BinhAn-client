import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store/department'

import {
  IFPagingApi
} from '@src/domain/models/IDepartment'

export const useDepartmentHrm = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.department)

  const getDepartmentHrmPagingApi = (params: IFPagingApi) => {
    return dispatch(store.getPagingApi(params))
  }
  const getDepartmentHrmOptionApi = (id:any) => {
    return dispatch(store.getlistApi(id))
  }
  
  const getDepartmentHrmByIdApi = (id:string) => {
    return dispatch(store.getByIdApi(id))
  }
  const getDepartmentComboboxApi = (params: {$organizationId: string}) => {
    return dispatch(store.get_department_list_combobox(params))
  }

  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getDepartmentHrmPagingApi,
    getDepartmentHrmOptionApi,
    getDepartmentHrmByIdApi,
    getDepartmentComboboxApi
  }
}
