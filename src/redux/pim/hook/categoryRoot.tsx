import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store/categoryRoot'

import { IFApiParamsOld } from '@src/domain/models/IModel'
import { IFPagingProductCategoryApi } from '@src/domain/models/ICategoryRoot'

export const useCategoryRoot = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.categoryRoot)

  const getPagingCategoryRootApi = (params: IFApiParamsOld) => {
    return dispatch(store.getPagingApi(params))
  }

  const getProductCategoryPagingByTreeApi = (params: IFPagingProductCategoryApi) => {
    return dispatch(store.getPagingByTreeApi(params))
  }

  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getPagingCategoryRootApi,
    getProductCategoryPagingByTreeApi
  }
}
