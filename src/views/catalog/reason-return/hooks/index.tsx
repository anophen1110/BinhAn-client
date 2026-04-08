import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as ReasonReturnStore from '../store'

import {
  IFDataReasonReturn
} from '@src/domain/models/IReasonReturn'
import { IFPagingApiParams } from '@src/domain/models/IPaging'

export const useReasonReturn = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.reasonReturn)

  const getReasonReturnPagingApi = (params: IFPagingApiParams) => {
    return dispatch(ReasonReturnStore.getPagingApi(params))
  }

  const getReasonReturnByIdApi = (id: string) => {
    return dispatch(ReasonReturnStore.getByIdApi(id))
  }

  const getListReasonReturnApi = (id: string) => {
    return dispatch(ReasonReturnStore.getlistApi(id))
  }

  const addReasonReturnApi = (params: IFDataReasonReturn) => {
    return dispatch(ReasonReturnStore.addApi(params))
  }

  const editReasonReturnApi = (params: IFDataReasonReturn) => {
    return dispatch(ReasonReturnStore.editApi(params))
  }

  const deleteReasonReturnApi = (id: string) => {
    return dispatch(ReasonReturnStore.deleteApi(id))
  }


  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getReasonReturnPagingApi,
    getReasonReturnByIdApi,
    getListReasonReturnApi,
    addReasonReturnApi,
    editReasonReturnApi,
    deleteReasonReturnApi
  }
}
