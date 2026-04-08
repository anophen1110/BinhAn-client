import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as paymentLCStore from '../store'

import {
  IFDataPaymentLC,
  IFPagingApi
} from '@src/domain/models/IPaymentLC'

export const usePaymentLC = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.paymentLC)

  const getPaymentLCPagingApi = (params: IFPagingApi) => {
    return dispatch(paymentLCStore.getPagingApi(params))
  }

  const getPaymentLCByIdApi = (id: string) => {
    return dispatch(paymentLCStore.getByIdApi(id))
  }

  const getListPaymentLCApi = (id: string) => {
    return dispatch(paymentLCStore.getlistApi(id))
  }

  const addPaymentLCApi = (params: IFDataPaymentLC) => {
    return dispatch(paymentLCStore.addApi(params))
  }

  const editPaymentLCApi = (params: IFDataPaymentLC) => {
    return dispatch(paymentLCStore.editApi(params))
  }

  const deletePaymentLCApi = (id: string) => {
    return dispatch(paymentLCStore.deleteApi(id))
  }


  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getPaymentLCPagingApi,
    getPaymentLCByIdApi,
    getListPaymentLCApi,
    addPaymentLCApi,
    editPaymentLCApi,
    deletePaymentLCApi
  }
}
