import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as importMethodStore from '../store'

import {
  IFDataImportMethod,
  IFPagingApi
} from '@src/domain/models/IImportMethod'

export const useImportMethod = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.importMethod)

  const getImportMethodPagingApi = (params: IFPagingApi) => {
    return dispatch(importMethodStore.getPagingApi(params))
  }

  const getImportMethodByIdApi = (id: string) => {
    return dispatch(importMethodStore.getByIdApi(id))
  }

  const getListImportMethodApi = (id: string) => {
    return dispatch(importMethodStore.getlistApi(id))
  }

  const addImportMethodApi = (params: IFDataImportMethod) => {
    return dispatch(importMethodStore.addApi(params))
  }

  const editImportMethodApi = (params: IFDataImportMethod) => {
    return dispatch(importMethodStore.editApi(params))
  }

  const deleteImportMethodApi = (id: string) => {
    return dispatch(importMethodStore.deleteApi(id))
  }


  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getImportMethodPagingApi,
    getImportMethodByIdApi,
    getListImportMethodApi,
    addImportMethodApi,
    editImportMethodApi,
    deleteImportMethodApi
  }
}
