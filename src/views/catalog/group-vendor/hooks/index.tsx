import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as groupVendorStore from '../store'

import {
  IFDataGroupVendor,
  IFPagingApi,
  IGroupVendorImportExcel,
  IGroupVendorValidateExcel
} from '@src/domain/models/IGroupVendor'

export const useGroupVendor = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.groupVendor)

  const getGroupVendorPagingApi = (params: IFPagingApi) => {
    return dispatch(groupVendorStore.getPagingApi(params))
  }

  const getGroupVendorByIdApi = (id: string) => {
    return dispatch(groupVendorStore.getByIdApi(id))
  }

  const getAllGroupVendorApi = () => {
    return dispatch(groupVendorStore.getAllApi())
  }

  const getListGroupVendorApi = () => {
    return dispatch(groupVendorStore.getlistApi())
  }

  const addGroupVendorApi = (params: IFDataGroupVendor) => {
    return dispatch(groupVendorStore.addApi(params))
  }

  const editGroupVendorApi = (params: IFDataGroupVendor) => {
    return dispatch(groupVendorStore.editApi(params))
  }

  const deleteGroupVendorApi = (id: string) => {
    return dispatch(groupVendorStore.deleteApi(id))
  }

  const grpupVendorValidateExcelApi = (params: IGroupVendorValidateExcel) => {
    return dispatch(groupVendorStore.groupVendorValidateExcelApi(params))
  }
  const groupVendorImportExcelApi = (params: IGroupVendorImportExcel) => {
    return dispatch(groupVendorStore.groupVendorImportExcelApi(params))
  }

  
  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getGroupVendorPagingApi,
    getGroupVendorByIdApi,
    getListGroupVendorApi,
    addGroupVendorApi,
    editGroupVendorApi,
    getAllGroupVendorApi,
    deleteGroupVendorApi,
    grpupVendorValidateExcelApi,
    groupVendorImportExcelApi
  }
}
