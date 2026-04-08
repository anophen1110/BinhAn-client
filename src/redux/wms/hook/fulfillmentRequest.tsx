import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store/fulfillmentRequest'

import {
  IFDataFulfillmentRequest,
  IFPagingApi,
  IFCbxApi,
  IFFulfillmentRequestStatus
} from '@src/domain/models/IFulfillmentRequest'

export const useFulfillmentRequest = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    loading,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.fulfillmentRequest)
  const getFulfillmentRequestPagingApi = (params: IFPagingApi) => {
    return dispatch(store.getPagingApi(params))
  }
  const getListFulfillmentRequestApi = (params: IFCbxApi) => {
    return dispatch(store.getlistApi(params))
  }
  const getByIdApi = (params: string) => {
    return dispatch(store.getByIdApi(params))
  }
  const getById_ItemFulfillmentApi = (params: string) => {
    return dispatch(store.getById_ItemFulfillmentApi(params))
  }

  const addFulfillmentRequestApi = (params: IFDataFulfillmentRequest) => {
    return dispatch(store.addApi(params))
  }
  const editFulfillmentRequestApi = (params: IFDataFulfillmentRequest) => {
    return dispatch(store.editApi(params))
  }
  const deleteFulfillmentRequestApi = (id: string) => {
    return dispatch(store.deleteApi(id))
  }
  const updateStatusPackingApi = (params: IFFulfillmentRequestStatus) => {
    return dispatch(store.updateStatusApi(params))
  }
  const inspectionRequestApi = (params: { id: string }) => {
    return dispatch(store.inspectionRequestApi(params))
  }
  return {
    successfully,
    checkInit,
    loading,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getFulfillmentRequestPagingApi,
    getListFulfillmentRequestApi,
    getByIdApi,
    getById_ItemFulfillmentApi,
    addFulfillmentRequestApi,
    editFulfillmentRequestApi,
    deleteFulfillmentRequestApi,
    updateStatusPackingApi,
    inspectionRequestApi
  }
}