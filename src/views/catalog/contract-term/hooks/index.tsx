import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store/'
import { IPaymentTerm } from '@src/domain/models/IContractTerm'
import { IFopPagingRequest } from '@src/domain/models/IModel'

export const useContractTerm = () => {
  const dispatch = useAppDispatch()
  const {
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.contractTerm)

  const getListContractTermApi = (param: {$status: number}) => {
    return dispatch(store.getlistApi(param))
  }
  const getContractTermPagingApi = (params: IFopPagingRequest) => {
    return dispatch(store.getPagingApi(params))
  }
  const getContractTermByIdApi = (params: string) => {
    return dispatch(store.getByIdApi(params))
  }
 
  const addContractTermApi = (params: IPaymentTerm) => {
    return dispatch(store.addApi(params))
  }

  const editContractTermApi = (params: IPaymentTerm) => {
    return dispatch(store.editApi(params))
  }

  const deleteContractTermApi = (id: string) => {
    return dispatch(store.deleteApi(id))
  }
  return {
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getListContractTermApi,
    getContractTermPagingApi,
    getContractTermByIdApi,
    addContractTermApi,
    editContractTermApi,
    deleteContractTermApi
  }
}
