import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'

import {
  IFDataVendor
} from '@src/domain/models/IVendor'
import { IFPagingApiParams } from '@src/domain/models/IPaging'
import { IFDataVendorAddress } from '@src/domain/models/IVendorAddress'
import { IFDataVendorContact } from '@src/domain/models/IVendorContact'
import { IFDataVendorBank } from '@src/domain/models/IVendorBank'

export const useVendor = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    checkInitAddress,
    checkInitContact,
    checkInitBank,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.vendor)

  const getVendorPagingApi = (params: IFPagingApiParams) => {
    return dispatch(store.getPagingApi(params))
  }

  const getVendorByIdApi = (id: string) => {
    return dispatch(store.getByIdApi(id))
  }
  const getObjectByCodeApi = (id: string) => {
    return dispatch(store.getByCodeApi(id))
  }

  const getListVendorApi = (id: string) => {
    return dispatch(store.getlistApi(id))
  }

  const addVendorApi = (params: IFDataVendor) => {
    return dispatch(store.addApi(params))
  }

  const addManyVendorApi = (params: IFDataVendor) => {
    return dispatch(store.addManyApi(params))
  }

  const editVendorApi = (params: IFDataVendor) => {
    return dispatch(store.editApi(params))
  }

  const deleteVendorApi = (id: string) => {
    return dispatch(store.deleteApi(id))
  }

  const addContactApi = (params: IFDataVendorContact) => {
    return dispatch(store.addContactApi(params))
  }

  const editContactApi = (params: IFDataVendorContact) => {
    return dispatch(store.editContactApi(params))
  }

  const deleteContactApi = (id: string) => {
    return dispatch(store.deleteContactApi(id))
  }

  const addAddressApi = (params: IFDataVendorAddress) => {
    return dispatch(store.addAddressApi(params))
  }

  const editAddressApi = (params: IFDataVendorAddress) => {
    return dispatch(store.editAddressApi(params))
  }

  const deleteAddressApi = (id: string) => {
    return dispatch(store.deleteAddressApi(id))
  }

  const addBankApi = (params: IFDataVendorBank) => {
    return dispatch(store.addBankApi(params))
  }

  const editBankApi = (params: IFDataVendorBank) => {
    return dispatch(store.editBankApi(params))
  }

  const deleteBankApi = (id: string) => {
    return dispatch(store.deleteBankApi(id))
  }

  return {
    successfully,
    checkInit,
    checkInitAddress,
    checkInitContact,
    checkInitBank,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getVendorPagingApi,
    getVendorByIdApi,
    getObjectByCodeApi,
    getListVendorApi,
    addVendorApi,
    editVendorApi,
    deleteVendorApi,
    addAddressApi,
    editAddressApi,
    deleteAddressApi,
    addContactApi,
    editContactApi,
    deleteContactApi,
    addBankApi,
    editBankApi,
    deleteBankApi,
    addManyVendorApi
  }
}
