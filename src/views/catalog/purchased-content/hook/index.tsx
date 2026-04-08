import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as businessindustryStore from '../store'

import {
  IFDataBusinessindustry,
  IFPagingApi
} from '@src/domain/models/IBusinessindustry'

export const useBusinessindustry = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.businessindustry)
  const getBusinessindustryPagingApi = (params: IFPagingApi) => {
    return dispatch(businessindustryStore.getPagingApi(params))
  }
  const getByIdApi = (params: string) => {
    return dispatch(businessindustryStore.getByIdApi(params))
  }
  const addBusinessindustryApi = (params: IFDataBusinessindustry) => {
    return dispatch(businessindustryStore.addApi(params))
  }
  const editBusinessindustryApi = (params: IFDataBusinessindustry) => {
    return dispatch(businessindustryStore.editApi(params))
  }
  const deleteBusinessindustryApi = (id: string) => {
    return dispatch(businessindustryStore.deleteApi(id))
  }
  const getListBusinessindustryApi = (param: {$status: number, $type: number}) => {
    return dispatch(businessindustryStore.getlistApi(param))
  }
  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getBusinessindustryPagingApi,
    getByIdApi,
    addBusinessindustryApi,
    editBusinessindustryApi,
    deleteBusinessindustryApi,
    getListBusinessindustryApi
  }
}
