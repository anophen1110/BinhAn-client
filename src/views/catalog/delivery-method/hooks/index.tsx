import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'
import { IPaymentTerm } from '@src/domain/models/IDeliveryMethod'
import { IFPagingApiParams } from '@src/domain/models/IPaging'
export const useDeliveryMethod = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.deliveryMethod)

  const getListDeliveryMethodApi = (param: { $status: number }) => {
    return dispatch(store.getlistApi(param))
  }
  const getDeliveryMethodPagingApi = (params: IFPagingApiParams) => {
    return dispatch(store.getPagingApi(params))
  }

  const addDeliveryMethodApi = (params: IPaymentTerm) => {
    return dispatch(store.addApi(params))
  }

  const editDeliveryMethodApi = (params: IPaymentTerm) => {
    return dispatch(store.editApi(params))
  }

  const deleteDeliveryMethodApi = (id: string) => {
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
    getListDeliveryMethodApi,
    getDeliveryMethodPagingApi,
    addDeliveryMethodApi,
    editDeliveryMethodApi,
    deleteDeliveryMethodApi
  }
}
