import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'
import { IPaymentTerm } from '@src/domain/models/IShippingMethod'
import { IFPagingApiParams } from '@src/domain/models/IPaging'

export const useShippingMethod = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.shippingMethod)

  const getListShippingMethodApi = (param: { $status: number }) => {
    return dispatch(store.getlistApi(param))
  }
  const getShippingMethodPagingApi = (params: IFPagingApiParams) => {
    return dispatch(store.getPagingApi(params))
  }

  const addShippingMethodApi = (params: IPaymentTerm) => {
    return dispatch(store.addApi(params))
  }

  const editShippingMethodApi = (params: IPaymentTerm) => {
    return dispatch(store.editApi(params))
  }

  const deleteShippingMethodApi = (id: string) => {
    return dispatch(store.deleteApi(id))
  }
  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getListShippingMethodApi,
    getShippingMethodPagingApi,
    addShippingMethodApi,
    editShippingMethodApi,
    deleteShippingMethodApi
  }
}
