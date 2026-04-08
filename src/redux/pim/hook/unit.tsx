import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store/unit'

import { IFopPagingRequest } from '@src/domain/models/IModel'

export const useUnit = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.product)

  const getUnitPagingApi = (params: IFopPagingRequest) => {
    return dispatch(store.getPagingApi(params))
  }

  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getUnitPagingApi
  }
}
