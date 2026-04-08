import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as warehouseStore from '../store/warehouse'

import {
  IFListboxWarehouseApi
} from '@src/domain/models/IWarehouse'
// import { IFPagingCategoryApi } from '@src/domain/models/ICategory'
import { IFopPagingRequest } from '@src/domain/models/IModel'

export const useWarehouse = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.warehouse)

  const getWarehousePagingApi = (params: IFopPagingRequest) => {
    return dispatch(warehouseStore.getPagingApi(params))
  }
  const getListComboboxApi = () => {
    return dispatch(warehouseStore.get_list_Combobox())
  }
  const getListWarehouseApi = (params: IFListboxWarehouseApi) => {
    return dispatch(warehouseStore.getListBoxApi(params))
  }


  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getListComboboxApi,
    getWarehousePagingApi,
    // getWarehouseByIdApi,
    getListWarehouseApi
  }
}
