import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as paymentMethodStore from '../store'

import {
  IFListboxPaymentMethodApi,
  IFDataPaymentMethod,
  PaymentMethodSort
} from '@src/domain/models/IPaymentMethod'
import { IFPagingCategoryApi } from '@src/domain/models/ICategory'

export const usePaymentMethod = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.paymentMethod)

  const getPaymentMethodPagingApi = (params: IFPagingCategoryApi) => {
    return dispatch(paymentMethodStore.getPagingApi(params))
  }

  // const getPaymentMethodByIdApi = (id: string) => {
  //   return dispatch(paymentMethodStore.getByIdApi(id))
  // }

  const getListPaymentMethodApi = (params: IFListboxPaymentMethodApi) => {
    return dispatch(paymentMethodStore.getListBoxApi(params))
  }

  const addPaymentMethodApi = (params: IFDataPaymentMethod) => {
    return dispatch(paymentMethodStore.addApi(params))
  }

  const editPaymentMethodApi = (params: IFDataPaymentMethod) => {
    return dispatch(paymentMethodStore.editApi(params))
  }

  const deletePaymentMethodApi = (id: string) => {
    return dispatch(paymentMethodStore.deleteApi(id))
  }
  const updateDataSortApi = (params: PaymentMethodSort) => {
    return dispatch(paymentMethodStore.update_sort(params))
  }
  const getAllApi = () => {
    return dispatch(paymentMethodStore.get_all())
  }
  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getPaymentMethodPagingApi,
    getAllApi,
    getListPaymentMethodApi,
    addPaymentMethodApi,
    editPaymentMethodApi,
    deletePaymentMethodApi,
    updateDataSortApi
  }
}
