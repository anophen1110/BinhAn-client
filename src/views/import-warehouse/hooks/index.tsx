import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'

import {
  IFDataImportWarehouse
} from '@src/domain/models/IImportWarehouse'
import { IFPagingApiParams } from '@src/domain/models/IPaging'
import { IProcessRequest } from '@src/domain/models/IPurchaseRequest'

export const useImportWarehouse = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    mediaInit
  } = useAppSelector((state: RootState) => state.importWarehouse)

  const getImportWarehousePagingApi = (params: IFPagingApiParams) => {
    return dispatch(store.getPagingApi(params))
  }

  const getImportWarehouseDetailPagingApi = (params: IFPagingApiParams) => {
    return dispatch(store.getDetailPagingApi(params))
  }

  const getImportWarehouseByIdApi = (id: string) => {
    return dispatch(store.getByIdApi(id))
  }

  const getListImportWarehouseApi = (status: number | null) => {
    return dispatch(store.getlistApi(status))
  }
  const exportExcelApi = (id: string) => {
    return dispatch(store.exportExcelApi(id))
  }
  const getAllImportWarehouseApi = (id: string) => {
    return dispatch(store.getlistApi(id))
  }

  const addImportWarehouseApi = (params: IFDataImportWarehouse) => {
    return dispatch(store.addApi(params))
  }

  const editImportWarehouseApi = (params: IFDataImportWarehouse) => {
    return dispatch(store.editApi(params))
  }

  const processApi = (params: IProcessRequest) => {
    return dispatch(store.processApi(params))
  }

  const deleteImportWarehouseApi = (id: string) => {
    return dispatch(store.deleteApi(id))
  }

  return {
    successfully,
    checkInit,
    mediaInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getImportWarehousePagingApi,
    getImportWarehouseDetailPagingApi,
    getImportWarehouseByIdApi,
    exportExcelApi,
    getListImportWarehouseApi,
    addImportWarehouseApi,
    editImportWarehouseApi,
    processApi,
    getAllImportWarehouseApi,
    deleteImportWarehouseApi
  }
}
