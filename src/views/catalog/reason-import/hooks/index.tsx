import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as reasonImportStore from '../store'

import {
  IFDataReasonImport
} from '@src/domain/models/IReasonImport'
import { IFStatus } from '@src/domain/models/IModel'
import { IFPagingApiParams } from '@src/domain/models/IPaging'

export const useReasonImport = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.reasonImport)

  const getReasonImportPagingApi = (params: IFPagingApiParams) => {
    return dispatch(reasonImportStore.getPagingApi(params))
  }

  const getReasonImportByIdApi = (id: string) => {
    return dispatch(reasonImportStore.getByIdApi(id))
  }

  const getListReasonImportApi = (id: IFStatus) => {
    return dispatch(reasonImportStore.getlistApi(id))
  }

  const addReasonImportApi = (params: IFDataReasonImport) => {
    return dispatch(reasonImportStore.addApi(params))
  }

  const editReasonImportApi = (params: IFDataReasonImport) => {
    return dispatch(reasonImportStore.editApi(params))
  }

  const deleteReasonImportApi = (id: string) => {
    return dispatch(reasonImportStore.deleteApi(id))
  }


  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getReasonImportPagingApi,
    getReasonImportByIdApi,
    getListReasonImportApi,
    addReasonImportApi,
    editReasonImportApi,
    deleteReasonImportApi
  }
}
