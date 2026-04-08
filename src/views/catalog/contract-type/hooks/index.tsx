import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'
import { IFDataContractType, IFPagingContractTypeApi } from '@src/domain/models/IContractType'
import { IFStatus } from '@src/domain/models/IModel'

export const useContractType = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.contractType)
  const getListContractTypeApi = (params: IFStatus) => {
    return dispatch(store.getlistApi(params))
  }
  const getContractTypePagingApi = (params: IFPagingContractTypeApi) => {
    return dispatch(store.getPagingApi(params))
  }
 
  const addContractTypeApi = (params: IFDataContractType) => {
    return dispatch(store.addApi(params))
  }

  const editContractTypeApi = (params: IFDataContractType) => {
    return dispatch(store.editApi(params))
  }

  const deleteContractTypeApi = (id: string) => {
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
    getListContractTypeApi,
    getContractTypePagingApi,
    addContractTypeApi,
    editContractTypeApi,
    deleteContractTypeApi
  }
}
