import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as category from '../store'

import {
  IFDataBusinessindustry,
  IFPagingApi
} from '@src/domain/models/IBusinessindustry'

export const usecommon = () => {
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
  const getCommonPagingApi = (params: IFPagingApi) => {
    return dispatch(category.getPagingApi(params))
  }
  const getByIdApi = (params: string) => {
    return dispatch(category.getByIdApi(params))
  }
  const getListCommonApi = (param: { $status: number; $type: number }) => {
    return dispatch(category.getlistApi(param))
  }
  const addCommonApi = (params: IFDataBusinessindustry) => {
    return dispatch(category.addApi(params))
  }
  const editCommonApi = (params: IFDataBusinessindustry) => {
    return dispatch(category.editApi(params))
  }
  const deleteCommonApi = (id: string) => {
    return dispatch(category.deleteApi(id))
  }
  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getCommonPagingApi,
    getByIdApi,
    getListCommonApi,
    addCommonApi,
    editCommonApi,
    deleteCommonApi
  }
}
