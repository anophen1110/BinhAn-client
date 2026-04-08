import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'

import {
  IFDataObject, IFObjectPagingApi
} from '@src/domain/models/IObject'
import { IFDataObjectAddress } from '@src/domain/models/IObjectAddress'
import { IFDataObjectContact } from '@src/domain/models/IObjectContact'
import { IFDataObjectBank, IFUpdateObjectAddressRequest, IFUpdateObjectBankRequest, IFUpdateObjectContactRequest } from '@src/domain/models/IObjectBank'
import { IFStatus } from '@src/domain/models/IModel'

export const useObject = () => {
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
  } = useAppSelector((state: RootState) => state.object)

  const getObjectPagingApi = (params: IFObjectPagingApi) => {
    return dispatch(store.getPagingApi(params))
  }

  const exportExcelObjectApi = (params: IFObjectPagingApi) => {
    return dispatch(store.exportExcelApi(params))
  }
  
  const getObjectByIdApi = (id: string) => {
    return dispatch(store.getByIdApi(id))
  }

  const getObjectByAccountIdApi = (id: string) => {
    return dispatch(store.getByAccountIdApi(id))
  }

  const getObjectByCodeApi = (id: string) => {
    return dispatch(store.getByCodeApi(id))
  }

  const getListObjectApi = (id: string) => {
    return dispatch(store.getlistApi(id))
  }

  const addObjectApi = (params: IFDataObject) => {
    return dispatch(store.addApi(params))
  }

  const importExcelObjectApi = (params: IFDataObject) => {
    return dispatch(store.importExcelApi(params))
  }

  const editObjectApi = (params: IFDataObject) => {
    return dispatch(store.editApi(params))
  }

  const deleteObjectApi = (id: string) => {
    return dispatch(store.deleteApi(id))
  }

  const addContactApi = (params: IFDataObjectContact) => {
    return dispatch(store.addContactApi(params))
  }

  const editContactApi = (params: IFDataObjectContact) => {
    return dispatch(store.editContactApi(params))
  }

  const deleteContactApi = (id: string) => {
    return dispatch(store.deleteContactApi(id))
  }

  const getAddressByObjectIdApi = (id: string) => {
    return dispatch(store.getAddressByObjectIdApi(id))
  }

  const addAddressApi = (params: IFDataObjectAddress) => {
    return dispatch(store.addAddressApi(params))
  }

  const editAddressApi = (params: IFDataObjectAddress) => {
    return dispatch(store.editAddressApi(params))
  }

  const deleteAddressApi = (id: string) => {
    return dispatch(store.deleteAddressApi(id))
  }

  const getBankByObjectIdApi = (id: string) => {
    return dispatch(store.getBankByObjectIdApi(id))
  }

  const addBankApi = (params: IFDataObjectBank) => {
    return dispatch(store.addBankApi(params))
  }

  const editBankApi = (params: IFDataObjectBank) => {
    return dispatch(store.editBankApi(params))
  }

  const updateObjectBankApi = (params: IFUpdateObjectBankRequest) => {
    return dispatch(store.updateObjectBankApi(params))
  }
  const updateObjectAddressApi = (params: IFUpdateObjectAddressRequest) => {
    return dispatch(store.updateObjectAddressApi(params))
  }
  const updateObjectContactApi = (params: IFUpdateObjectContactRequest) => {
    return dispatch(store.updateObjectContactApi(params))
  }
  const deleteBankApi = (id: string) => {
    return dispatch(store.deleteBankApi(id))
  }
  const getListObject_fromAccApi = (id: IFStatus) => {
    return dispatch(store.getlist_fromAccApi(id))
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
    getListObject_fromAccApi,
    getObjectPagingApi,
    getObjectByAccountIdApi,
    getObjectByIdApi,
    getObjectByCodeApi,
    exportExcelObjectApi,
    getListObjectApi,
    addObjectApi,
    editObjectApi,
    deleteObjectApi,
    getAddressByObjectIdApi,
    addAddressApi,
    editAddressApi,
    deleteAddressApi,
    addContactApi,
    editContactApi,
    deleteContactApi,
    getBankByObjectIdApi,
    addBankApi,
    editBankApi,
    deleteBankApi,
    importExcelObjectApi,
    updateObjectBankApi,
    updateObjectContactApi,
    updateObjectAddressApi
  }
}
