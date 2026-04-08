import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as bankStore from '../store'

import {
  IFDataPaymentTerm,
  IFPagingApi
} from '@src/domain/models/IPaymentTerm'

export const usePaymentTerm = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.paymentTerm)
  const getPaymentTermPagingApi = (params: IFPagingApi) => {
    return dispatch(bankStore.getPagingApi(params))
  }
  const getByIdApi = (params: string) => {
    return dispatch(bankStore.getByIdApi(params))
  }
  const addPaymentTermApi = (params: IFDataPaymentTerm) => {
    return dispatch(bankStore.addApi(params))
  }
  const editPaymentTermApi = (params: IFDataPaymentTerm) => {
    return dispatch(bankStore.editApi(params))
  }
  const deletePaymentTermApi = (id: string) => {
    return dispatch(bankStore.deleteApi(id))
  }
  const getListPaymentTermApi = (param: {$status: number, $organizationId?: string}) => {
    return dispatch(bankStore.getlistApi(param))
  }
  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getPaymentTermPagingApi,
    getByIdApi,
    addPaymentTermApi,
    editPaymentTermApi,
    deletePaymentTermApi,
    getListPaymentTermApi
  }
}
