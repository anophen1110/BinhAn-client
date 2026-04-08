import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'

import {
  IFDataImportWarehouseReceipt,
  IFPagingApi} from '@src/domain/models/IImportWarehouseReceipt'

export const useImportWarehouseReceipt = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.importWarehouseReceipt)

  const getImportWarehouseReceiptPagingApi = (params: IFPagingApi) => {
    return dispatch(store.getPagingApi(params))
  }

  const getImportWarehouseReceiptByIdApi = (id: string) => {
    return dispatch(store.getByIdApi(id))
  }

  const addImportWarehouseReceiptApi = (params: IFDataImportWarehouseReceipt) => {
    return dispatch(store.addApi(params))
  }

  const editImportWarehouseReceiptApi = (params: IFDataImportWarehouseReceipt) => {
    return dispatch(store.editApi(params))
  }

  const deleteImportWarehouseReceiptApi = (id: string) => {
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
    getImportWarehouseReceiptPagingApi,
    getImportWarehouseReceiptByIdApi,
    addImportWarehouseReceiptApi,
    editImportWarehouseReceiptApi,
    deleteImportWarehouseReceiptApi
  }
}
