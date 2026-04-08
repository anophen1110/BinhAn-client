import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'
import { IFopPagingRequest } from '@src/domain/models/IModel'
import { IFopReportDetailRequest, IReport, IReportDetailExportRequest, IReportLoadNow, IUpdateDetailRequest } from '@src/domain/models/IReport'

export const useReport = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.report)
  
  const getReportPagingApi = (params: IFopPagingRequest) => {
    return dispatch(store.getPagingApi(params))
  }
  
  const getReportDetailPagingApi = (params: IFopReportDetailRequest) => {
    return dispatch(store.getDetailPagingApi(params))
  }

  const getReportByIdApi = (id: string) => {
    return dispatch(store.getByIdApi(id))
  }

  const addReportApi = (params: IReport) => {
    return dispatch(store.addApi(params))
  }

  const editReportApi = (params: IReport) => {
    return dispatch(store.editApi(params))
  }

  const updateReportDetailApi = (params: IUpdateDetailRequest) => {
    return dispatch(store.updateDetailApi(params))
  }
  const deleteReportApi = (id: string) => {
    return dispatch(store.deleteApi(id))
  }

  const rp_ExportExcelApi = (id: IReportDetailExportRequest) => {
    return dispatch(store.rp_ExportExcelApi(id))
  }

  const loadReportNowApi = (params: IReportLoadNow) => {
    return dispatch(store.loadReportNowApi(params))
  }

  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getReportPagingApi,
    getReportDetailPagingApi,
    getReportByIdApi,
    addReportApi,
    editReportApi,
    updateReportDetailApi,
    deleteReportApi,
    rp_ExportExcelApi,
    loadReportNowApi
  }
}
